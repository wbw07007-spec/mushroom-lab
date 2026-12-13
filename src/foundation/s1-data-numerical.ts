import type { FoundationSection } from './types.ts'

const tex = String.raw

export const s1CentreSection: FoundationSection = {
  id: 'measures-of-centre',
  title: ['Mean, median and mode', '平均数、中位数与众数'],
  questions: [
    {
      id: 's1-foundation-2-median-list-even',
      number: 1,
      skill: ['Find the median of an unordered list with an even number of values', '求含偶数个数据的无序数据组的中位数'],
      context: tex`The six recorded values are $8,\ 3,\ 7,\ 4,\ 3,\ 11$.`,
      prompt: 'Find the median.',
      answer: { type: 'choice', options: ['$3$', '$6$', '$5.5$', '$7$'], correct: 2 },
      marks: 1,
      seconds: 45,
      solution: [
        tex`In increasing order the six values are $3,\ 3,\ 4,\ 7,\ 8,\ 11$.
The middle positions are the third and fourth. The median is $\dfrac{4+7}{2}=5.5$.`,
        tex`六个数按从小到大排列为 $3,\ 3,\ 4,\ 7,\ 8,\ 11$。
中间两个位置是第三和第四。中位数为 $\dfrac{4+7}{2}=5.5$。`,
      ],
      retry: [
        'Order the values first. When there are two middle values, how do you combine them?',
        '先将数据从小到大排序。如果中间有两个数据，该怎样合并它们？',
      ],
      optionRetry: [
        ['This value occurs most often. To find the median, look at the middle of the ordered list.', '这个数出现次数最多。求中位数时，要看排序后居中的数据。'],
        ['This is the mean of all six values. Find the mean of the two middle values in the ordered list.', '这是全部六个数据的平均数。请只对排序后的中间两个数据求平均。'],
        null,
        ['This is the fourth value after ordering. There are six values, so both the third and fourth positions matter.', '这是排序后的第四个数。共有六个数，因此既要考虑第四个，也要考虑第三个。'],
      ],
    },
    {
      id: 's1-foundation-2-mode-value-not-count',
      number: 2,
      skill: ['Identify the mode from repeated values', '根据数据出现次数找出众数'],
      context: tex`The numbers of tickets sold at eight kiosks are $11,\ 14,\ 11,\ 17,\ 11,\ 20,\ 14,\ 22$.`,
      prompt: 'Find the mode.',
      answer: { type: 'choice', options: ['$3$', '$22$', '$14$', '$11$'], correct: 3 },
      marks: 1,
      seconds: 30,
      solution: [
        tex`The value $11$ occurs three times and $14$ occurs twice. Each other value occurs once.
The mode is the value with the highest frequency, so the mode is $11$.`,
        tex`数据 $11$ 出现三次，$14$ 出现两次，其余数据各出现一次。
众数是频数最大的数据，所以众数为 $11$。`,
      ],
      retry: [
        'Tally the appearances of each value. Report the value with the greatest tally.',
        '统计每个数据出现的次数。写出计数最大所对应的数据。',
      ],
      optionRetry: [
        ['This is the frequency of the mode. Give the value that occurs three times.', '这是众数的频数。请写出出现三次的数据。'],
        ['This is the largest value. Compare the frequencies of the values.', '这是最大的数据。求众数要比较各数据的频数。'],
        ['This value occurs twice. Check whether any other value occurs more often.', '这个数据出现两次。检查是否有其他数据出现得更频繁。'],
        null,
      ],
    },
    {
      id: 's1-foundation-2-mean-frequency-table',
      number: 3,
      skill: ['Calculate the mean using the frequencies', '利用频数求平均数'],
      context: tex`The table gives the number $x$ of library books returned by each borrower and the frequency $f$. $\begin{array}{c|ccc}x&2&5&8\\ \hline f&3&4&1\end{array}$`,
      prompt: 'Find the mean number of books returned per borrower.',
      answer: { type: 'exact', expected: '17/4' },
      marks: 2,
      seconds: 65,
      solution: [
        tex`There are $\sum f=3+4+1=8$ borrowers.
The number of books returned is $\sum fx=3(2)+4(5)+1(8)=34$.
The mean is $\bar{x}=\dfrac{\sum fx}{\sum f}=\dfrac{34}{8}=\dfrac{17}{4}=4.25$.`,
        tex`借阅者的人数为 $\sum f=3+4+1=8$。
归还总册数为 $\sum fx=3(2)+4(5)+1(8)=34$。
平均数为 $\bar{x}=\dfrac{\sum fx}{\sum f}=\dfrac{34}{8}=\dfrac{17}{4}=4.25$。`,
      ],
      retry: [
        'Multiply each value by its frequency to count the books. What total counts the borrowers?',
        '用每个数据乘以相应的频数来计算册数。哪个总数代表借阅者人数？',
      ],
    },
  ],
}

