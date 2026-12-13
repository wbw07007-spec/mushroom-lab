import type { FoundationSection } from './types.ts'

const tex = String.raw

export const s1BoxPlotSection: FoundationSection = {
  id: 'box-plots',
  title: ['Reading box-and-whisker plots', '读箱线图'],
  questions: [
    {
      id: 's1-foundation-3-box-plot-read-median',
      number: 4,
      skill: ['Read the median from a box plot', '从箱线图读出中位数'],
      context: 'The box plot shows the travel times of a group of students.',
      prompt: 'Find the median travel time, in minutes.',
      figure: {
        type: 'statistics-box',
        label: ['Travel time (min)', '通勤时间（分钟）'],
        domain: [0, 40],
        ticks: [0, 5, 10, 15, 20, 25, 30, 35, 40],
        values: [5, 10, 20, 25, 35],
      },
      answer: { type: 'choice', options: [tex`$10$`, tex`$20$`, tex`$25$`, tex`$35$`], correct: 1 },
      marks: 1,
      seconds: 30,
      solution: [
        tex`The vertical line inside the box marks the median.
Read the scale directly below that line. The median is $20\,\mathrm{min}$.`,
        tex`箱内的竖线标出中位数。
读这条竖线正下方的刻度，得中位数为 $20\,\mathrm{min}$。`,
      ],
      retry: ['Look for the line inside the box, then read its position on the scale.', '找出箱内的竖线，再读它在标尺上的位置。'],
      optionRetry: [
        ['This is the left edge of the box, which marks the lower quartile. Look for the line inside the box.', '这是箱体左边缘，表示下四分位数。找箱内的竖线。'],
        null,
        ['This is the right edge of the box, which marks the upper quartile. Look for the line inside the box.', '这是箱体右边缘，表示上四分位数。找箱内的竖线。'],
        ['This is the end of the right whisker, which marks the maximum. Locate the median inside the box.', '这是右须端点，表示最大值。中位数在箱体内。'],
      ],
    },
    {
      id: 's1-foundation-3-box-plot-read-quartile-interval',
      number: 5,
      skill: ['Identify the interval between the two quartiles', '辨认两个四分位数之间的区间'],
      context: 'The box plot shows how long readers spend at a book fair.',
      prompt: 'Which interval runs from the lower quartile to the upper quartile?',
      figure: {
        type: 'statistics-box',
        label: ['Time spent (min)', '停留时间（分钟）'],
        domain: [0, 50],
        ticks: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50],
        values: [10, 15, 25, 35, 45],
      },
      answer: {
        type: 'choice',
        options: [tex`$10$ to $45$ minutes`, tex`$15$ to $25$ minutes`, tex`$25$ to $35$ minutes`, tex`$15$ to $35$ minutes`],
        correct: 3,
      },
      marks: 1,
      seconds: 35,
      solution: [
        tex`The left edge of the box gives $Q_1=15$. The right edge gives $Q_3=35$.
The interval is from $15$ to $35$ minutes.`,
        tex`箱体左边缘给出 $Q_1=15$，右边缘给出 $Q_3=35$。
所求区间是 $15$ 到 $35$ 分钟。`,
      ],
      retry: ['Read the two edges of the box on the scale.', '对照标尺，读出箱体左右两个边缘对应的值。'],
      optionRetry: [
        ['Those are the whisker endpoints. The two edges of the box give the quartiles.', '这两个值来自须的端点。箱体的左右边缘才给出四分位数。'],
        ['The left edge is right. The median is inside the box. Use the right edge for the upper quartile.', '左边缘读对了。箱内竖线是中位数，上四分位数在右边缘。'],
        ['The right edge is right. The median is inside the box. Use the left edge for the lower quartile.', '右边缘读对了。箱内竖线是中位数，下四分位数在左边缘。'],
        null,
      ],
    },
    {
      id: 's1-foundation-3-box-plot-calculate-iqr',
      number: 6,
      skill: ['Calculate the interquartile range from a box plot', '从箱线图计算四分位距'],
      context: 'The box plot shows the daily distances cycled by a group of commuters.',
      prompt: 'Find the interquartile range, in kilometres.',
      figure: {
        type: 'statistics-box',
        label: ['Distance (km)', '骑行距离（千米）'],
        domain: [0, 18],
        ticks: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18],
        values: [2, 4, 8, 14, 16],
      },
      answer: { type: 'number', expected: 10 },
      marks: 2,
      seconds: 55,
      solution: [
        tex`Read the box edges to obtain $Q_1=4$ and $Q_3=14$.
The interquartile range is $Q_3-Q_1=14-4=10\,\mathrm{km}$.`,
        tex`读出箱体左右边缘，得 $Q_1=4$，$Q_3=14$。
四分位距为 $Q_3-Q_1=14-4=10\,\mathrm{km}$。`,
      ],
      retry: ['Use both edges of the box. Subtract the lower quartile from the upper quartile.', '用箱体两侧的边缘读出四分位数，再用上四分位数减去下四分位数。'],
    },
  ],
}

