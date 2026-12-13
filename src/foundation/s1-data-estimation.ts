import type { FoundationSection } from './types.ts'

const tex = String.raw

export const s1HistogramEstimatesSection: FoundationSection = {
  id: 'histogram-estimates',
  title: ['Estimating frequencies from histograms', '利用直方图估计频数'],
  questions: [
    {
      id: 's1-foundation-1-histogram-identify-partial-bar',
      number: 19,
      skill: ['Identify which bar areas lie below a cutoff', '选出低于给定界限的柱形区域'],
      context: tex`The histogram shows the lengths $x$ of ribbon pieces in centimetres. Assume the lengths are evenly distributed within each class when estimating.`,
      prompt: tex`Which parts of the histogram are needed to estimate the number of pieces shorter than $11\,\mathrm{cm}$? Count the bars from left to right.`,
      figure: {
        type: 'statistics-histogram',
        label: ['Length (cm)', '长度（厘米）'],
        densityUnit: ['pieces per cm', '每厘米的件数'],
        xTicks: [0, 4, 8, 12, 16, 20],
        yTicks: [0, 1, 2, 3, 4, 5],
        bars: [
          { from: 0, to: 4, density: 2 },
          { from: 4, to: 8, density: 5 },
          { from: 8, to: 16, density: 3 },
          { from: 16, to: 20, density: 1 },
        ],
      },
      answer: {
        type: 'choice',
        options: [
          'The first three bars in full',
          'The first two bars in full',
          'The first two bars in full and the left part of the third bar',
          'The first bar in full and the left part of the second bar',
        ],
        correct: 2,
      },
      marks: 1,
      seconds: 45,
      solution: [
        tex`The cutoff $11$ lies inside the third bar, between $8$ and $16$.
Use the two complete bars up to $8$ and the part of the third bar from $8$ to $11$.`,
        tex`界限 $11$ 位于第三个柱形内，在 $8$ 与 $16$ 之间。
取 $8$ 以前的两个完整柱形，再加上第三个柱形从 $8$ 到 $11$ 的部分。`,
      ],
      retry: [
        'Locate the cutoff on the horizontal axis. Include every part of a bar to its left.',
        '在横轴上找到给定的界限，取它左侧的所有柱形区域。',
      ],
      optionRetry: [
        [tex`Only part of the third bar lies below $11$. Find where that bar should be cut.`,
          tex`第三个柱形只有一部分位于 $11$ 左侧。请找到截取的位置。`],
        [tex`The first two bars end at $8$. Look at the region between $8$ and $11$ as well.`,
          tex`前两个柱形到 $8$ 为止。还要考虑 $8$ 到 $11$ 之间的区域。`],
        null,
        [tex`The second bar ends at $8$. Which bar contains the cutoff $11$?`,
          tex`第二个柱形到 $8$ 为止。界限 $11$ 落在哪个柱形内？`],
      ],
    },
    {
      id: 's1-foundation-1-histogram-estimate-within-class',
      number: 20,
      skill: ['Estimate a frequency within one histogram class', '估计直方图中某一组内的频数'],
      context: tex`The histogram shows the times $t$ taken to set up small exhibits, in minutes. Assume the times are evenly distributed within each class when estimating.`,
      prompt: tex`Estimate the number of set-up times in the interval $11\le t<15$.`,
      figure: {
        type: 'statistics-histogram',
        label: ['Set-up time (min)', '布置用时（分钟）'],
        densityUnit: ['set-ups per min', '每分钟的布置记录数'],
        xTicks: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20],
        yTicks: [0, 1, 2, 3, 4, 5],
        bars: [
          { from: 0, to: 6, density: 2 },
          { from: 6, to: 10, density: 4 },
          { from: 10, to: 16, density: 3 },
          { from: 16, to: 20, density: 1 },
        ],
      },
      answer: { type: 'choice', options: ['$12$', '$3$', '$18$', tex`$\dfrac{2}{3}$`], correct: 0 },
      marks: 2,
      seconds: 55,
      solution: [
        tex`The interval lies in the bar from $10$ to $16$, whose frequency density is $3$.
The selected width is $15-11=4$, so the estimated frequency is $4\times3=12$.`,
        tex`所求区间落在 $10$ 到 $16$ 的柱形内，频数密度为 $3$。
所取的宽度为 $15-11=4$，估计频数为 $4\times3=12$。`,
      ],
      retry: [
        'Read the height of the bar containing the interval. Multiply it by the width of the part asked for.',
        '先读取包含所求区间的柱高，再乘以所求部分的宽度。',
      ],
      optionRetry: [
        null,
        [tex`You have read the bar height. Use the width from $11$ to $15$ to find the area.`,
          tex`已经读出了柱高。请用 $11$ 到 $15$ 的宽度求面积。`],
        [tex`This is the frequency for the full bar from $10$ to $16$. Use only the width from $11$ to $15$.`,
          tex`这是 $10$ 到 $16$ 整组的频数。这里只取 $11$ 到 $15$ 的宽度。`],
        [tex`$\dfrac23$ is the fraction of the full class selected. Use it with the full class frequency to get a count.`,
          tex`$\dfrac23$ 表示所取部分占整组的比例。结合整组频数求个数。`],
      ],
    },
    {
      id: 's1-foundation-1-histogram-estimate-across-boundary',
      number: 21,
      skill: ['Estimate a frequency across a histogram class boundary', '估计跨越直方图组界的区间频数'],
      context: tex`The histogram shows the distances $d$ of practice throws in metres. Assume the distances are evenly distributed within each class when estimating.`,
      prompt: tex`Estimate the number of throws with $8\le d<14$.`,
      figure: {
        type: 'statistics-histogram',
        label: ['Distance (m)', '距离（米）'],
        densityUnit: ['throws per metre', '每米的投掷次数'],
        xTicks: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20],
        yTicks: [0, 1, 2, 3, 4, 5, 6],
        bars: [
          { from: 0, to: 6, density: 2 },
          { from: 6, to: 12, density: 3 },
          { from: 12, to: 20, density: 5 },
        ],
      },
      answer: { type: 'number', expected: 22 },
      marks: 2,
      seconds: 65,
      solution: [
        tex`Split the interval at the class boundary $d=12$, where the bar height changes.
The part from $8$ to $12$ has estimated frequency $(12-8)\times3=12$.
The part from $12$ to $14$ has estimated frequency $(14-12)\times5=10$.
The estimated total is $12+10=22$ throws.`,
        tex`柱高在组界 $d=12$ 处变化，先在这里分开所求区间。
从 $8$ 到 $12$ 的估计频数为 $(12-8)\times3=12$。
从 $12$ 到 $14$ 的估计频数为 $(14-12)\times5=10$。
合计估计为 $12+10=22$ 次投掷。`,
      ],
      retry: [
        'Find the boundary inside the interval where the density changes. Calculate the area on each side and add the areas.',
        '找到区间内频数密度变化的组界。分别算两侧的面积，再把它们相加。',
      ],
    },
  ],
}

