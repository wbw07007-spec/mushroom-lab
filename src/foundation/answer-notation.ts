import type { AnswerUnit } from './types'

export const unitLabel: Record<AnswerUnit, string> = {
  degree: '°',
  radian: 'rad',
  cm: 'cm',
  cm2: 'cm²',
  cm3: 'cm³',
  m2: 'm²',
  m3: 'm³',
}

export function normalizeMathInput(input: string): string {
  const superscripts: Record<string, string> = {
    '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5',
    '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '-',
  }
  return input.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g, powers => '^(' + [...powers].map(char => superscripts[char]).join('') + ')')
    .normalize('NFKC').replaceAll('−', '-').replace(/[×·⋅]/g, '*').replaceAll('÷', '/')
    .replaceAll('**', '^').trim().toLowerCase()
}

export function stripAnswerUnit(value: string, unit?: AnswerUnit, interval = false): string {
  if (!unit) return value
  // Degree bounds may each carry a suffix. A degree sign within a number stays invalid.
  if (unit === 'degree' && interval) {
    return value.replace(/(?<=[0-9)])\s*°(?=\s*(?:[<>=≤≥,\])∪]|$))/g, '')
  }
  const suffix: Record<AnswerUnit, RegExp> = {
    degree: /\s*°$/,
    radian: /\s*(?:rad|radians?)$/i,
    cm: /\s*cm$/i,
    cm2: /\s*cm\s*(?:²|\^?2)$/i,
    cm3: /\s*cm\s*(?:³|\^?3)$/i,
    m2: /(?<![a-z])\s*m\s*(?:²|\^?2)$/i,
    m3: /(?<![a-z])\s*m\s*(?:³|\^?3)$/i,
  }
  return value.trim().replace(suffix[unit], '')
}

export function readPercentage(value: string): string | undefined {
  return /^([+-]?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+))\s*%$/.exec(normalizeMathInput(value))?.[1]
}

/** Read the complete radicand, including any ordinary parentheses in a calculation. */
export function rewriteSquareRoots(input: string, render: (radicand: string) => string): string {
  const root = /(?:sqrt|√)\s*/g
  let result = ''
  let from = 0
  for (let match = root.exec(input); match; match = root.exec(input)) {
    const start = root.lastIndex
    let end = start
    let argument: string
    if (input[start] === '(') {
      let depth = 1
      while (++end < input.length && depth) {
        if (input[end] === '(') depth++
        if (input[end] === ')') depth--
        if (!depth) break
      }
      if (depth) throw new SyntaxError('Incomplete square root')
      argument = input.slice(start + 1, end++)
    } else {
      const digits = /^(\d+)/.exec(input.slice(start))?.[1]
      if (!digits || match[0].trim() !== '√') throw new SyntaxError('Expected a square-root argument')
      argument = digits
      end += digits.length
    }
    result += input.slice(from, match.index) + render(argument)
    from = end
    root.lastIndex = end
  }
  return result + input.slice(from)
}

/** Preview only explicitly supported characters. All TeX commands are generated here. */
export function formatExactEntry(value: string, unit?: AnswerUnit, allowVariables = false): string | undefined {
  const input = normalizeMathInput(stripAnswerUnit(value, unit))
  if (!input || input.length > 160) return
  const tokens = input.match(/\d+(?:\.\d*)?|\.\d+|sqrt|pi|[^\s]/g) ?? []
  let index = 0

  function take(token: string): boolean {
    if (tokens[index] !== token) return false
    index++
    return true
  }

  function requireToken(token: string) {
    if (!take(token)) throw new SyntaxError('Expected ' + token)
  }

  function group(close: string): string {
    const content = sum()
    requireToken(close)
    return content
  }

  function atom(): string {
    if (take('(')) return `\\left(${group(')')}\\right)`
    if (take('pi') || take('π')) return '\\pi '
    const root = tokens[index] === '√' ? '√' : 'sqrt'
    if (take(root)) {
      if (take('(')) return `\\sqrt{${group(')')}}`
      if (root === '√' && /^\d+$/.test(tokens[index] ?? '')) return `\\sqrt{${tokens[index++]}}`
      throw new SyntaxError('Expected a square-root argument')
    }
    const token = tokens[index++] ?? ''
    if (/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(token) || (allowVariables && /^[xy]$/.test(token))) return token
    throw new SyntaxError('Expected a number, variable or parenthesized expression')
  }

  function signedPower(): string {
    if (take('+')) return '+' + signedPower()
    if (take('-')) return '-' + signedPower()
    const base = atom()
    if (!take('^')) return base
    const parenthesized = take('(')
    const sign = take('-') ? '-' : take('+') ? '+' : ''
    const exponent = tokens[index++] ?? ''
    if (!/^\d+$/.test(exponent)) throw new SyntaxError('Expected an integer power')
    if (parenthesized) requireToken(')')
    return base + `^{${sign}${exponent}}`
  }

  function product(): string {
    let latex = signedPower()
    while (index < tokens.length) {
      if (take('/')) latex = `\\frac{${latex}}{${signedPower()}}`
      else if (take('*')) latex += '\\cdot ' + signedPower()
      else if (['(', 'x', 'y', 'pi', 'π', '√', 'sqrt'].includes(tokens[index])) latex += signedPower()
      else break
    }
    return latex
  }

  function sum(): string {
    let latex = product()
    while (tokens[index] === '+' || tokens[index] === '-') {
      latex += tokens[index++] + product()
    }
    return latex
  }

  try {
    let latex = sum()
    if (allowVariables && take('=')) latex += '=' + sum()
    if (index !== tokens.length) return
    return latex + (unit === 'degree' ? '{}^{\\circ}' : '')
  } catch {
    return undefined
  }
}
