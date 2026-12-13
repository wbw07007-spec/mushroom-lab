type Evaluate = (x: number) => number
type Expression = { evaluate: Evaluate; latex: string }

const functions: ReadonlyMap<string, (value: number) => number> = new Map([
  ['sqrt', Math.sqrt], ['cbrt', Math.cbrt], ['abs', Math.abs],
  ['sin', Math.sin], ['cos', Math.cos], ['tan', Math.tan],
  ['asin', Math.asin], ['acos', Math.acos], ['atan', Math.atan],
  ['ln', Math.log], ['log', Math.log10], ['exp', Math.exp],
])

function functionLatex(name: string, argument: string) {
  if (name === 'sqrt') return String.raw`\sqrt{${argument}}`
  if (name === 'cbrt') return String.raw`\sqrt[3]{${argument}}`
  if (name === 'abs') return String.raw`\left|${argument}\right|`
  const operator = name === 'asin' ? 'arcsin' : name === 'acos' ? 'arccos' : name === 'atan' ? 'arctan' : name
  return '\\' + operator + String.raw`\left(${argument}\right)`
}

export function normalizeVisualFunction(input: string): string {
  // In a rendered formula, an adjacent e is Euler's constant. Text input
  // still accepts forms such as 2e-3 for scientific notation.
  return input.replace(/(\d\.?)e([+-]?)(?=\d)/gi, (_, digit: string, sign: string) => digit + '*e' + (sign || '*'))
}

function tokenize(input: string): string[] {
  const source = input.toLowerCase().replace(/^\s*y\s*=/, '').replace(/[−–]/g, '-')
    .replace(/[×·⋅]/g, '*').replace(/÷/g, '/').replace(/π/g, 'pi').replace(/²/g, '^2').replace(/³/g, '^3')
    .replace(/\broot\s*\(\s*3\s*\)\s*\(/g, 'cbrt(')
    .replace(/\barc(sin|cos|tan)\b/g, 'a$1')
  const pattern = /\s+|(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|[a-z]+|[+*\/^()|-]/gy
  const tokens: string[] = []
  while (pattern.lastIndex < source.length) {
    const found = pattern.exec(source)
    if (!found) throw new Error('Invalid token')
    if (found[0].trim()) tokens.push(found[0])
  }
  return tokens
}

export function parseFunction(input: string): Expression | null {
  if (input.length > 240 || !input.trim()) return null

  try {
    const tokens = tokenize(input)
    let index = 0
    let absoluteDepth = 0

    function take(value: string) {
      if (tokens[index] !== value) return false
      index++
      return true
    }

    function delimited(end: ')' | '|'): Expression {
      const inside = expression()
      if (!take(end)) throw new Error('Missing closing delimiter')
      return inside
    }

    function primary(): Expression {
      if (take('(')) {
        const inner = delimited(')')
        return { ...inner, latex: String.raw`\left(${inner.latex}\right)` }
      }
      if (take('|')) {
        absoluteDepth++
        const inner = delimited('|')
        absoluteDepth--
        return { evaluate: x => Math.abs(inner.evaluate(x)), latex: functionLatex('abs', inner.latex) }
      }
      const token = tokens[index++]
      if (token === 'x') return { evaluate: x => x, latex: 'x' }
      if (token === 'pi') return { evaluate: () => Math.PI, latex: '\\pi' }
      if (token === 'e') return { evaluate: () => Math.E, latex: 'e' }
      const operation = functions.get(token)
      if (operation && take('(')) {
        const argument = delimited(')')
        return { evaluate: x => operation(argument.evaluate(x)), latex: functionLatex(token, argument.latex) }
      }
      if (token && /^[\d.]/.test(token)) {
        const number = Number(token)
        if (Number.isFinite(number)) {
          const [significand, exponent] = token.split('e')
          const latex = exponent === undefined
            ? significand
            : String.raw`\left(${significand}\times 10^{${Number(exponent)}}\right)`
          return { evaluate: () => number, latex }
        }
      }
      throw new Error('Expected a number, x, or a function')
    }

    function unary(): Expression {
      if (take('+')) return unary()
      if (take('-')) {
        const value = unary()
        return { evaluate: x => -value.evaluate(x), latex: '-' + value.latex }
      }
      const base = primary()
      if (!take('^')) return base
      const exponent = unary()
      return { evaluate: x => base.evaluate(x) ** exponent.evaluate(x), latex: `${base.latex}^{${exponent.latex}}` }
    }

    function product(): Expression {
      let value = unary()
      while (index < tokens.length) {
        const next = tokens[index]
        const explicit = next === '*' || next === '/'
        const implicit = /^[a-z(]/.test(next) || (next === '|' && absoluteDepth === 0)
        if (!explicit && !implicit) break
        if (explicit) index++
        const left = value
        const right = unary()
        value = next === '/'
          ? { evaluate: x => left.evaluate(x) / right.evaluate(x), latex: String.raw`\frac{${left.latex}}{${right.latex}}` }
          : { evaluate: x => left.evaluate(x) * right.evaluate(x), latex: `${left.latex}\\cdot ${right.latex}` }
      }
      return value
    }

    function expression(): Expression {
      let value = product()
      while (tokens[index] === '+' || tokens[index] === '-') {
        const operator = tokens[index++]
        const left = value
        const right = product()
        value = { evaluate: operator === '+' ? x => left.evaluate(x) + right.evaluate(x) : x => left.evaluate(x) - right.evaluate(x),
          latex: left.latex + operator + right.latex }
      }
      return value
    }

    const value = expression()
    return index === tokens.length ? value : null
  } catch {
    return null
  }
}

export function compileFunction(input: string): Evaluate | null {
  return parseFunction(input)?.evaluate ?? null
}
