import type { Task } from '../content/questions'

export type Localized = readonly [en: string, zh: string]
export type QuestionTranslation = {
  prompt: string
  context?: string
  options?: readonly (string | null)[]
}
export type FoundationCourse = 'p1' | 'p3' | 's1' | 'ig0580'
type Coordinates = readonly [number, number] | readonly [number, number, number]

export type QuadraticSketch = {
  coefficients: readonly [quadratic: number, linear: number, constant: number]
  stationary: readonly [x: number, y: number]
  xBounds: readonly [min: number, max: number]
  yBounds: readonly [min: number, max: number]
}

export type FoundationInterval = {
  min: number | null
  max: number | null
  includeMin: boolean
  includeMax: boolean
}

export type AnswerUnit = 'degree' | 'radian' | 'cm' | 'cm2' | 'cm3' | 'm2' | 'm3'
type MeasuredAnswer = { unit?: AnswerUnit }

export type TrigSketch = {
  xBounds: readonly [number, number]
  yBounds: readonly [number, number]
  shift: number
}

type ProbabilityOutcome = {
  outcome: Localized
  probability: string
}

export type ProbabilityBranch = ProbabilityOutcome & {
  next?: readonly [ProbabilityOutcome, ProbabilityOutcome]
}

export type StatisticsFigure =
  | {
      type: 'statistics-probability-mass'
      label: Localized
      masses: readonly (readonly [value: number, probability: number])[]
      yTicks: readonly { value: number; label?: string }[]
      highlightValues?: readonly number[]
    }
  | {
      type: 'statistics-probability-tree'
      label: Localized
      first: readonly [ProbabilityBranch, ProbabilityBranch]
      highlightPaths?: readonly (readonly [first: 0 | 1, second: 0 | 1])[]
    }
  | {
      type: 'statistics-frequency-table'
      label?: Localized
      headers: readonly Localized[]
      rows: readonly (readonly string[])[]
    }
  | {
      type: 'statistics-venn'
      events: readonly [left: string, right: string]
      counts: readonly [leftOnly: number, both: number, rightOnly: number, neither: number]
    }
  | {
      type: 'statistics-stem'
      groups?: readonly [Localized, Localized]
      rows: readonly { stem: number; left?: readonly number[]; right: readonly number[] }[]
      key: Localized
    }
  | {
      type: 'statistics-box'
      label: Localized
      domain: readonly [min: number, max: number]
      ticks: readonly number[]
      values: readonly [min: number, lowerQuartile: number, median: number, upperQuartile: number, max: number]
    }
  | {
      type: 'statistics-histogram'
      label: Localized
      densityUnit: Localized
      xTicks: readonly number[]
      yTicks: readonly number[]
      bars: readonly { from: number; to: number; density: number }[]
    }
  | {
      type: 'statistics-cumulative-frequency'
      label: Localized
      xTicks: readonly number[]
      yTicks: readonly number[]
      points: readonly (readonly [value: number, cumulativeFrequency: number])[]
      editablePoint?: true
      smooth?: true
    }
  | {
      type: 'statistics-scatter'
      xLabel: Localized
      yLabel: Localized
      xTicks: readonly number[]
      yTicks: readonly number[]
      points: readonly (readonly [number, number])[]
      line?: readonly [readonly [number, number], readonly [number, number]]
    }
  | {
      type: 'statistics-bar-chart'
      label: Localized
      yLabel: Localized
      categories: readonly Localized[]
      series: readonly { label: Localized; values: readonly number[] }[]
      yTicks: readonly number[]
      stacked?: boolean
    }
  | {
      type: 'statistics-pictogram'
      label: Localized
      keyValue: number
      categories: readonly Localized[]
      counts: readonly number[]
    }

export type FoundationFigure =
  | StatisticsFigure
  | {
      type: 'coordinate-grid'
      xBounds: readonly [min: number, max: number]
      yBounds: readonly [min: number, max: number]
      points?: readonly { x: number; y: number; label: string }[]
      segments?: readonly (readonly [readonly [number, number], readonly [number, number]])[]
      guides?: readonly (readonly [readonly [number, number], readonly [number, number]])[]
      axisLabels?: readonly [Localized, Localized]
      regions?: readonly (readonly (readonly [number, number])[])[]
      curves?: readonly (readonly (readonly [number, number])[])[]
      separateScales?: true
    }
  | {
      type: 'geometry-diagram'
      label: Localized
      bounds: readonly [number, number, number, number]
      segments?: readonly { from: readonly [number, number]; to: readonly [number, number]; dashed?: true }[]
      arcs?: readonly { center: readonly [number, number]; radius: number; start: number; end: number; dashed?: true }[]
      labels?: readonly { at: readonly [number, number]; text: string }[]
      points?: readonly (readonly [number, number])[]
    }
  | { type: 'quadratic-sign'; graph: NonNullable<Task['signGraph']> }
  | { type: 'cosine'; level: number }
  | {
      type: 'modulus-comparison'
      left: readonly [gradient: number, intercept: number]
      right: readonly [gradient: number, intercept: number]
      rightModulus?: boolean
      bounds: readonly [min: number, max: number]
      crossings: readonly { x: number; exact: string }[]
      solution?: 'above' | 'at-or-above'
    }
  | {
      type: 'circle'
      centralAngle: number
      highlight: 'chord' | 'triangle' | 'minor-sector' | 'minor-segment' | 'major-segment'
      radius?: string
      angle?: string
      chord?: string
      bisect?: boolean
      compare?: boolean
      schematic?: boolean
    }

export type FoundationAnswer =
  | ({ type: 'number'; expected: number } & MeasuredAnswer)
  | ({ type: 'exact'; expected: string; acceptPercent?: true } & MeasuredAnswer)
  | ({ type: 'set'; expected: readonly string[] } & MeasuredAnswer)
  | { type: 'ordered'; labels: readonly [Localized, Localized]; expected: readonly [string, string] }
  | ({ type: 'intervals'; expected: readonly FoundationInterval[]; variable?: 'y' | 'u' } & MeasuredAnswer)
  | { type: 'vector'; expected: Coordinates }
  | { type: 'choice'; options: readonly string[]; correct: number }
  | { type: 'expression'; expected: string; allowConstantDifference?: boolean }
  | { type: 'line'; expected: string }
  | { type: 'point'; expected: Coordinates }
  | { type: 'range'; boundary: number; direction: 'less' | 'greater' }
  | { type: 'sketch'; graph: QuadraticSketch }
  | { type: 'trig-sketch'; graph: TrigSketch }

export type FoundationQuestion = {
  id: string
  number: number
  skill: Localized
  context?: string
  prompt: string
  answer: FoundationAnswer
  marks: number
  seconds: number
  solution: Localized
  retry: Localized
  followUpId?: string
  optionRetry?: readonly (Localized | null)[]
  componentRetry?: readonly [Localized, Localized] | readonly [Localized, Localized, Localized]
  figure?: FoundationFigure
  solutionFigure?: FoundationFigure
  signGraph?: NonNullable<Task['signGraph']>
}

export type FoundationSection = {
  id: string
  title: Localized
  notePage?: number
  questions: readonly FoundationQuestion[]
}

export type FoundationChapter = {
  number: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11
  title: Localized
  sections: readonly FoundationSection[]
}

export type FoundationCheck = {
  chapter: FoundationChapter['number']
  title: Localized
  questions: readonly [FoundationQuestion, FoundationQuestion, FoundationQuestion]
}
