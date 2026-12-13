import { writeFileSync } from 'node:fs'
import { formatExactEntry, unitLabel } from '../src/foundation/answer-notation.ts'
import { foundationChapters as chapters } from '../src/foundation/chapters.ts'

const ranges = [
  ['§1.1', '2–4'], ['§1.2', '5–6'], ['§1.3', '7–8'], ['§1.4', '9–10'], ['§1.5', '11–16'],
  ['§1.6', '17–19'], ['§1.7', '20–21'], ['§1.7', '22–24'], ['§1.8', '25–29'],
]
const math = tex => '$' + tex + '$'
const formatted = (value, unit) => formatExactEntry(String(value), unit, true) ?? String(value)
const elapsed = seconds => Math.floor(seconds / 60) + ' 分 ' + seconds % 60 + ' 秒'
const row = cells => '| ' + cells.map(cell => String(cell).replaceAll('|', '\\|')).join(' | ') + ' |'

function answerText(answer) {
  if (answer.type === 'choice') return answer.options[answer.correct]
  if (answer.type === 'intervals') {
    const union = answer.expected.map(({ min, max, includeMin, includeMax }) =>
      (includeMin ? '[' : '(') + (min ?? '-\\infty') + ',' + (max ?? '\\infty') + (includeMax ? ']' : ')'))
    return math(union.join('\\cup')) + (answer.unit ? '（' + unitLabel[answer.unit] + '）' : '')
  }
  if (answer.type === 'range') return math('x' + (answer.direction === 'greater' ? '>' : '<') + answer.boundary)
  if (answer.type === 'sketch') return '二次曲线，驻点 ' + math('(' + answer.graph.stationary.join(',') + ')')
  if (answer.type === 'trig-sketch') {
    const { shift } = answer.graph
    const offset = Math.round(shift / (Math.PI / 4))
    return '正切函数草图，' + math('y=\\tan(x+' + (offset === 1 ? '\\frac{\\pi}{4}' : '\\frac{' + offset + '\\pi}{4}') + ')')
  }
  if (answer.type === 'point') return math('(' + answer.expected.join(',') + ')')
  if (answer.type === 'vector') return math('\\begin{pmatrix}' + answer.expected.join('\\\\') + '\\end{pmatrix}')
  if (answer.type === 'ordered') return math('(' + answer.expected.map(value => formatted(value)).join(',') + ')')
  if (answer.type === 'set') return math('\\{' + answer.expected.map(value => formatted(value, answer.unit)).join(',') + '\\}')
  return math(formatted(answer.expected, answer.unit)) + (answer.unit && answer.unit !== 'degree' ? ' ' + unitLabel[answer.unit] : '')
}

export function buildCoverage() {
  const rows = [
    '# P1 第 1–9 章基础练习覆盖表',
    '',
    '本表从网页题库生成。顺序依据为 [ML P1 Knowledge Notes](../public/study-notes/p1-chapters-1-9.pdf)，范围对照 [Cambridge 9709 2026–2027 考纲](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf) Paper 1。',
    '',
    '页码为讲义 PDF 页码。各小节先用单选检查概念与易错步骤，再用独立作答确认关键技能。第 7–8 章沿用已确认的课堂范围。分值和用时用于教师备课。',
    '',
    '| 章节 | 讲义页 | 考纲 | 单选 | 独立作答 | 建议分值 | 预计用时 |',
    '| --- | --- | --- | ---: | ---: | ---: | --- |',
  ]
  for (const [index, chapter] of chapters.entries()) {
    const questions = chapter.sections.flatMap(section => section.questions)
    const choices = questions.filter(question => question.answer.type === 'choice').length
    const score = questions.reduce((sum, question) => sum + question.marks, 0)
    const time = questions.reduce((sum, question) => sum + question.seconds, 0)
    rows.push(row([chapter.number + ' · ' + chapter.title[1], ranges[index][1], ranges[index][0], choices, questions.length - choices, score, elapsed(time)]))
  }
  rows.push('', '第 8 章的基础练习到增减性与驻点草绘。草绘题在作答后由学生对照标准图自检。', '')
  for (const chapter of chapters) {
    rows.push('## ' + chapter.number + ' · ' + chapter.title[1], '',
      '| 小节 | 学生要完成的动作 | 题号 | 题型 | 分值 | 预计秒数 | 核对答案 |',
      '| --- | --- | --- | --- | ---: | ---: | --- |')
    for (const section of chapter.sections) {
      for (const question of section.questions) {
        const type = question.answer.type === 'choice' ? '单选'
          : question.answer.type === 'sketch' || question.answer.type === 'trig-sketch' ? '草绘' : '独立作答'
        rows.push(row([section.title[1], question.skill[1], 'Q' + chapter.number + '.' + question.number, type,
          question.marks, question.seconds, answerText(question.answer)]))
      }
    }
    rows.push('')
  }
  return rows.join('\n')
}

if (process.argv.includes('--write')) {
  writeFileSync(new URL('../docs/p1-foundation-coverage.md', import.meta.url), buildCoverage(), 'utf8')
}