export const s1SpreadSection: FoundationSection = {
  id: 'measures-of-spread',
  title: ['Range, interquartile range and standard deviation', '极差、四分位距与标准差'],
  questions: [
    {
      id: 's1-foundation-3-range-signed-minimum',
      number: 1,
      skill: ['Find the range when the minimum is negative', '最小值为负数时求极差'],
      context: tex`Five outdoor temperatures, in degrees Celsius, are $-6,\ -1,\ 2,\ 2,\ 5$.`,
      prompt: 'Find the range of the temperatures.',
      answer: {
        type: 'choice',
        options: [tex`$6^\circ\mathrm{C}$`, tex`$11^\circ\mathrm{C}$`, tex`$-11^\circ\mathrm{C}$`, tex`$5^\circ\mathrm{C}$`],
        correct: 1,
      },
      marks: 1,
      seconds: 35,
      solution: [
        tex`The minimum is $-6^\circ\mathrm{C}$ and the maximum is $5^\circ\mathrm{C}$.
The range is the maximum minus the minimum, so $5-(-6)=11^\circ\mathrm{C}$.`,
        tex`最低温度是 $-6^\circ\mathrm{C}$，最高温度是 $5^\circ\mathrm{C}$。
极差等于最大值减最小值，所以 $5-(-6)=11^\circ\mathrm{C}$。`,
      ],
      retry: [
        'Write the maximum minus the minimum with the negative minimum in brackets.',
        '写出最大值减最小值，并用括号括住负的最小值。',
      ],
      optionRetry: [
        ['This is the distance from the minimum to zero. The range extends to the maximum as well.', '这是从最小值到零的差。极差还要包含从零到最大值的差。'],
        null,
        ['The range is non-negative. Subtract the minimum from the maximum.', '极差为非负数。用最大值减最小值。'],
        ['This is the maximum. Use the minimum as the lower endpoint.', '这是最大值。还要用最小值作为下端点。'],
      ],
    },
    {
      id: 's1-foundation-3-iqr-median-of-halves',
      number: 2,
      skill: ['Calculate the interquartile range from two ordered halves', '将有序数据分成上下两半并求四分位距'],
      context: tex`The ordered values are $0,\ 1,\ 2,\ 3,\ 7,\ 11,\ 12,\ 18$. Use the median of each half to find its quartile.`,
      prompt: 'Find the interquartile range.',
      answer: { type: 'choice', options: ['$18$', '$11.5$', '$5$', '$10$'], correct: 3 },
      marks: 1,
      seconds: 55,
      solution: [
        tex`The median of the lower four values is $Q_1=\dfrac{1+2}{2}=1.5$.
The median of the upper four values is $Q_3=\dfrac{11+12}{2}=11.5$.
The interquartile range is $Q_3-Q_1=11.5-1.5=10$.`,
        tex`较小的四个数的中位数为 $Q_1=\dfrac{1+2}{2}=1.5$。
较大的四个数的中位数为 $Q_3=\dfrac{11+12}{2}=11.5$。
四分位距为 $Q_3-Q_1=11.5-1.5=10$。`,
      ],
      retry: [
        'Split the ordered list into two groups of four and find the middle of each group.',
        '把有序数据分成各含四个数的两组，再找每组的中位数。',
      ],
      optionRetry: [
        ['This is the full range. Find the two quartiles to measure the spread between them.', '这是全部数据的极差。求出两个四分位数，计算它们之间的差。'],
        ['This is the upper quartile. Subtract the lower quartile as well.', '这是上四分位数。还要减去下四分位数。'],
        ['This is the median of the entire list. Find each half’s median and calculate the difference.', '这是全部数据的中位数。请分别求两半的中位数，再算它们的差。'],
        null,
      ],
    },
    {
      id: 's1-foundation-3-standard-deviation-from-totals',
      number: 3,
      skill: ['Calculate the standard deviation from the total and squared total', '利用数据总和及平方和求标准差'],
      context: tex`For four observations of $x$, $\sum x=28$ and $\sum x^2=216$.`,
      prompt: 'Find the exact standard deviation of these four observations.',
      answer: { type: 'exact', expected: 'sqrt(5)' },
      marks: 3,
      seconds: 75,
      solution: [
        tex`The mean is $\bar{x}=\dfrac{28}{4}=7$.
The mean of the squares is $\dfrac{216}{4}=54$.
The variance is $\sigma^2=54-7^2=5$, using the number of observations as the denominator for each mean.
The standard deviation is $\sigma=\sqrt{5}$.`,
        tex`平均数为 $\bar{x}=\dfrac{28}{4}=7$。
各数据平方后的平均值为 $\dfrac{216}{4}=54$。
两次求平均都以数据个数作分母，方差为 $\sigma^2=54-7^2=5$。
标准差为 $\sigma=\sqrt{5}$。`,
      ],
      retry: [
        'Calculate the mean of the squares and the square of the mean. Subtract to find the variance, then take the square root.',
        '分别求各数据平方后的平均值和平均数的平方。相减求方差，再开平方求标准差。',
      ],
    },
  ],
}

