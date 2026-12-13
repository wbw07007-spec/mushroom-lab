import type { FoundationSection } from './types.ts'

const tex = String.raw

export const s1DataTypesSection: FoundationSection = {
  id: 'types-of-data',
  title: ['Types of data', '数据类型'],
  questions: [
    {
      id: 's1-foundation-1-recognise-categorical-data',
      number: 1,
      skill: ['Recognise a categorical variable', '识别分类变量'],
      context: 'A survey records data about journeys to a sports centre.',
      prompt: 'Which variable is categorical?',
      answer: {
        type: 'choice',
        options: ['Time taken for the journey', 'Number of stops made', 'Main mode of transport', 'Distance travelled'],
        correct: 2,
      },
      marks: 1,
      seconds: 25,
      solution: [
        'The modes of transport are categories, such as walking, bus and car.\nThe recorded category tells you how someone travelled.',
        '步行、公交和汽车是不同的交通方式类别。\n记录的是出行方式这一类别。',
      ],
      retry: ['Look for a variable recorded as a category name.', '找出用类别名称记录的变量。'],
      optionRetry: [
        ['Journey time is measured, for example in minutes. Find the variable that records a category.', '出行时间可以测量，例如以分钟计。找出记录类别的变量。'],
        ['The number of stops is a count. Look for a label such as bus or bicycle.', '停靠次数是计数。这里要找公交或自行车这样的类别名称。'],
        null,
        ['Distance is measured on a numerical scale. Which response would name a category?', '距离在数值刻度上测量。哪个回答会给出类别名称？'],
      ],
    },
    {
      id: 's1-foundation-1-identify-discrete-count',
      number: 2,
      skill: ['Identify a discrete numerical variable', '识别离散数值变量'],
      context: 'A depot records data about its parcel deliveries.',
      prompt: 'Which variable is quantitative and discrete?',
      answer: {
        type: 'choice',
        options: ['Number of parcels in a delivery', 'Total mass of the parcels', 'Duration of delivery', 'Destination code'],
        correct: 0,
      },
      marks: 1,
      seconds: 30,
      solution: [
        tex`A parcel count takes separate values $1,2,3,\ldots$.
Counting whole parcels gives a discrete numerical variable.`,
        tex`包裹个数只能取互不连续的值 $1,2,3,\ldots$。
对整件包裹计数，得到的是离散数值变量。`,
      ],
      retry: ['Which quantity can be counted in whole numbers only?', '哪个变量只能按整数计数？'],
      optionRetry: [
        null,
        ['Mass can take any value between two nearby measurements. Look for a count of separate objects.', '质量可以在两个相近的测量值之间连续变化。请找出对单个物体的计数。'],
        ['Time is a measurement. Which option would rule out values between successive integers?', '用时是测量量。哪个选项无法取相邻两个整数之间的数值？'],
        ['A destination code is a label, even if it is written using digits.', '目的地代码用于标记类别，即使它由数字组成。'],
      ],
    },
    {
      id: 's1-foundation-1-measurement-remains-continuous',
      number: 3,
      skill: ['Classify a rounded measurement', '判断舍入后的测量量所属类型'],
      context: 'A timer records each waiting time to the nearest second.',
      prompt: 'How should the underlying waiting time be classified?',
      answer: {
        type: 'choice',
        options: ['Unordered categorical', 'Discrete quantitative', 'Continuous quantitative', 'Ordered categorical'],
        correct: 2,
      },
      marks: 1,
      seconds: 35,
      solution: [
        tex`An actual waiting time can be $18.2$ or $18.6$ seconds.
Recording to the nearest second changes the precision. The underlying waiting time is continuous.`,
        tex`实际等待时间可以是 $18.2$ 秒或 $18.6$ 秒。
精确到秒只改变记录精度。等待时间本身是连续变量。`,
      ],
      retry: ['Think about the true time before the timer rounds it.', '想一想计时器舍入前的实际时间。'],
      optionRetry: [
        ['The waiting time records a measured quantity. What values could it take before rounding?', '等待时间是一个测量量。它在舍入前可以取哪些值？'],
        ['The recorded readings are whole seconds. The question asks about the time before rounding.', '记录值以整秒表示。题目问的是舍入前的实际时间。'],
        null,
        ['The answers are actual measurements. They are recorded numerically rather than as labels such as short, medium and long.', '实际用时用数值测量。题目没有将它分成短、中、长这类有顺序的类别。'],
      ],
    },
  ],
}

