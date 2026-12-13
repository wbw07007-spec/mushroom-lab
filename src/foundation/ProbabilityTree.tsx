import { MathText } from '../MathText'
import type { ProbabilityBranch, StatisticsFigure } from './types'

type Translate = (en: string, zh: string) => string
type Tree = Extract<StatisticsFigure, { type: 'statistics-probability-tree' }>
type Position = readonly [x: number, y: number]

const start: Position = [22, 130]
const firstNodes: readonly Position[] = [[158, 61], [158, 199]]
const finalNodes: readonly (readonly Position[])[] = [
  [[319, 29], [319, 93]],
  [[319, 167], [319, 231]],
]

function branchDescription(branch: ProbabilityBranch, t: Translate) {
  const chance = branch.probability.replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g,
    (_, numerator: string, denominator: string) => t(numerator + ' over ' + denominator, denominator + ' 分之 ' + numerator))
  return t(...branch.outcome) + ' · ' + chance
}

function TreeBranch({ startAt, end, branch, highlighted, terminal, t }: {
  startAt: Position
  end: Position
  branch: ProbabilityBranch
  highlighted: boolean
  terminal?: boolean
  t: Translate
}) {
  const [x, y] = end
  const middleX = (startAt[0] + x) / 2
  const middleY = (startAt[1] + y) / 2
  const labelY = terminal ? middleY + (y < startAt[1] ? -9 : 9) : middleY
  return <g className={'foundation-tree-branch' + (highlighted ? ' is-highlighted' : '')}>
    <line x1={startAt[0]} y1={startAt[1]} x2={x} y2={y} />
    <foreignObject x={middleX - 26} y={labelY - 19} width="52" height="38">
      <div className="foundation-tree-probability">
        <MathText value={'$\\displaystyle ' + branch.probability + '$'} />
      </div>
    </foreignObject>
    <circle cx={x} cy={y} r="3.5" />
    <foreignObject x={terminal ? x + 7 : x - 53} y={terminal ? y - 15 : y + 12}
      width={terminal ? 85 : 106} height="40">
      <div className={'foundation-tree-outcome' + (terminal ? ' is-terminal' : '')}>{t(...branch.outcome)}</div>
    </foreignObject>
  </g>
}

export function ProbabilityTree({ figure, t }: { figure: Tree; t: Translate }) {
  const description = figure.first.map(branch => {
    const follow = branch.next?.map(child => branchDescription(child, t)).join(', ')
    return branchDescription(branch, t) + (follow ? t('; then ', '；随后 ') + follow : '')
  }).join('. ')
  return <figure className="foundation-figure foundation-statistics foundation-probability-tree">
    <figcaption>{t(...figure.label)}</figcaption>
    <svg className="foundation-diagram" viewBox="0 0 416 264" role="img"
      aria-label={t('Probability tree. ', '概率树状图。') + description}>
      <circle cx={start[0]} cy={start[1]} r="3.5" className="foundation-tree-root" />
      {figure.first.map((branch, index) => <g key={index}>
        <TreeBranch startAt={start} end={firstNodes[index]} branch={branch} t={t}
          highlighted={Boolean(figure.highlightPaths?.some(([path]) => path === index))} />
        {branch.next?.map((child, second) =>
          <TreeBranch key={second} startAt={firstNodes[index]} end={finalNodes[index][second]} branch={child} t={t}
            terminal highlighted={Boolean(figure.highlightPaths?.some(([i, j]) => i === index && j === second))} />)}
      </g>)}
    </svg>
  </figure>
}
