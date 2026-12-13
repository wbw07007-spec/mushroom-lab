import type { FoundationQuestion, FoundationSection, StatisticsFigure } from './types.ts'

const tex = String.raw
type CumulativePlot = Extract<StatisticsFigure, { type: 'statistics-cumulative-frequency' }>

function plotPoint(figure: CumulativePlot, point: readonly [number, number]):
  Pick<FoundationQuestion, 'answer' | 'figure' | 'solutionFigure'> {
  return {
    answer: { type: 'point', expected: point },
    figure: { ...figure, editablePoint: true },
    solutionFigure: { ...figure, points: [...figure.points, point].sort(([a], [b]) => a - b) },
  }
}

export const s1CumulativePlottingSection: FoundationSection = {
  id: 'plotting-cumulative-frequency',
  title: ['Plotting cumulative frequency points', '在累计频数图上标点'],
  questions: [
    {
      id: 's1-foundation-1-plot-initial-cumulative-point',
      number: 25,
      skill: ['Plot the first lower boundary at zero', '在第一个下组界标出零累计频数的起点'],
      context: tex`The first class of travel times is $8<t\le16$, where $t$ is in minutes. The upper-boundary points are shown.`,
      prompt: 'Add the starting point of the cumulative frequency graph.',
      ...plotPoint({
        type: 'statistics-cumulative-frequency',
        label: ['Travel time (min)', '通勤时间（分钟）'],
        xTicks: [0, 8, 16, 24, 32],
        yTicks: [0, 4, 8, 12, 16, 20],
        points: [[16, 8], [24, 16], [32, 20]],
      }, [8, 0]),
      marks: 1,
      seconds: 40,
      solution: [
        tex`The first class starts at the lower boundary $t=8$.
There are no times at or below that boundary, so plot $(8,0)$.`,
        tex`第一组的下组界是 $t=8$。
不超过该界点的时间记录有 $0$ 个，所以标出 $(8,0)$。`,
      ],
      retry: ['Start at the lower boundary of the first class and count how many observations have accumulated there.',
        '从第一组的下组界出发，想一想此处已经累计了几个数据。'],
      componentRetry: [
        ['The cumulative frequency is right. Use the lower boundary of the first class as the horizontal coordinate.',
          '累计频数正确。横坐标应取第一组的下组界。'],
        ['The boundary is right. Count the travel times at or below that boundary.',
          '组界正确。数一数有多少个通勤时间等于或小于这个界点。'],
      ],
    },
    {
      id: 's1-foundation-1-plot-point-at-upper-boundary',
      number: 26,
      skill: ['Plot a known running total at the upper boundary', '把给出的累计频数标在上组界处'],
      context: tex`A class of arrival times is $12<t\le18$, with $t$ in minutes. Its cumulative frequency is $16$. The other points are shown.`,
      prompt: 'Add the point for this class.',
      ...plotPoint({
        type: 'statistics-cumulative-frequency',
        label: ['Arrival time (min)', '到达时间（分钟）'],
        xTicks: [0, 6, 12, 18, 24],
        yTicks: [0, 4, 8, 12, 16, 20, 24],
        points: [[0, 0], [6, 4], [12, 8], [24, 24]],
      }, [18, 16]),
      marks: 1,
      seconds: 40,
      solution: [
        tex`For a class, plot its cumulative frequency at the upper boundary $t=18$.
The given cumulative frequency is $16$, so add $(18,16)$.`,
        tex`每组的累计频数标在该组的上组界 $t=18$ 处。
已知累计频数为 $16$，所以标出 $(18,16)$。`,
      ],
      retry: ['Use the class boundary at the end of the interval and the stated cumulative frequency.',
        '横坐标取区间末端的组界，纵坐标取题给累计频数。'],
      componentRetry: [
        ['The cumulative frequency is right. Read the upper class boundary for the horizontal coordinate.',
          '累计频数正确。横坐标应取本组的上组界。'],
        ['The class boundary is right. Use the running total given in the question for the vertical coordinate.',
          '组界正确。纵坐标应填题给的累计频数。'],
      ],
    },
    {
      id: 's1-foundation-1-plot-running-total-from-class-count',
      number: 27,
      skill: ['Use the new class frequency to add a missing point', '用本组频数补上缺失的累计频数点'],
      context: tex`The graph shows finishing times for a race. There are $10$ runners in the class $5<t\le15$, where $t$ is in minutes.`,
      prompt: 'Add the cumulative frequency point for the end of this class.',
      ...plotPoint({
        type: 'statistics-cumulative-frequency',
        label: ['Finishing time (min)', '完赛时间（分钟）'],
        xTicks: [0, 5, 10, 15, 20, 25, 30],
        yTicks: [0, 5, 10, 15, 20, 25],
        points: [[0, 0], [5, 5], [25, 20], [30, 25]],
      }, [15, 15]),
      marks: 2,
      seconds: 60,
      solution: [
        tex`The graph shows a cumulative frequency of $5$ at $t=5$.
The next class adds $10$ runners, so its cumulative frequency is $5+10=15$.
Plot $(15,15)$ at the upper boundary $t=15$.`,
        tex`图上 $t=5$ 时的累计频数为 $5$。
下一组增加 $10$ 人，所以该组的累计频数为 $5+10=15$。
在上组界 $t=15$ 处标出 $(15,15)$。`,
      ],
      retry: ['Read the running total at the start of the class and add its frequency. Plot the new total at the end of the class.',
        '读出本组起点处的累计频数，加上本组频数。在本组上组界标出新的累计频数。'],
      componentRetry: [
        ['The running total is right. Locate the end of this class on the time axis.',
          '累计频数正确。请在时间轴上找本组的上组界。'],
        ['The boundary is right. Add the new class count to the total read at the preceding boundary.',
          '组界正确。把本组人数加到上一组界读出的累计人数上。'],
      ],
    },
  ],
}
