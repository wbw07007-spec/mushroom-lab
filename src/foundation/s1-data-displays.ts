import type { FoundationSection } from './types'

const tex = String.raw

export const s1ChoosingDisplaysSection: FoundationSection = {
  id: 'choosing-a-display',
  title: ['Choosing a suitable display', '选择合适的数据图示'],
  questions: [
    {
      id: 's1-foundation-1-display-retains-recorded-values',
      number: 16,
      skill: ['Choose a display that retains individual observations', '选择能保留各个原始观测值的图示'],
      context: 'A sports club records the completion times, to the nearest second, of 18 participants. The coach wants to see the distribution and recover every recorded time from the display.',
      prompt: 'Which display is most suitable?',
      answer: {
        type: 'choice',
        options: ['A histogram with five-second classes', 'A stem-and-leaf diagram with a key',
          'A cumulative frequency graph from five-second classes', 'A pie chart of five-second classes'],
        correct: 1,
      },
      marks: 1,
      seconds: 40,
      solution: [
        'In a stem-and-leaf diagram, each leaf combines with its stem and the key to give one recorded time. The arranged stems show the distribution and repeated leaves retain repeated times.',
        '在茎叶图中，每片叶与对应的茎及图例结合，可还原一个记录值。按顺序排列的茎能展示分布，重复的叶也保留了重复出现的时间。',
      ],
      retry: [
        'Look for a display in which each observation is shown individually and the key tells you how to read it.',
        '找出逐个显示观测值、并用图例说明读法的图示。',
      ],
      optionRetry: [
        ['A bar gives the number of times in an interval. Can its area show each recorded time inside that interval?',
          '柱子的面积给出组内记录的个数。它能还原这个区间里的每个记录值吗？'],
        null,
        ['Reading the graph at two class boundaries gives an interval count. Which display would keep the individual times inside the interval?',
          '读取两个组界处的累计频数可以得到区间频数。哪种图示还能保留区间内的各个记录值？'],
        ['A sector gives the proportion in a group. Think of a display that keeps two different times in the same group distinguishable.',
          '扇形显示一组所占的比例。想一想哪种图示能区分落在同一组内的两个不同时间。'],
      ],
    },
    {
      id: 's1-foundation-1-display-unequal-class-widths',
      number: 17,
      skill: ['Choose a display that accounts for unequal class widths', '选择能反映不等组距的图示'],
      context: tex`A field team groups its pond depth measurements into classes of width $4\,\mathrm{cm}$, $6\,\mathrm{cm}$ and $10\,\mathrm{cm}$. The class frequencies are known. The team wants adjacent rectangles on the depth scale whose areas represent those frequencies.`,
      prompt: 'Which display is most suitable?',
      answer: {
        type: 'choice',
        options: ['A bar chart with equal-width bars and class frequency as the height',
          'A pie chart with class frequency determining sector size',
          'A cumulative frequency graph on the depth scale',
          'A histogram with frequency density as the height'],
        correct: 3,
      },
      marks: 1,
      seconds: 45,
      solution: [
        tex`Use a histogram. Draw each rectangle across its class interval.
Its height is $\dfrac{\text{class frequency}}{\text{class width}}$, so multiplying its height by its width gives the class frequency.`,
        tex`使用直方图。每个柱形的宽度对应实际组区间。
柱高为 $\dfrac{\text{组频数}}{\text{组距}}$，所以柱高与柱宽相乘得到组频数。`,
      ],
      retry: [
        'A rectangle on the depth scale must span the width of its class. What must its height represent for the area to give the frequency?',
        '在深度数轴上，柱宽必须等于组距。要让面积表示频数，柱高应表示什么？',
      ],
      optionRetry: [
        ['Equal-width bars lose the actual interval widths. The horizontal scale must show each class across its full width.',
          '等宽条形无法保留各组的实际组距。横轴需要按比例显示每一组覆盖的区间。'],
        ['A sector can show a class proportion. The team wants areas of rectangles drawn along the continuous depth scale.',
          '扇形可以表示各组的比例。题目需要的是沿连续的深度刻度绘制的矩形面积。'],
        ['A cumulative graph shows the running total at each boundary. Which display uses the area of an individual rectangle to show a class frequency?',
          '累计频数图显示各个组界处的累计个数。哪种图示用每个单独矩形的面积来表示组频数？'],
        null,
      ],
    },
    {
      id: 's1-foundation-1-display-estimate-percentile',
      number: 18,
      skill: ['Choose a graph for estimating a percentile', '选择适合估算百分位数的图'],
      context: 'A clinic has grouped data for 125 waiting times. The manager wants a graph that lets her read a waiting time directly from the number of observations at or below it.',
      prompt: 'Which display is most suitable for estimating the 80th percentile?',
      answer: {
        type: 'choice',
        options: ['A cumulative frequency graph', 'A histogram showing frequency density',
          'A box-and-whisker plot', 'A pie chart of the waiting time intervals'],
        correct: 0,
      },
      marks: 1,
      seconds: 45,
      solution: [
        tex`The $80$th percentile corresponds to cumulative frequency $0.80\times125=100$.
On a cumulative frequency graph, start at $100$ on the vertical axis, go across to the graph, then go down to the time axis.`,
        tex`第 $80$ 百分位数对应的累计频数是 $0.80\times125=100$。
在累计频数图中，从纵轴上的 $100$ 水平移至图线，再竖直向下读出时间。`,
      ],
      retry: [
        'Convert the percentile to a running count. Which display has this running count on an axis?',
        '先把百分位对应的比例换成累计个数。哪种图示在坐标轴上给出这一累计个数？',
      ],
      optionRetry: [
        null,
        ['Histogram heights give densities. Reading a percentile from those heights would first require building cumulative counts from the bar areas.',
          '直方图的柱高表示频数密度。要由直方图得到百分位数，需先用面积求各组频数并累加。'],
        ['A standard box plot shows the quartiles and median. It does not give a value at the 80th percentile.',
          '标准箱线图标明四分位数和中位数，但不能直接读出第 80 百分位数。'],
        ['The sectors show proportions within the individual intervals. Which graph displays the running count against the time?',
          '各扇形显示各区间的比例。哪种图示把累计个数与对应时间放在同一张坐标图上？'],
      ],
    },
  ],
}
