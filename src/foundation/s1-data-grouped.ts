import type { FoundationSection } from './types.ts'

const tex = String.raw

export const s1GroupedCentreSection: FoundationSection = {
  id: 'grouped-mean',
  title: ['Estimating the mean from grouped data', '分组数据的平均数估计'],
  questions: [
    {
      id: 's1-foundation-2-find-grouped-midpoints',
      number: 4,
      skill: ['Find the class midpoints for unequal intervals', '求不等组距的组中值'],
      context: tex`The time $t$ taken to pack an order, in minutes, is recorded in the grouped table.`,
      figure: {
        type: 'statistics-frequency-table',
        headers: [['$t$', '$t$'], ['Frequency, $f$', '频数 $f$']],
        rows: [
          ['$0\\le t<4$', '$3$'],
          ['$4\\le t<10$', '$6$'],
          ['$10\\le t<18$', '$1$'],
        ],
      },
      prompt: 'Which list gives the class midpoints in the order shown?',
      answer: {
        type: 'choice',
        options: [tex`$0,\ 4,\ 10$`, tex`$4,\ 6,\ 8$`, tex`$4,\ 10,\ 18$`, tex`$2,\ 7,\ 14$`],
        correct: 3,
      },
      marks: 1,
      seconds: 40,
      solution: [
        tex`For each interval, the midpoint is halfway between the lower and upper class boundaries.
The midpoints are $\dfrac{0+4}{2}=2$, $\dfrac{4+10}{2}=7$ and $\dfrac{10+18}{2}=14$.`,
        tex`每组的组中值位于下组界和上组界的正中间。
三组的组中值分别为 $\dfrac{0+4}{2}=2$、$\dfrac{4+10}{2}=7$ 和 $\dfrac{10+18}{2}=14$。`,
      ],
      retry: [
        'Find the value halfway between the two boundaries of each class.',
        '求每组两个组界正中间的数值。',
      ],
      optionRetry: [
        ['These are the lower boundaries. Use both boundaries to find the centre of each class.', '这些是各组的下组界。求组中值时需要同时使用上下两个组界。'],
        ['These are the class widths. A midpoint is a position on the time scale.', '这些是各组的组距。组中值是时间数轴上的一个位置。'],
        ['These are the upper boundaries. Find a value inside each class, halfway between its boundaries.', '这些是各组的上组界。请找出每组两个组界正中间、位于组内的数值。'],
        null,
      ],
    },
    {
      id: 's1-foundation-2-weighted-total-grouped-mean',
      number: 5,
      skill: ['Find the weighted total for a grouped mean', '求估计分组平均数所需的加权总和'],
      context: tex`The table shows the lengths $x$, in centimetres, of plant cuttings. The class midpoint is $m$ and the frequency is $f$.`,
      figure: {
        type: 'statistics-frequency-table',
        headers: [['$x$', '$x$'], ['$m$', '$m$'], ['Frequency, $f$', '频数 $f$']],
        rows: [
          ['$12\\le x<18$', '$15$', '$4$'],
          ['$18\\le x<26$', '$22$', '$3$'],
          ['$26\\le x<38$', '$32$', '$5$'],
        ],
      },
      prompt: 'What is the estimated total length of the cuttings, in centimetres?',
      answer: {
        type: 'choice',
        options: ['$69$', '$286$', '$232$', '$340$'],
        correct: 1,
      },
      marks: 1,
      seconds: 45,
      solution: [
        tex`Represent each cutting in a class by its midpoint $m$. There are $f$ cuttings in that class.
The estimated total length is $\sum fm=4(15)+3(22)+5(32)=286\,\mathrm{cm}$.`,
        tex`用组中值 $m$ 代表该组每一根插条的长度。该组有 $f$ 根插条。
估计总长度为 $\sum fm=4(15)+3(22)+5(32)=286\,\mathrm{cm}$。`,
      ],
      retry: [
        'Find each class’s contribution by multiplying its midpoint by the number of cuttings in the class.',
        '用每组的组中值乘以该组插条的根数，求出每组对总长度的贡献。',
      ],
      optionRetry: [
        ['This counts each midpoint once. Use the frequency to count how many cuttings it represents.', '这里把每个组中值只计入一次。用频数确定每个组中值代表几根插条。'],
        null,
        ['You have weighted the lower class boundaries. Apply the same frequencies to the midpoints.', '你用频数乘了各组的下组界。请改用组中值。'],
        ['You have weighted the upper class boundaries. Use the midpoints to model the lengths in each class.', '你用频数乘了各组的上组界。估计各组的长度时要用组中值。'],
      ],
    },
    {
      id: 's1-foundation-2-estimate-grouped-mean',
      number: 6,
      skill: ['Estimate a mean using class midpoints and frequencies', '用组中值和频数估计平均数'],
      context: tex`The grouped table shows the journey times $t$, in minutes, of a group of commuters.`,
      figure: {
        type: 'statistics-frequency-table',
        headers: [['$t$', '$t$'], ['Frequency, $f$', '频数 $f$']],
        rows: [
          ['$0\\le t<6$', '$1$'],
          ['$6\\le t<14$', '$4$'],
          ['$14\\le t<22$', '$3$'],
        ],
      },
      prompt: 'Using class midpoints, estimate the mean journey time in minutes. Give a fraction or a decimal.',
      answer: { type: 'exact', expected: '97/8' },
      marks: 3,
      seconds: 65,
      solution: [
        tex`The class midpoints, in minutes, are $3$, $10$ and $18$.
The estimated total time is $\sum fm=1(3)+4(10)+3(18)=97$. There are $\sum f=8$ commuters.
The estimated mean is $\dfrac{\sum fm}{\sum f}=\dfrac{97}{8}=12.125$ minutes. The table supplies class intervals, so the exact original mean is unknown.`,
        tex`三组的组中值分别为 $3$、$10$ 和 $18$ 分钟。
估计总时间为 $\sum fm=1(3)+4(10)+3(18)=97$ 分钟。通勤者共有 $\sum f=8$ 人。
估计平均数为 $\dfrac{\sum fm}{\sum f}=\dfrac{97}{8}=12.125$ 分钟。表中只给出组区间，无法确定原始数据的准确平均数。`,
      ],
      retry: [
        'Represent every time by its class midpoint. Find the estimated total time and divide by the number of commuters.',
        '用各组的组中值代表该组的每个时间。先估计总时间，再除以通勤者总人数。',
      ],
    },
  ],
}

