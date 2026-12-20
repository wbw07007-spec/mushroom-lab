import { near, type Point, type Relation } from './model.ts'

export const fmt = (n: number) => String(Number(n.toFixed(4)))
export const op = (r: Relation) => r === '≤' ? '\\le ' : r === '≥' ? '\\ge ' : r
const signed = (value: number, unit: string, first: boolean, digits = 4) => {
  const n = Number(value.toFixed(digits))
  return n === 0 ? '' : (n < 0 ? '-' : first ? '' : '+') + (unit && Math.abs(n) === 1 ? '' : Math.abs(n)) + unit
}
export const complex = ({ x, y }: Point) => {
  const real = signed(x, '', true)
  return (real + signed(y, 'i', !real)) || '0'
}
export function poly(coefficients: number[], variable = 'z') {
  return coefficients.reduce((result, value, i) => {
    const power = coefficients.length - 1 - i
    return result + signed(value, power > 1 ? variable + '^{' + power + '}' : power ? variable : '', !result, 5)
  }, '') || '0'
}

export function angle(radians: number | null) {
  if (radians === null) return '\\text{undefined}'
  for (let d = 1; d <= 24; d++) {
    const n = Math.round(Math.abs(radians) * d / Math.PI)
    if (!near(n * Math.PI / d, Math.abs(radians))) continue
    if (!n) return '0'
    const numerator = (n === 1 ? '' : n) + '\\pi'
    return (radians < 0 ? '-' : '') + (d === 1 ? numerator : '\\frac{' + numerator + '}{' + d + '}')
  }
  return '\\approx ' + fmt(radians)
}
export function pi(degrees: number) {
  const text = angle(degrees * Math.PI / 180)
  return text.startsWith('\\approx') ? '\\frac{'+fmt(degrees)+'\\pi}{180}' : text
}
export const eq = (...values: number[]) => values.some(v => !near(v, Number(fmt(v)))) ? '\\approx ' : '='