export const s1HistogramSection: FoundationSection = {
  id: 'histograms',
  title: ['Histograms and frequency density', '直方图与频数密度'],
  questions: [
    {
      id: 's1-foundation-1-histogram-read-frequency-density',
      number: 10,
      skill: ['Read the frequency density of a class', '从直方图读出一个组的频数密度'],
      context: tex`The histogram shows the lengths $x$ centimetres of a set of offcuts.`,
      prompt: tex`Find the frequency density of the class $15\le x<25$.`,
      figure: {
        type: 'statistics-histogram',
        label: ['Length (cm)', '长度（厘米）'],
        densityUnit: ['offcuts per cm', '每厘米的边角料件数'],
        xTicks: [0, 5, 10, 15, 20, 25, 30],
        yTicks: [0, 1, 2, 3, 4, 5],
        bars: [
          { from: 0, to: 5, density: 1 },
          { from: 5, to: 15, density: 4 },
          { from: 15, to: 25, density: 3 },
          { from: 25, to: 30, density: 2 },
        ],
      },
      answer: { type: 'choice', options: [tex`$4$`, tex`$2$`, tex`$3$`, tex`$30$`], correct: 2 },
      marks: 1,
      seconds: 30,
      solution: [
        tex`Locate the bar between $15$ and $25$ on the horizontal axis.
Read the height of that bar on the frequency density axis. Its height is $3$.`,
        tex`在横轴上找出从 $15$ 到 $25$ 的长方形。
对照纵轴读这个长方形的高度，得频数密度为 $3$。`,
      ],
      retry: ['Identify the bar using both class boundaries. Read its height on the vertical axis.', '用两个组界找到对应的长方形，再在纵轴上读出高度。'],
      optionRetry: [
        [tex`This height belongs to the bar ending at $15$. Use the bar that starts at $15$.`,
          tex`这个高度属于在 $15$ 处结束的长方形。所求的是从 $15$ 开始的长方形。`],
        [tex`This height belongs to the bar starting at $25$. Read the bar that ends at $25$.`,
          tex`这个高度属于从 $25$ 开始的长方形。所求的是在 $25$ 处结束的长方形。`],
        null,
        ['Multiplying the height by the width gives the frequency. Here the question asks for the height alone.',
          '高度乘以组距得到频数。本题只需要读出高度。'],
      ],
    },
    {
      id: 's1-foundation-1-histogram-compare-class-frequency',
      number: 11,
      skill: ['Compare class frequencies using bar areas', '用长方形面积比较各组的频数'],
      context: tex`The histogram shows waiting times of $t$ minutes at a parcel collection point.`,
      prompt: 'Which class contains the greatest number of waiting times?',
      figure: {
        type: 'statistics-histogram',
        label: ['Waiting time (min)', '等候时间（分钟）'],
        densityUnit: ['waits per min', '每分钟的记录数'],
        xTicks: [0, 5, 10, 15, 20, 25, 30, 35],
        yTicks: [0, 1, 2, 3, 4, 5],
        bars: [
          { from: 0, to: 5, density: 4 },
          { from: 5, to: 15, density: 3 },
          { from: 15, to: 30, density: 1 },
          { from: 30, to: 35, density: 2 },
        ],
      },
      answer: {
        type: 'choice',
        options: [tex`$5\le t<15$`, tex`$0\le t<5$`, tex`$15\le t<30$`, tex`$30\le t<35$`],
        correct: 0,
      },
      marks: 2,
      seconds: 60,
      solution: [
        tex`Frequency is class width multiplied by frequency density, so compare the bar areas.
From left to right, the frequencies are $5(4)=20$, $10(3)=30$, $15(1)=15$ and $5(2)=10$.
The largest frequency is $30$, in the class $5\le t<15$.`,
        tex`频数等于组距乘频数密度，所以应比较各长方形的面积。
从左到右，各组频数分别为 $5(4)=20$、$10(3)=30$、$15(1)=15$ 和 $5(2)=10$。
最大的频数是 $30$，对应的组是 $5\le t<15$。`,
      ],
      retry: ['For each bar, multiply the difference between its class boundaries by its height.', '对每个长方形，用两个组界之差乘以高度。'],
      optionRetry: [
        null,
        ['This bar is tallest. Its class is narrower than the next class. Compare the two areas.', '这个长方形最高，但组距比右边一组小。比较这两个长方形的面积。'],
        ['This bar is widest. Its height is also needed to find its frequency.', '这个长方形最宽。求频数时还需要用到它的高度。'],
        ['This bar is neither as wide nor as tall as the bar for the second class. Compare their areas.', '这个长方形比第二组的长方形更窄也更矮。比较两者的面积。'],
      ],
    },
    {
      id: 's1-foundation-1-histogram-calculate-class-frequency',
      number: 12,
      skill: ['Calculate the frequency of one histogram class', '从直方图计算一个组的频数'],
      context: 'The histogram shows the masses of parcels on a delivery route.',
      prompt: tex`Find the number of parcels with mass at least $15\,\mathrm{kg}$ and less than $25\,\mathrm{kg}$.`,
      figure: {
        type: 'statistics-histogram',
        label: ['Mass (kg)', '质量（千克）'],
        densityUnit: ['parcels per kg', '每千克的包裹数'],
        xTicks: [0, 5, 10, 15, 20, 25, 30],
        yTicks: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5],
        bars: [
          { from: 0, to: 10, density: 1.5 },
          { from: 10, to: 15, density: 3 },
          { from: 15, to: 25, density: 2.5 },
          { from: 25, to: 30, density: 1 },
        ],
      },
      answer: { type: 'number', expected: 25 },
      marks: 2,
      seconds: 55,
      solution: [
        tex`The class has width $25-15=10\,\mathrm{kg}$. Its bar has frequency density $2.5$ parcels per kilogram.
The frequency is the bar area, $10\times 2.5=25$ parcels.`,
        tex`这一组的组距为 $25-15=10\,\mathrm{kg}$，频数密度为每千克 $2.5$ 件。
频数等于长方形面积，即 $10\times 2.5=25$ 件。`,
      ],
      retry: ['Read the bar height from the vertical scale. Multiply that density by the class width.', '从纵轴读出频数密度，再乘以组距。'],
    },
  ],
}