export const s1StemSection: FoundationSection = {
  id: 'stem-and-leaf',
  title: ['Stem-and-leaf diagrams', '茎叶图'],
  questions: [
    {
      id: 's1-foundation-1-stem-leaf-decimal-count',
      number: 4,
      skill: ['Count readings strictly below a given decimal', '统计严格小于指定小数的数据个数'],
      context: 'The stem-and-leaf diagram shows the heights of seedlings in centimetres.',
      figure: {
        type: 'statistics-stem',
        rows: [{ stem: 1, right: [4, 9] }, { stem: 2, right: [1, 3, 5, 7] }, { stem: 3, right: [0, 4] }],
        key: [tex`Key $2\mid5$ represents $2.5\,\mathrm{cm}$.`, tex`图例 $2\mid5$ 表示 $2.5\,\mathrm{cm}$。`],
      },
      prompt: tex`How many seedlings are shorter than $2.5\,\mathrm{cm}$?`,
      answer: { type: 'choice', options: ['$5$', '$2$', '$4$', '$6$'], correct: 2 },
      marks: 1,
      seconds: 45,
      solution: [
        tex`The key shows that the leaf gives the tenths digit of the height.
The values strictly below $2.5\,\mathrm{cm}$ are $1.4,\ 1.9,\ 2.1,\ 2.3$. There are four.`,
        tex`图例说明叶表示高度的十分位。
严格小于 $2.5\,\mathrm{cm}$ 的数据为 $1.4,\ 1.9,\ 2.1,\ 2.3$，共有四个。`,
      ],
      retry: [
        'Use the key to read the first two rows. Include every height strictly below the stated value.',
        '用图例读出前两行的数据，计入所有严格小于指定高度的数据。',
      ],
      optionRetry: [
        [tex`A height of $2.5\,\mathrm{cm}$ is equal to the cutoff. Does “shorter than” include equality?`,
          tex`高度 $2.5\,\mathrm{cm}$ 等于题目给定的界限。“低于”是否包含等于的情形？`],
        [tex`Two values in stem $2$ are below $2.5\,\mathrm{cm}$. Check the preceding stem as well.`,
          tex`茎 $2$ 中有两个数低于 $2.5\,\mathrm{cm}$。也要检查前一行。`],
        null,
        [tex`The leaves $5$ and $7$ in stem $2$ do not give heights below the cutoff. Count only the leaves that do.`,
          tex`茎 $2$ 中的叶 $5$ 和 $7$ 对应的高度没有低于界限。请只数高度符合条件的叶。`],
      ],
    },
    {
      id: 's1-foundation-1-back-to-back-minimum',
      number: 5,
      skill: ['Read the minimum on the left of a back-to-back diagram', '从背靠背茎叶图左侧读出最小值'],
      context: 'The back-to-back stem-and-leaf diagram shows the scores recorded by groups A and B.',
      figure: {
        type: 'statistics-stem',
        groups: [['Group A', 'A 组'], ['Group B', 'B 组']],
        rows: [
          { stem: 3, left: [8, 4, 1], right: [0, 2, 5] },
          { stem: 4, left: [3, 0], right: [1, 7] },
          { stem: 5, left: [6, 2], right: [0, 4] },
        ],
        key: [tex`Key $2\mid5\mid4$ represents $52$ for A and $54$ for B.`,
          tex`图例 $2\mid5\mid4$ 表示 A 组的 $52$ 和 B 组的 $54$。`],
      },
      prompt: tex`Find the lowest score in group $\mathrm{A}$.`,
      answer: { type: 'choice', options: ['$38$', '$31$', '$30$', '$1$'], correct: 1 },
      marks: 1,
      seconds: 40,
      solution: [
        tex`Group $\mathrm{A}$ uses the leaves to the left of the stem.
Its smallest stem is $3$ and the smallest leaf on its side of that row is $1$. The lowest score is $31$.`,
        tex`组 $\mathrm{A}$ 使用茎左侧的叶。
它最小的茎为 $3$，该行左侧最小的叶为 $1$，所以最低分为 $31$。`,
      ],
      retry: [
        'Read only the leaves for group A. In the first row, look for the smallest leaf on that side.',
        '只看 A 组的叶。在最小的茎对应的行里，找出 A 组最小的叶。',
      ],
      optionRetry: [
        [tex`The leftmost leaf in group $\mathrm{A}$ is $8$. Compare it with the leaves closer to the stem.`,
          tex`组 $\mathrm{A}$ 在这一行最左边的叶是 $8$。请把它和更靠近茎的叶比较。`],
        null,
        [tex`The leaf $0$ in the row with stem $3$ is on the side for group $\mathrm{B}$.`,
          tex`茎 $3$ 这一行的叶 $0$ 在组 $\mathrm{B}$ 一侧。`],
        [tex`The leaf is only the units digit. Combine it with the tens digit from the stem.`,
          tex`叶只给出个位数字。还要用茎补上十位数字。`],
      ],
    },
    {
      id: 's1-foundation-1-stem-leaf-median-two-stems',
      number: 6,
      skill: ['Calculate a median from leaves on adjacent stems', '由相邻两行的叶求中位数'],
      context: 'The stem-and-leaf diagram shows the times, in minutes, of eight deliveries.',
      figure: {
        type: 'statistics-stem',
        rows: [{ stem: 1, right: [1, 5] }, { stem: 2, right: [2, 9] }, { stem: 3, right: [8, 9] },
          { stem: 4, right: [2] }, { stem: 5, right: [1] }],
        key: [tex`Key $2\mid2$ represents $22$ minutes.`, tex`图例 $2\mid2$ 表示 $22$ 分钟。`],
      },
      prompt: 'Find the median delivery time in minutes.',
      answer: { type: 'exact', expected: '67/2' },
      marks: 2,
      seconds: 65,
      solution: [
        tex`Read from the smallest stem and its smallest leaf. There are eight times, so use the fourth and fifth positions.
The fourth time is $29$ and the fifth is $38$. Their mean is $\dfrac{29+38}{2}=\dfrac{67}{2}=33.5$ minutes.`,
        tex`从最小的茎及该行最小的叶开始读。共有八个时间数据，要取第四和第五个。
第四个是 $29$，第五个是 $38$，两数的平均数为 $\dfrac{29+38}{2}=\dfrac{67}{2}=33.5$ 分钟。`,
      ],
      retry: [
        'Count observations by leaves, moving across to the next stem when a row ends. Which two positions are in the middle of eight observations?',
        '按叶逐个数数据，一行结束后转到下一个茎。八个数据的中间是哪两个位置？',
      ],
    },
  ],
}