export const s1CumulativeConstructionSection: FoundationSection = {
  id: 'cumulative-frequency-construction',
  title: ['Preparing a cumulative frequency graph', '作累计频数图前的准备'],
  questions: [
    {
      id: 's1-foundation-1-cumulative-first-zero-point',
      number: 22,
      skill: ['Locate the first zero point on a cumulative frequency graph', '确定累计频数图的起始零点'],
      context: tex`Start-up times $t$ seconds are grouped in this table.`,
      figure: {
        type: 'statistics-frequency-table',
        headers: [['$t$', '$t$'], ['Frequency, $f$', '频数 $f$']],
        rows: [
          ['$12<t\\le17$', '$6$'],
          ['$17<t\\le22$', '$9$'],
          ['$22<t\\le27$', '$4$'],
        ],
      },
      prompt: 'Which point should you plot before the first upper class boundary to start the cumulative frequency graph?',
      answer: {
        type: 'choice',
        options: [tex`$(0,0)$`, tex`$(12,6)$`, tex`$(17,0)$`, tex`$(12,0)$`],
        correct: 3,
      },
      marks: 1,
      seconds: 40,
      solution: [
        tex`The first lower class boundary is $12$.
All recorded times are greater than $12$, so the cumulative frequency there is $0$. Start at $(12,0)$.`,
        tex`第一组的下组界为 $12$。
所有记录时间都大于 $12$，所以这里的累计频数为 $0$。从 $(12,0)$ 开始作图。`,
      ],
      retry: [
        'Identify the first lower class boundary. Count the observations at or below that boundary.',
        '先确定第一组的下组界，再看有多少观测值不超过这个组界。',
      ],
      optionRetry: [
        [tex`The vertical coordinate $0$ is right. Use the first lower class boundary for the horizontal coordinate.`,
          tex`纵坐标 $0$ 正确。横坐标应取第一组的下组界。`],
        [tex`The horizontal coordinate $12$ is right. The $6$ times in the first class are all greater than $12$.`,
          tex`横坐标 $12$ 正确。第一组的 $6$ 个时间都大于 $12$。`],
        [tex`The first class ends at $17$. At that point, all $6$ times in the class have been counted.`,
          tex`第一组到 $17$ 为止。累计到 $17$ 时，该组的 $6$ 个时间都已计入。`],
        null,
      ],
    },
    {
      id: 's1-foundation-1-cumulative-upper-boundary-point',
      number: 23,
      skill: ['Pair a cumulative total with its upper class boundary', '把累计频数配到相应的上组界'],
      context: tex`Distances $d$ metres and their running totals are shown.`,
      figure: {
        type: 'statistics-frequency-table',
        headers: [['$d$', '$d$'], ['Cumulative frequency', '累计频数']],
        rows: [
          ['$5<d\\le10$', '$4$'],
          ['$10<d\\le15$', '$7$'],
          ['$15<d\\le20$', '$12$'],
        ],
      },
      prompt: 'Which point represents the cumulative total through the second class?',
      answer: {
        type: 'choice',
        options: [tex`$(12.5,7)$`, tex`$(15,7)$`, tex`$(10,7)$`, tex`$(15,3)$`],
        correct: 1,
      },
      marks: 1,
      seconds: 40,
      solution: [
        tex`The second class ends at $d=15$.
The running total at that boundary is $7$. Plot $(15,7)$.`,
        tex`第二组的上组界为 $d=15$。
到这个组界的累计频数为 $7$，因此描点 $(15,7)$。`,
      ],
      retry: [
        'Read the upper boundary of the second class and pair it with that row’s cumulative frequency.',
        '读出第二组的上组界，并把它与同一行的累计频数配成坐标。',
      ],
      optionRetry: [
        ['This uses the class midpoint. The cumulative total through the whole class belongs at its upper boundary.',
          '这里用了组中值。累计到整组末尾的频数应对应上组界。'],
        null,
        ['This is the start of the second class. The point asked for counts the whole second class, so find its end.',
          '这里用了第二组的下组界。题目要求累计到第二组结束，因此应找该组的末端。'],
        [tex`$7-4=3$ gives the frequency in the second class alone. Use the running total to give the point’s vertical coordinate.`,
          tex`$7-4=3$ 只得到第二组的频数。纵坐标应使用累计频数。`],
      ],
    },
    {
      id: 's1-foundation-1-cumulative-total-at-boundary',
      number: 24,
      skill: ['Calculate a cumulative frequency at a class boundary', '计算给定组界处的累计频数'],
      context: tex`Packing times $t$ seconds have the following frequencies.`,
      figure: {
        type: 'statistics-frequency-table',
        headers: [['$t$', '$t$'], ['Frequency, $f$', '频数 $f$']],
        rows: [
          ['$12<t\\le20$', '$5$'],
          ['$20<t\\le28$', '$9$'],
          ['$28<t\\le32$', '$7$'],
          ['$32<t\\le38$', '$4$'],
        ],
      },
      prompt: tex`Find the cumulative frequency at $t=32$.`,
      answer: { type: 'number', expected: 21 },
      marks: 1,
      seconds: 45,
      solution: [
        tex`Count all observations up to and including $t=32$. The first three classes all end at or below $32$.
The cumulative frequency is $5+9+7=21$.`,
        tex`计入所有不超过 $t=32$ 的观测值。前三个组的上组界都不超过 $32$。
累计频数为 $5+9+7=21$。`,
      ],
      retry: [
        'Add the class frequencies up to the row whose upper boundary is the time asked for.',
        '从第一组开始累加，直到上组界等于题目所给时间的那一组。',
      ],
    },
  ],
}