export const s1GroupedVariationSection: FoundationSection = {
  id: 'grouped-standard-deviation',
  title: ['Estimating variance and standard deviation', '分组方差与标准差的估计'],
  questions: [
    {
      id: 's1-foundation-3-weighted-squared-total',
      number: 7,
      skill: ['Weight squared midpoints by the class frequencies', '用组频数加权计算组中值的平方和'],
      context: tex`The grouped data give the distances $d$, in kilometres, of some cycle trips. Let $m$ be the class midpoint and $f$ the class frequency.`,
      figure: {
        type: 'statistics-frequency-table',
        headers: [['$d$', '$d$'], ['Frequency, $f$', '频数 $f$']],
        rows: [
          ['$0\\le d<4$', '$2$'],
          ['$4\\le d<8$', '$4$'],
          ['$8\\le d<12$', '$1$'],
        ],
      },
      prompt: tex`Find $\sum fm^2$ for the grouped data.`,
      answer: {
        type: 'choice',
        options: ['$140$', '$692$', '$252$', '$38$'],
        correct: 2,
      },
      marks: 1,
      seconds: 45,
      solution: [
        tex`The class midpoints are $2$, $6$ and $10$.
Square each midpoint before multiplying it by its frequency. Then $\sum fm^2=2(2^2)+4(6^2)+1(10^2)=252$.`,
        tex`三组的组中值为 $2$、$6$ 和 $10$。
先将每个组中值平方，再乘相应的频数。于是 $\sum fm^2=2(2^2)+4(6^2)+1(10^2)=252$。`,
      ],
      retry: [
        'Each observation contributes the square of its class midpoint. Count that square once for each observation.',
        '每个数据贡献的是所在组组中值的平方。同组有多少个数据，就把这个平方计入多少次。',
      ],
      optionRetry: [
        ['This adds one square per class. Use the frequencies to count the observations represented by each square.', '这里只把每组平方值加了一次。还需用频数计算该平方值应加几次。'],
        ['This squares the frequency as part of the product. Square the midpoint first, then multiply by the frequency.', '这里把频数也一起平方了。先将组中值平方，再乘频数。'],
        null,
        [
          tex`This is $\sum fm$. The requested sum uses the square of every midpoint.`,
          tex`这是 $\sum fm$。题目要求的和要使用各组中值的平方。`,
        ],
      ],
    },
    {
      id: 's1-foundation-3-estimate-grouped-variance',
      number: 8,
      skill: ['Estimate variance from grouped totals using the total frequency', '用分组总量和总频数估计方差'],
      context: tex`The grouped table records drying times $t$, in hours, for ten samples. Using the class midpoint $m$ and frequency $f$, $\sum fm=36$ and $\sum fm^2=154$.`,
      figure: {
        type: 'statistics-frequency-table',
        headers: [['$t$', '$t$'], ['Frequency, $f$', '频数 $f$']],
        rows: [
          ['$0\\le t<2$', '$2$'],
          ['$2\\le t<4$', '$3$'],
          ['$4\\le t<6$', '$5$'],
        ],
      },
      prompt: tex`Find the estimated variance of these ten drying times, in $\mathrm{h}^2$.`,
      answer: {
        type: 'choice',
        options: [
          tex`$\dfrac{61}{25}$`, tex`$\dfrac{122}{45}$`, tex`$\dfrac{\sqrt{61}}{5}$`, tex`$\dfrac{77}{5}$`,
        ],
        correct: 0,
      },
      marks: 1,
      seconds: 50,
      solution: [
        tex`The total frequency is $n=10$. Use this denominator for both means.
The estimated variance is $\dfrac{154}{10}-\left(\dfrac{36}{10}\right)^2=\dfrac{61}{25}$, in $\mathrm{h}^2$.`,
        tex`总频数为 $n=10$。计算组中值的加权平均数和组中值平方的加权平均数时，分母都用 $10$。
估计方差为 $\dfrac{154}{10}-\left(\dfrac{36}{10}\right)^2=\dfrac{61}{25}$，单位为 $\mathrm{h}^2$。`,
      ],
      retry: [
        'Find the mean of the squares, then subtract the square of the mean. Use the total frequency for both means.',
        '先求平方的平均数，再减去平均数的平方。两个平均数的分母都用总频数。',
      ],
      optionRetry: [
        null,
        ['This uses a divisor of nine for the squared deviations. Here we are finding the variance of the ten recorded times using the total frequency.', '这里将离差平方和除以九。题目要求估计这十个数据的方差，应除以总频数。'],
        ['This is the estimated standard deviation. The question asks for the variance before the square root.', '这是估计标准差。题目要求开平方之前的方差。'],
        ['This is the estimated mean of the squares. Subtract the square of the estimated mean to obtain the variance.', '这是平方的估计平均数。还应减去估计平均数的平方，得到方差。'],
      ],
    },
    {
      id: 's1-foundation-3-estimate-grouped-standard-deviation',
      number: 9,
      skill: ['Estimate a standard deviation using grouped frequency data', '利用分组频数数据估计标准差'],
      context: tex`The grouped table records the masses $x$, in grams, of six packets of seeds.`,
      figure: {
        type: 'statistics-frequency-table',
        headers: [['$x$', '$x$'], ['Frequency, $f$', '频数 $f$']],
        rows: [
          ['$0\\le x<4$', '$1$'],
          ['$4\\le x<8$', '$4$'],
          ['$8\\le x<12$', '$1$'],
        ],
      },
      prompt: 'Using class midpoints, estimate the standard deviation of these masses. Give the exact value of your estimate in grams.',
      answer: { type: 'exact', expected: 'sqrt(16/3)' },
      marks: 4,
      seconds: 85,
      solution: [
        tex`The class midpoints are $2$, $6$ and $10$. The total frequency is $n=6$.
The weighted total is $\sum fm=2+4(6)+10=36$.
The weighted squared total is $\sum fm^2=2^2+4(6^2)+10^2=248$.
The estimated variance is $\dfrac{248}{6}-6^2=\dfrac{16}{3}$.
The estimated standard deviation is $\sqrt{\dfrac{16}{3}}=\dfrac{4\sqrt{3}}{3}\,\mathrm{g}$.`,
        tex`各组的组中值为 $2$、$6$ 和 $10$。总频数为 $n=6$。
加权总和为 $\sum fm=2+4(6)+10=36$。
加权平方和为 $\sum fm^2=2^2+4(6^2)+10^2=248$。
估计方差为 $\dfrac{248}{6}-6^2=\dfrac{16}{3}$。
估计标准差为 $\sqrt{\dfrac{16}{3}}=\dfrac{4\sqrt{3}}{3}\,\mathrm{g}$。`,
      ],
      retry: [
        'Work out both weighted totals using the midpoints. Divide by the total frequency when forming the means, and take the square root only after finding the variance.',
        '用组中值分别计算加权总和与加权平方和。求平均数时除以总频数，得到方差后再开平方。',
      ],
    },
  ],
}