export const s1ClassBoundarySection: FoundationSection = {
  id: 'class-boundaries-and-density',
  title: ['Class boundaries and frequency density', '组界与频数密度'],
  questions: [
    {
      id: 's1-foundation-1-find-rounded-class-boundaries',
      number: 7,
      skill: ['Identify the class boundaries of rounded measurements', '确定舍入后的数据分组的组界'],
      context: tex`Lengths $x$, in centimetres, are rounded to the nearest centimetre, with halfway values rounded up. A class contains the recorded values from $18$ to $21$ inclusive.`,
      prompt: 'Which interval contains the actual lengths in this class?',
      answer: {
        type: 'choice',
        options: [tex`$18\le x<22$`, tex`$17.5\le x<21.5$`, tex`$17.5<x\le21.5$`, tex`$17\le x<22$`],
        correct: 1,
      },
      marks: 1,
      seconds: 45,
      solution: [
        tex`The halfway value $17.5$ rounds up to $18$, so it belongs to the class.
The next class starts at $21.5$, since $21.5$ rounds up to $22$.
The interval is $17.5\le x<21.5$.`,
        tex`中间值 $17.5$ 向上舍入为 $18$，因此属于本组。
$21.5$ 向上舍入为 $22$，因此是下一组的起点。
本组区间为 $17.5\le x<21.5$。`,
      ],
      retry: ['Take half of the recording unit on either side of the recorded endpoints. Check which class contains each halfway value.', '在两个记录端点的外侧各取半个记录单位。判断两个中间值分别归入哪一组。'],
      optionRetry: [
        ['These are whole centimetres. Find where the rounding changes from one recorded integer to the next.', '这里写的是整数厘米。找出舍入结果从一个整数变到下一个整数的临界值。'],
        null,
        [tex`The boundary values are right. Round $17.5$ and $21.5$ using the halfway rule to decide which endpoint belongs to the class.`,
          tex`组界的数值正确。用中间值向上舍入的约定判断是否纳入 $17.5$ 和 $21.5$。`],
        ['The recording unit is one centimetre. Use half a centimetre to locate the class boundaries.', '记录单位为一厘米。确定组界时要用半厘米。'],
      ],
    },
    {
      id: 's1-foundation-1-find-width-from-boundaries',
      number: 8,
      skill: ['Calculate class width from the boundaries', '用组界求组距'],
      context: tex`A class contains the lengths $1.25\le x<1.75$, where $x$ is measured in metres.`,
      prompt: 'What is the class width?',
      answer: {
        type: 'choice',
        options: [tex`$0.25\,\mathrm m$`, tex`$1.50\,\mathrm m$`, tex`$3.00\,\mathrm m$`, tex`$0.50\,\mathrm m$`],
        correct: 3,
      },
      marks: 1,
      seconds: 30,
      solution: [
        tex`$\text{Class width}=1.75-1.25=0.50\,\mathrm m$.
Subtract the lower boundary from the upper boundary.`,
        tex`$\text{组距}=1.75-1.25=0.50\,\mathrm m$。
用上组界减去下组界。`,
      ],
      retry: ['Use the difference between the given boundaries.', '求所给两个组界的差。'],
      optionRetry: [
        ['This is the distance from the midpoint to one boundary. Use the whole interval.', '这是中点到一个组界的距离。组距要取整个区间的长度。'],
        ['This is the midpoint of the interval. Width measures the distance from one boundary to the other.', '这是区间中点。组距表示两个组界之间的距离。'],
        ['This is the sum of the boundaries. Width measures their separation.', '这是两个组界的和。组距表示两者相隔多远。'],
        null,
      ],
    },
    {
      id: 's1-foundation-1-calculate-frequency-density',
      number: 9,
      skill: ['Calculate frequency density from grouped data', '根据分组数据计算频数密度'],
      context: tex`There are $18$ trials with a completion time $t$ in the class $12.5\le t<17.5$, where $t$ is measured in seconds.`,
      prompt: 'Find the frequency density for this class, in trials per second.',
      answer: { type: 'exact', expected: '18/5' },
      marks: 2,
      seconds: 55,
      solution: [
        tex`The class width is $17.5-12.5=5$ seconds.
$\text{Frequency density}=\dfrac{\text{frequency}}{\text{class width}}=\dfrac{18}{5}=3.6$ trials per second.`,
        tex`组距为 $17.5-12.5=5$ 秒。
$\text{频数密度}=\dfrac{\text{频数}}{\text{组距}}=\dfrac{18}{5}=3.6$，即每秒 $3.6$ 次。`,
      ],
      retry: ['Find the width in seconds. Then divide the number of trials by that width.', '先求以秒计的组距，再用试验次数除以组距。'],
    },
  ],
}