export const s1CumulativeFrequencySection: FoundationSection = {
  id: 'cumulative-frequency',
  title: ['Cumulative frequency graphs', '累计频数图'],
  questions: [
    {
      id: 's1-foundation-1-cumulative-frequency-read-below',
      number: 13,
      skill: ['Read how many observations are at or below a value', '读取不超过给定值的观测数'],
      context: 'The cumulative frequency graph shows the distribution of quiz scores.',
      prompt: tex`Use the graph to estimate the number of students who scored at most $20$ marks.`,
      figure: {
        type: 'statistics-cumulative-frequency',
        label: ['Score (marks)', '得分（分）'],
        xTicks: [0, 10, 20, 30, 40, 50],
        yTicks: [0, 10, 20, 30, 40, 50, 60, 70, 80],
        points: [[0, 0], [10, 10], [20, 30], [30, 50], [40, 70], [50, 80]],
      },
      answer: { type: 'choice', options: [tex`$20$`, tex`$50$`, tex`$80$`, tex`$30$`], correct: 3 },
      marks: 1,
      seconds: 40,
      solution: [
        tex`Start at $20$ on the score axis and move vertically to the graph.
Read across to the cumulative frequency axis. The value is $30$, so the estimate is $30$ students.`,
        tex`从得分轴上的 $20$ 向上找到图线。
再向左读累计频数，得估计值为 $30$ 人。`,
      ],
      retry: ['Start with the given score on the horizontal axis and read the corresponding cumulative frequency.', '先在横轴找到给定分数，再读对应的累计频数。'],
      optionRetry: [
        ['The given score is on the horizontal axis. The number of students is read from the vertical axis.', '给定的是横轴上的分数。人数应从纵轴读取。'],
        ['Subtracting the reading from the total counts students above the score. Here use the reading for scores at or below it.', '用总人数减去读数得到的是高于该分数的人数。本题取不超过该分数的累计频数。'],
        ['The last reading gives the whole group size. Start at the score asked for and take the corresponding reading.', '图线末端给出总人数。从题目指定的分数出发，读对应的累计频数。'],
        null,
      ],
    },
    {
      id: 's1-foundation-1-cumulative-frequency-estimate-median',
      number: 14,
      skill: ['Estimate a median using half the total frequency', '用总频数的一半估计中位数'],
      context: 'The graph shows cumulative frequencies for the times taken to finish a puzzle.',
      prompt: 'Use the graph to estimate the median time, in minutes.',
      figure: {
        type: 'statistics-cumulative-frequency',
        label: ['Completion time (min)', '完成时间（分钟）'],
        xTicks: [0, 5, 10, 15, 20, 25, 30],
        yTicks: [0, 10, 20, 30, 40, 50, 60],
        points: [[0, 0], [5, 10], [10, 30], [15, 50], [20, 60], [25, 60], [30, 60]],
      },
      answer: { type: 'choice', options: [tex`$5$`, tex`$10$`, tex`$15$`, tex`$20$`], correct: 1 },
      marks: 2,
      seconds: 55,
      solution: [
        tex`The final cumulative frequency is $60$, so use $\dfrac{60}{2}=30$ on the vertical axis.
Move from $30$ across to the graph and then down to the time axis. The estimated median is $10\,\mathrm{min}$.`,
        tex`末端累计频数为 $60$，因此在纵轴上取 $\dfrac{60}{2}=30$。
从 $30$ 水平找到图线，再垂直向下读时间轴，得中位数的估计值为 $10\,\mathrm{min}$。`,
      ],
      retry: ['Read the final cumulative frequency and halve it. Start at that level on the vertical axis.', '把末端累计频数除以二，再从纵轴这个高度出发读图。'],
      optionRetry: [
        [tex`At $5$ minutes the cumulative frequency is $10$. Check whether this reaches half the total.`,
          tex`$5$ 分钟对应的累计频数为 $10$。检查这个人数是否达到总人数的一半。`],
        null,
        ['The midpoint of the horizontal scale need not be the median. Take half the total on the vertical axis.',
          '横轴的中点未必是中位数。应先在纵轴上取总频数的一半。'],
        [tex`At $20$ minutes the graph already reaches the full cumulative frequency. Use half the total.`,
          tex`图线在 $20$ 分钟时已经达到总频数。应从总频数的一半读图。`],
      ],
    },
    {
      id: 's1-foundation-1-cumulative-frequency-proportion-between',
      number: 15,
      skill: ['Estimate a proportion between two values', '估计两个给定值之间的比例'],
      context: 'The cumulative frequency graph shows the durations of visits to an exhibition.',
      prompt: tex`Estimate the proportion of visits lasting more than $20\,\mathrm{min}$ and at most $40\,\mathrm{min}$. Give your answer as a fraction or decimal.`,
      figure: {
        type: 'statistics-cumulative-frequency',
        label: ['Visit duration (min)', '参观时间（分钟）'],
        xTicks: [0, 10, 20, 30, 40, 50, 60],
        yTicks: [0, 10, 20, 30, 40, 50, 60, 70, 80],
        points: [[0, 0], [10, 10], [20, 20], [30, 40], [40, 50], [50, 70], [60, 80]],
      },
      answer: { type: 'exact', expected: '3/8' },
      marks: 3,
      seconds: 75,
      solution: [
        tex`Read cumulative frequencies of $20$ at $20$ minutes and $50$ at $40$ minutes.
Subtract to estimate the number in the requested interval, $50-20=30$.
The graph ends at a total of $80$ visits, so the estimated proportion is $\dfrac{30}{80}=\dfrac{3}{8}$.`,
        tex`从图上读得 $20$ 分钟处的累计频数为 $20$，$40$ 分钟处为 $50$。
两者相减，估计所求区间内有 $50-20=30$ 次参观。
图线末端显示共 $80$ 次参观，所以所求比例的估计值为 $\dfrac{30}{80}=\dfrac{3}{8}$。`,
      ],
      retry: ['Take the difference between the cumulative frequencies at the two boundaries. Divide by the final cumulative frequency.',
        '用两个边界处的累计频数相减，再除以图线末端的累计频数。'],
    },
  ],
}
