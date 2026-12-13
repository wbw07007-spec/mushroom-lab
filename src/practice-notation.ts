import katex from 'katex'

const unformattedMath = /√|[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]|\b(?:sqrt|cbrt)\s*\(|[\w)]\s*\^\s*[-+{(\d]|(?:[\d)π]|(?<![a-zA-Z])[a-zA-Z])\s*\/\s*[-+−]?\s*(?:[(\dπ√]|[a-zA-Z](?![a-zA-Z]))/u
const unescapedCommand = /(?<![a-zA-Z\\])(?:dfrac|tfrac|frac|sqrt|geq|leq|neq|lvert|rvert|prime|pi|mathrm|cdot|Delta)(?![a-zA-Z])/
const unicodeMath = /[√⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/u

/** Check authored content passed to MathText. Answer keys and keyboard syntax use their own formats. */
export function findNotationIssue(value: string): 'delimiters' | 'plain' | 'fraction' | 'tex' | undefined {
  const parts = value.split('$')
  if (parts.length % 2 === 0) return 'delimiters'
  for (const [index, part] of parts.entries()) {
    if (index % 2 === 0) {
      if (unformattedMath.test(part)) return 'plain'
      continue
    }
    if (/\/|\\(?:slash|sfrac)\b/.test(part)) return 'fraction'
    if (!part.trim() || unicodeMath.test(part) || unescapedCommand.test(part)) return 'tex'
    try {
      katex.renderToString(part, { throwOnError: true, strict: 'error' })
    } catch {
      return 'tex'
    }
  }
}
