import type { FoundationChapter, StatisticsFigure } from './types.ts'

const tex = String.raw

const runningTimes: Extract<StatisticsFigure, { type: 'statistics-scatter' }> = {
  type: 'statistics-scatter',
  xLabel: ['Practice sessions', '练习次数'],
  yLabel: ['Lap time (s)', '单圈用时（秒）'],
  xTicks: [0, 2, 4, 6, 8, 10],
  yTicks: [30, 35, 40, 45, 50, 55],
  points: [[1, 51], [2, 46], [3, 47], [5, 40], [6, 39], [8, 34]],
}

const marketVisits: Extract<StatisticsFigure, { type: 'statistics-scatter' }> = {
  type: 'statistics-scatter',
  xLabel: ['Visitors', '访客人数'],
  yLabel: ['Cups sold', '售出杯数'],
  xTicks: [8, 12, 16, 18, 22, 26],
  yTicks: [0, 4, 8, 12, 16, 20],
  points: [[10, 5], [12, 10], [14, 8], [18, 13], [20, 11], [22, 17], [25, 17]],
  line: [[10, 6], [26, 18]],
}

const journeyCumulative: Extract<StatisticsFigure, { type: 'statistics-cumulative-frequency' }> = {
  type: 'statistics-cumulative-frequency',
  label: ['Journey time (min)', '行程时间（分钟）'],
  xTicks: [0, 5, 10, 15, 20, 25, 30, 35, 40],
  yTicks: [0, 10, 20, 30, 40, 50],
  points: [[0, 0], [5, 4], [10, 10], [15, 18], [20, 24], [25, 30], [30, 40], [35, 47], [40, 50]],
  smooth: true,
}

export const ig0580Chapter9: FoundationChapter = {
  number: 9,
  title: ['Statistics', '统计'],
  sections: [
    {
      id: 'classifying-and-tabulating-data',
      title: ['Classifying and tabulating data', '数据分类与制表'],
      notePage: 1,
      questions: [
        {
          id: 'ig0580-foundation-9-recognise-continuous-data',
          number: 1,
          skill: ['Identify a continuous variable', '识别连续变量'],
          prompt: 'Which variable is continuous?',
          answer: { type: 'choice', options: ['Number of branches on a tree', 'Species of a tree',
            'Height of a tree measured to the nearest centimetre', 'Number of trees in a garden'], correct: 2 },
          marks: 1,
          seconds: 35,
          solution: [
            'Height is a measurement that can take any value in a range. Recording it to the nearest centimetre rounds the measurement.',
            '高度是一种测量值，可以取一定范围内的任意实数。精确到厘米只改变记录精度。',
          ],
          retry: ['Decide whether each variable is a count, a category or a measurement.',
            '判断每个变量属于计数、类别还是测量值。'],
          optionRetry: [
            ['Branches are counted in whole numbers.', '树枝数量是按整数计数的。'],
            ['Tree species are categories, such as oak or pine.', '树的种类是类别，例如橡树或松树。'],
            null,
            ['A garden can contain an integer number of trees. Look for a variable that is measured.',
              '花园里的树木数量只能取整数。请找出通过测量得到的变量。'],
          ],
        },
        {
          id: 'ig0580-foundation-9-complete-tally',
          number: 2,
          skill: ['Record a frequency as grouped tally marks', '用五个一组的计数符号记录频数'],
          context: tex`The numbers of goals in twelve games are $1,2,4,2,3,2,4,1,2,2,3,2$.`,
          prompt: 'Which tally records games with exactly 2 goals?',
          answer: { type: 'choice', options: [
            tex`$\vert\,\vert$`, tex`$\cancel{\vert\,\vert\,\vert\,\vert}$`,
            tex`$\cancel{\vert\,\vert\,\vert\,\vert}\enspace\vert$`,
            tex`$\cancel{\vert\,\vert\,\vert\,\vert}\enspace\vert\,\vert$`,
          ], correct: 2 },
          marks: 1,
          seconds: 45,
          solution: [
            tex`The value $2$ appears $6$ times.
Record five with a group of four strokes crossed by the fifth stroke. Add one more stroke to record the sixth.`,
            tex`数值 $2$ 共出现 $6$ 次。
先写四竖，第五笔斜划一组，再补一竖记录第六次。`,
          ],
          retry: ['Count every appearance of 2 in the list. Record the count in a group of five and any remaining strokes.',
            '数出列表中所有的 2。用五个一组，再加上余下的计数笔画。'],
          optionRetry: [
            ['These two strokes represent a frequency of two. Count how many times the value 2 appears.',
              '两竖表示频数为 2。题目要数数值 2 出现多少次。'],
            ['The stroke across the four upright strokes is itself the fifth tally. Check whether another stroke is needed.',
              '划过四竖的斜线本身是第五笔。请检查是否还要再加一笔。'],
            null,
            ['The full group and two extra strokes represent seven. Scan the data again, marking each match once.',
              '一个完整五笔组再加两竖表示 7。请重看列表，每个符合条件的数只记一次。'],
          ],
        },
        {
          id: 'ig0580-foundation-9-complete-two-way-table',
          number: 3,
          skill: ['Complete one cell of a two-way table', '补全双向表中的一个格子'],
          context: 'Each visitor to a pottery studio attended one activity. The table shows the number of visitors.',
          figure: {
            type: 'statistics-frequency-table',
            headers: [['Session', '场次'], ['Wheel', '拉坯'], ['Glazing', '上釉'], ['Total', '合计']],
            rows: [['AM', '16', '8', '24'], ['PM', '11', '?', '30'], ['Σ', '27', '27', '54']],
          },
          prompt: 'Find the missing frequency.',
          answer: { type: 'exact', expected: '19' },
          marks: 1,
          seconds: 45,
          solution: [
            tex`The afternoon total is $30$. It includes $11$ wheel visitors.
The missing glazing frequency is $30-11=19$.
The Glazing column gives a check because $8+19=27$.`,
            tex`下午共 $30$ 人，其中 $11$ 人参加拉坯。
所缺的上釉人数为 $30-11=19$。
上釉列也满足 $8+19=27$。`,
          ],
          retry: ['Stay in the row containing the blank. Subtract the known activity count from that row’s total.',
            '在空格所在行中，用该行总人数减去已经知道的一项活动人数。'],
        },
      ],
    },
    {
      id: 'averages',
      title: ['Mean, median and mode', '平均数、中位数与众数'],
      notePage: 1,
      questions: [
        {
          id: 'ig0580-foundation-9-mode-from-frequencies',
          number: 4,
          skill: ['Find a mode from a frequency table', '由频数表求众数'],
          context: 'The table shows the numbers of stamps on envelopes checked by a worker.',
          figure: {
            type: 'statistics-frequency-table',
            headers: [['Stamps on an envelope', '每封信的邮票数'], ['Frequency', '频数']],
            rows: [['$1$', '$3$'], ['$2$', '$8$'], ['$3$', '$6$'], ['$4$', '$1$']],
          },
          prompt: 'Find the mode.',
          answer: { type: 'choice', options: ['$8$', '$2$', '$3$', '$4$'], correct: 1 },
          marks: 1,
          seconds: 35,
          solution: [
            tex`The highest frequency is $8$.
Its data value is $2$, so the mode is $2$ stamps.`,
            tex`最大频数为 $8$。
该行对应的数据值是 $2$，所以众数为 $2$ 枚邮票。`,
          ],
          retry: ['Locate the largest frequency and read its corresponding data value.',
            '找到最大的频数，再读出它对应的数据值。'],
          optionRetry: [
            ['This is the largest frequency. Report the stamp count from the same row.',
              '这是最大频数。答案要读同一行的邮票数。'],
            null,
            ['A mode is determined by frequency. Compare how often each value occurs.',
              '众数由频数决定。请比较各数据值出现的次数。'],
            ['The largest data value occurs only once. Check the frequency column.',
              '最大的数据值只出现一次。请核对频数列。'],
          ],
        },
        {
          id: 'ig0580-foundation-9-median-from-frequencies',
          number: 5,
          skill: ['Locate two middle values in a frequency table', '从频数表找出中间两个数据'],
          context: 'The table shows buses that stop at each of a number of stops in ten minutes.',
          figure: {
            type: 'statistics-frequency-table',
            headers: [['Number of buses', '公交车数量'], ['Number of stops', '站点个数']],
            rows: [['$4$', '$2$'], ['$5$', '$4$'], ['$6$', '$3$'], ['$7$', '$3$']],
          },
          prompt: 'Find the median number of buses.',
          answer: { type: 'choice', options: ['$5$', '$6$', '$4$', '$5.5$'], correct: 3 },
          marks: 1,
          seconds: 50,
          solution: [
            tex`There are $2+4+3+3=12$ stops, so use positions $6$ and $7$.
The sixth value is $5$ and the seventh is $6$.
$\text{Median}=\dfrac{5+6}{2}=5.5$.`,
            tex`共有 $2+4+3+3=12$ 个站点，取第 $6$ 项和第 $7$ 项。
第六项为 $5$，第七项为 $6$。
$\text{Median}=\dfrac{5+6}{2}=5.5$。`,
          ],
          retry: ['Add the frequencies for the total. Count through the ordered data to locate both middle positions.',
            '把各频数相加求总数，再按数据顺序找出中间两个位置。'],
          optionRetry: [
            ['This is the sixth value. The sample size is even, so include the seventh value too.',
              '这是第六个数据值。样本量是偶数，还要计入第七个数据值。'],
            ['This is the seventh value. The sample size is even, so include the sixth value too.',
              '这是第七个数据值。样本量是偶数，还要计入第六个数据值。'],
            ['The frequencies locate positions in the data. The median uses the bus counts at the middle positions.',
              '频数用来确定数据的位置。中位数要用中间位置对应的公交车数量。'],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-9-find-missing-data-value',
          number: 6,
          skill: ['Find a missing value using the mean', '用平均数求缺失数据'],
          context: tex`Six scores have a mean of $12$. Five of the scores are $7,8,10,14,15$.`,
          prompt: 'Find the sixth score.',
          answer: { type: 'exact', expected: '18' },
          marks: 2,
          seconds: 50,
          solution: [
            tex`The sum of the six scores is $6\times12=72$.
$x=72-(7+8+10+14+15)=72-54=18$.`,
            tex`六个分数的总和为 $6\times12=72$。
$x=72-(7+8+10+14+15)=72-54=18$。`,
          ],
          retry: ['Multiply the mean by the number of scores to recover their total. Subtract the five known scores.',
            '先用平均数乘以数据个数求总和，再减去五个已知分数。'],
        },
      ],
    },
    {
      id: 'spread-and-comparison',
      title: ['Range, quartiles and comparison', '极差、四分位数与数据比较'],
      notePage: 1,
      questions: [
        {
          id: 'ig0580-foundation-9-range-from-list',
          number: 7,
          skill: ['Find the range of an unordered list', '求一组未排序数据的极差'],
          context: tex`The times, in minutes, taken to complete a puzzle are $12,5,8,19,11,14$.`,
          prompt: 'Find the range of these times in minutes.',
          answer: { type: 'choice', options: ['$19$', '$7$', '$24$', '$14$'], correct: 3 },
          marks: 1,
          seconds: 35,
          solution: [
            tex`The shortest time is $5$ minutes and the longest is $19$ minutes.
$\text{Range}=19-5=14$ minutes.`,
            tex`最短用时为 $5$ 分钟，最长用时为 $19$ 分钟。
$\text{Range}=19-5=14$ 分钟。`,
          ],
          retry: ['Find the smallest and largest values anywhere in the list and calculate their difference.',
            '在整组数据中找出最小值和最大值，再求它们的差。'],
          optionRetry: [
            ['This is the maximum. Use the minimum to measure the full spread.',
              '这是最大值。用最小值一起衡量整体的分散程度。'],
            ['Check both endpoints of the full data set. The smallest value need not be the first value.',
              '请核对整组数据的两个端点。最小值不一定写在首位。'],
            ['These endpoints have been added. Calculate how far apart they are.',
              '这里把两个端点相加了。请计算它们相差多少。'],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-9-compare-iqrs-in-context',
          number: 8,
          skill: ['Compare the consistency of two groups using IQR', '用四分位距比较两组数据的稳定程度'],
          context: 'A cyclist records journey times for routes D and T.',
          figure: {
            type: 'statistics-frequency-table',
            headers: [['Route', '路线'], ['Median (min)', '中位数（分钟）'], ['IQR (min)', '四分位距（分钟）']],
            rows: [['D', '$21$', '$7$'], ['T', '$27$', '$4$']],
          },
          prompt: 'Which statement about the middle half of the journey times is supported by the data?',
          answer: { type: 'choice', options: [
            'Times on route T are more consistent.',
            'Times on route D are more consistent because its median is smaller.',
            'Times on both routes are equally consistent.',
            'The IQRs give no comparison unless the sample sizes are equal.',
          ], correct: 0 },
          marks: 1,
          seconds: 50,
          solution: [
            tex`The interquartile range measures the spread of the middle half.
Since $4<7$, the middle half of the journey times on route T is more tightly grouped.`,
            tex`四分位距衡量中间一半数据的分散程度。
因为 $4<7$，路线 T 中间一半的用时更集中。`,
          ],
          retry: ['Compare the values in the IQR column. A smaller IQR indicates a narrower middle half.',
            '比较四分位距一列。四分位距越小，中间一半数据所在范围越窄。'],
          optionRetry: [
            null,
            ['The median describes a typical time. For consistency of the middle half, compare the IQRs.',
              '中位数描述典型用时。比较中间一半的稳定程度，要用四分位距。'],
            ['The two IQRs differ. Look for the route with the narrower middle half.',
              '两条路线的四分位距不同。请找出中间一半数据更集中的路线。'],
            ['Each IQR measures the spread of its own middle half. They can be compared in the same units.',
              '每个四分位距都衡量本组中间一半的分散程度。只要单位相同，就可以比较。'],
          ],
        },
        {
          id: 'ig0580-foundation-9-iqr-from-ordered-values',
          number: 9,
          skill: ['Find the interquartile range of an ordered list', '求一组有序数据的四分位距'],
          context: tex`The ordered data are $3,6,7,8,10,12,13,17,20$. When finding the quartiles, exclude the overall median from both halves.`,
          prompt: 'Find the interquartile range.',
          answer: { type: 'exact', expected: '17/2' },
          marks: 2,
          seconds: 60,
          solution: [
            tex`The overall median is $10$. The halves are $(3,6,7,8)$ and $(12,13,17,20)$.
$Q_1=\dfrac{6+7}{2}=6.5$ and $Q_3=\dfrac{13+17}{2}=15$.
$\mathrm{IQR}=Q_3-Q_1=15-6.5=8.5$.`,
            tex`整组数据的中位数为 $10$。前后两半分别为 $(3,6,7,8)$ 和 $(12,13,17,20)$。
$Q_1=\dfrac{6+7}{2}=6.5$，$Q_3=\dfrac{13+17}{2}=15$。
$\mathrm{IQR}=Q_3-Q_1=15-6.5=8.5$。`,
          ],
          retry: ['Leave out the middle value. Find the median of each half before taking their difference.',
            '去掉正中间的数。分别求前后两半的中位数，再求差。'],
        },
      ],
    },
    {
      id: 'statistical-charts-and-diagrams',
      title: ['Bar charts, pie charts, pictograms and stem-and-leaf', '条形图、饼图、象形图与茎叶图'],
      notePage: 2,
      questions: [
        {
          id: 'ig0580-foundation-9-read-stem-and-leaf',
          number: 10,
          skill: ['Count values at or above a threshold in a stem-and-leaf diagram', '从茎叶图数出不小于给定值的数据'],
          context: 'The stem-and-leaf diagram shows eight journey times.',
          figure: {
            type: 'statistics-stem',
            rows: [{ stem: 2, right: [1, 4, 4, 8] }, { stem: 3, right: [0, 2, 7] }, { stem: 4, right: [1] }],
            key: [tex`$2\mid4$ represents $24$ minutes.`, tex`$2\mid4$ 表示 $24$ 分钟。`],
          },
          prompt: 'How many journeys took at least 32 minutes?',
          answer: { type: 'choice', options: ['$2$', '$4$', '$32$', '$3$'], correct: 3 },
          marks: 1,
          seconds: 45,
          solution: [
            tex`Using the key, the times at least $32$ are $32,37,41$ minutes.
There are $3$ such journeys.`,
            tex`按图例读数，至少 $32$ 分钟的用时是 $32,37,41$ 分钟。
符合条件的行程有 $3$ 次。`,
          ],
          retry: ['Read the stem and the leaf together. “At least” includes a time of exactly 32 minutes.',
            '把茎和叶合起来读。「至少」包括恰好 32 分钟。'],
          optionRetry: [
            ['This counts the times strictly greater than 32. Include a time equal to 32.',
              '这里只数了严格大于 32 的用时。还要计入等于 32 的用时。'],
            ['Not every value in stem 3 qualifies. Check the leaf next to each stem.',
              '茎为 3 的数据并非都符合条件。还要检查每片叶。'],
            ['This is the threshold in minutes. The answer counts journeys.',
              '这是题目给出的时间界限。答案要求的是行程次数。'],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-9-read-pictogram-key',
          number: 11,
          skill: ['Use the pictogram key for whole and partial symbols', '用象形图的图例解读整图形与半图形'],
          context: 'The pictogram shows lunch orders at a food stall.',
          figure: {
            type: 'statistics-pictogram',
            label: ['Lunch orders', '午餐订单'],
            keyValue: 4,
            categories: [['Salad', '沙拉'], ['Wrap', '卷饼'], ['Soup', '汤']],
            counts: [16, 10, 12],
          },
          prompt: 'How many wraps were ordered?',
          answer: { type: 'choice', options: ['$8$', '$10$', '$12$', '$2.5$'], correct: 1 },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Two whole symbols represent $2\times4=8$ wraps. Half a symbol represents $2$ more.
The number of wraps ordered is $8+2=10$.`,
            tex`两个完整图形代表 $2\times4=8$ 份卷饼，半个图形再代表 $2$ 份。
卷饼的订单数是 $8+2=10$。`,
          ],
          retry: ['Read the key for one whole symbol. Use half that number for a half symbol.',
            '先读出一个完整图形代表多少份。半个图形代表该数量的一半。'],
          optionRetry: [
            ['The two full symbols account for eight. Include the half symbol too.',
              '两个完整图形代表八份。还要计入半个图形。'],
            null,
            ['This treats the last half symbol as a whole one. Use half the key value for it.',
              '这里把最后半个图形当成了一个。它只代表图例数值的一半。'],
            ['This counts the symbols. Convert their number to orders using the key.',
              '这是图形的个数。请用图例换算成订单数量。'],
          ],
        },
        {
          id: 'ig0580-foundation-9-compare-paired-bars',
          number: 12,
          skill: ['Compare differences in a dual bar chart', '比较双条形图中成对数值的差'],
          context: 'The dual bar chart shows visits to a clinic in the morning and afternoon.',
          figure: {
            type: 'statistics-bar-chart',
            label: ['Clinic visits per session', '诊所分时段到访人数'],
            yLabel: ['Number of visits', '到访次数'],
            categories: [['Tue', '周二'], ['Wed', '周三'], ['Thu', '周四']],
            series: [{ label: ['Morning', '上午'], values: [8, 12, 10] }, { label: ['Afternoon', '下午'], values: [12, 6, 13] }],
            yTicks: [0, 2, 4, 6, 8, 10, 12, 14],
          },
          prompt: 'On which day was the difference between the morning and afternoon counts greatest?',
          answer: { type: 'choice', options: ['Tuesday', 'Thursday', 'Wednesday', 'The difference was the same on all three days.'], correct: 2 },
          marks: 1,
          seconds: 50,
          solution: [
            tex`Read the two bars for each day. The gaps are $12-8=4$ on Tuesday, $12-6=6$ on Wednesday and $13-10=3$ on Thursday.
The greatest gap is on Wednesday.`,
            tex`逐天读出两根柱。周二相差 $12-8=4$，周三相差 $12-6=6$，周四相差 $13-10=3$。
周三相差最大。`,
          ],
          retry: ['Compare the height gap within each pair. Either bar can be the taller one.',
            '比较每对柱子之间的高度差。上午或下午的柱子都可能更高。'],
          optionRetry: [
            ['Tuesday has more afternoon visits and a gap of four. Check the size of the gap on Wednesday as well.',
              '周二下午人更多，相差四次。还要检查周三的两根柱相差多少。'],
            ['Thursday has the highest afternoon count. Compare the difference within each pair of bars.',
              '周四的下午到访次数最高。题目要求比较成对柱子之间的差值。'],
            null,
            ['Check the vertical scale for each bar. Subtract the smaller height from the larger for each day.',
              '按纵轴刻度分别读取每根柱。对每一天，用较大的值减较小的值。'],
          ],
        },
        {
          id: 'ig0580-foundation-9-draw-pie-sector-angle',
          number: 13,
          skill: ['Calculate a sector angle for a pie chart', '求绘制饼图所需的扇形圆心角'],
          context: tex`Of $48$ students, $14$ travel to school by bicycle. A pie chart is drawn for the ways students travel.`,
          prompt: 'Find the angle of the sector for bicycle in degrees.',
          answer: { type: 'exact', expected: '105', unit: 'degree' },
          marks: 2,
          seconds: 50,
          solution: [
            tex`Cyclists form $\dfrac{14}{48}$ of the group.
$\text{Sector angle}=\dfrac{14}{48}\times360^\circ=105^\circ$.`,
            tex`骑车上学的人占全组的 $\dfrac{14}{48}$。
$\text{Sector angle}=\dfrac{14}{48}\times360^\circ=105^\circ$。`,
          ],
          retry: ['Use the bicycle fraction of the whole group and the angle of one full turn.',
            '先求骑车人数占总人数的分数，再乘一周的角度。'],
        },
      ],
    },
    {
      id: 'scatter-diagrams-and-inference',
      title: ['Scatter diagrams and inference', '散点图与数据推断'],
      notePage: 2,
      questions: [
        {
          id: 'ig0580-foundation-9-identify-correlation',
          number: 14,
          skill: ['Identify the direction of a scatter association', '识别散点图的相关方向'],
          context: 'The scatter diagram shows practice sessions completed and lap times for a group of runners.',
          figure: runningTimes,
          prompt: 'Which term best describes the correlation?',
          answer: { type: 'choice', options: ['Positive', 'Negative', 'Zero', 'Perfect negative'], correct: 1 },
          marks: 1,
          seconds: 45,
          solution: [
            'The cloud of points tends downwards from left to right. Lap times tend to be shorter at larger numbers of sessions. There is negative correlation.',
            '点云整体从左向右往下。练习次数越多时，单圈用时倾向于越短，所以呈负相关。',
          ],
          retry: ['Read the horizontal axis from left to right and watch how the vertical values tend to change.',
            '从左向右读横轴，观察纵轴数值整体如何变化。'],
          optionRetry: [
            ['Positive correlation would mean that the vertical values tend to increase. Check the direction of the trend.',
              '正相关时纵轴数值倾向于增加。请核对图中的整体方向。'],
            null,
            ['The points do not have to make an exact line. Look for a clear overall upward or downward trend.',
              '散点不必恰好排成直线。请看整体是否有明显的上升或下降趋势。'],
            ['A perfect negative relationship would place every point on the same straight line. This cloud has some scatter.',
              '完全负相关要求所有点在同一条直线上。图中各点仍有一定分散。'],
          ],
        },
        {
          id: 'ig0580-foundation-9-interpret-best-fit-limit',
          number: 15,
          skill: ['Select a justified use of a line of best fit', '判断最佳拟合直线的合理用法'],
          context: 'Each point shows visitors and cups sold for one market stall.',
          figure: marketVisits,
          prompt: 'Which use of the line of best fit is most reasonable?',
          answer: { type: 'choice', options: [
            'Use it to estimate cups sold at a stall with 38 visitors.',
            'Use it to estimate cups sold at a similar stall with 16 visitors.',
            'Use it to prove that adding visitors always increases cups sold.',
            'Use it to give the exact sales of any new stall.',
          ], correct: 1 },
          marks: 1,
          seconds: 45,
          solution: [
            tex`The recorded visitor counts run from $10$ to $25$. A count of $16$ is within this range.
Reading the line there gives an estimate for a similar stall.`,
            tex`图中的访客人数为 $10$ 至 $25$，$16$ 位于这个范围内。
可在该处读拟合线，估计条件相近的摊位销量。`,
          ],
          retry: ['Look for a visitor count inside the observed range and a statement that describes an estimate.',
            '找出落在观测范围内的访客人数，以及明确把结果称为估计的说法。'],
          optionRetry: [
            ['A stall with 38 visitors lies outside the range of the data. Extrapolating that far is less reliable.',
              '38 位访客超出数据范围。外推到那里可靠性较低。'],
            null,
            ['The graph shows an association. Other factors can affect sales, so check what the data can actually establish.',
              '图像显示两者有相关性。其他因素也可能影响销量，请区分相关与因果。'],
            ['The points are scattered around the line. Its readings are estimates for comparable stalls.',
              '散点分布在直线周围。根据直线得到的是类似摊位的估计值。'],
          ],
        },
        {
          id: 'ig0580-foundation-9-read-estimate-from-line',
          number: 16,
          skill: ['Read an interpolated estimate from a line of best fit', '从最佳拟合直线内插估计'],
          context: 'The scatter diagram gives data about cups sold at market stalls. A line of best fit is drawn.',
          figure: marketVisits,
          prompt: 'Estimate the number of cups sold at a similar stall with 18 visitors.',
          answer: { type: 'exact', expected: '12' },
          marks: 1,
          seconds: 45,
          solution: [
            tex`Start at $18$ on the horizontal axis and go vertically to the line of best fit.
Read across from the line to about $12$ cups on the vertical axis.`,
            tex`从横轴 $18$ 处向上读到最佳拟合直线。
从交点水平读到纵轴，估计为 $12$ 杯。`,
          ],
          retry: ['Follow the line of best fit at 18 visitors. A nearby plotted cross shows an individual stall.',
            '在 18 位访客处沿竖直方向读最佳拟合直线。附近的散点只表示某一个摊位。'],
        },
      ],
    },
    {
      id: 'grouped-data-and-histograms',
      title: ['Grouped data and histograms', '分组数据与直方图'],
      notePage: 3,
      questions: [
        {
          id: 'ig0580-foundation-9-select-modal-class',
          number: 17,
          skill: ['Identify a modal class in a grouped frequency table', '从分组频数表识别众数组'],
          context: tex`The table groups cooking times $t$, measured in minutes.`,
          figure: {
            type: 'statistics-frequency-table',
            headers: [['Time (min)', '用时（分钟）'], ['Frequency', '频数']],
            rows: [[tex`$0<t\le10$`, '5'], [tex`$10<t\le20$`, '13'],
              [tex`$20<t\le30$`, '9'], [tex`$30<t\le40$`, '3']],
          },
          prompt: 'Which is the modal class?',
          answer: { type: 'choice', options: [
            tex`$0<t\le10$`, tex`$10<t\le20$`, tex`$20<t\le30$`, tex`$30<t\le40$`,
          ], correct: 1 },
          marks: 1,
          seconds: 35,
          solution: [
            tex`The greatest frequency is $13$.
It corresponds to the modal class $10<t\le20$.`,
            tex`最大频数为 $13$。
对应的众数组为 $10<t\le20$。`,
          ],
          retry: ['Find the largest count and read the interval in the same row.',
            '先找到最大频数，再读出同一行的区间。'],
          optionRetry: [
            ['This is the lowest interval. The modal class is determined by its count.',
              '这是取值最低的一组。众数组由各组的人数决定。'],
            null,
            ['This class has the second-highest frequency. Compare its count with the count in the row above.',
              '这组的频数排第二。请与上面一行的频数比较。'],
            ['A larger upper endpoint does not make the class more frequent. Look at the frequency column.',
              '组的上界大，频数不一定大。请看频数列。'],
          ],
        },
        {
          id: 'ig0580-foundation-9-density-from-width',
          number: 18,
          skill: ['Find the height of an unequal-width histogram bar', '求不等组距直方图的柱高'],
          context: tex`In a histogram of waiting times, the class $30<t\le45$ minutes has frequency $9$.`,
          prompt: 'Find its frequency density.',
          answer: { type: 'choice', options: ['$9$', tex`$\dfrac{5}{3}$`, '$0.6$', '$135$'], correct: 2 },
          marks: 1,
          seconds: 45,
          solution: [
            tex`The class width is $45-30=15$ minutes.
$\text{Frequency density}=\dfrac{9}{15}=0.6$ per minute.`,
            tex`组距为 $45-30=15$ 分钟。
$\text{Frequency density}=\dfrac{9}{15}=0.6$（每分钟）。`,
          ],
          retry: ['Find the width using the two boundaries. Divide the class frequency by that width.',
            '用两端组界求组距，再用该组频数除以组距。'],
          optionRetry: [
            ['This is the observed count, which equals bar area on a frequency density scale. Divide it by the width for the height.',
              '这是观测次数，在频数密度直方图中等于柱面积。要得柱高，还要除以组距。'],
            ['This divides class width by frequency. The bar height comes from dividing frequency by class width.',
              '这里用组距除以频数。柱高应由频数除以组距得到。'],
            null,
            ['This multiplies the frequency by the width. The product of height and width must equal the frequency.',
              '这里把频数乘了组距。柱高与组距的乘积应等于频数。'],
          ],
        },
        {
          id: 'ig0580-foundation-9-estimate-grouped-mean',
          number: 19,
          skill: ['Estimate the mean of grouped data using class midpoints', '用组中值估计分组数据的平均数'],
          context: tex`The table gives the times $t$, in minutes, spent repairing lamps.`,
          figure: {
            type: 'statistics-frequency-table',
            headers: [['Repair time (min)', '维修用时（分钟）'], ['Frequency', '频数']],
            rows: [[tex`$0<t\le6$`, '4'], [tex`$6<t\le12$`, '10'], [tex`$12<t\le24$`, '6']],
          },
          prompt: 'Find an estimate of the mean repair time in minutes.',
          answer: { type: 'exact', expected: '21/2' },
          marks: 2,
          seconds: 65,
          solution: [
            tex`The class midpoints are $3$, $9$ and $18$ minutes.
\[\text{Estimated mean}
=\dfrac{4\times3+10\times9+6\times18}{4+10+6}
=\dfrac{210}{20}=10.5\text{ min}.\]
The calculation uses a midpoint to represent each value in its group.`,
            tex`三个组中值分别为 $3$、$9$、$18$ 分钟。
\[\text{Estimated mean}
=\dfrac{4\times3+10\times9+6\times18}{4+10+6}
=\dfrac{210}{20}=10.5\text{ min}.\]
计算中用组中值代表该组的每个数据。`,
          ],
          retry: ['Average the boundaries of each class to get its midpoint. Weight every midpoint by its frequency.',
            '用每组两个组界的平均数作为组中值，再以频数为权重计算。'],
        },
        {
          id: 'ig0580-foundation-9-frequency-from-bar-area',
          number: 20,
          skill: ['Recover a class frequency from a histogram bar', '从直方图的柱面积求频数'],
          context: tex`The histogram shows drying times $t$, in minutes, for a batch of tiles.`,
          figure: {
            type: 'statistics-histogram',
            label: ['Drying time (min)', '干燥用时（分钟）'],
            densityUnit: ['per min', '每分钟'],
            xTicks: [0, 5, 10, 15, 20, 25, 30],
            yTicks: [0, 0.5, 1, 1.5, 2, 2.5, 3],
            bars: [{ from: 0, to: 5, density: 2 }, { from: 5, to: 15, density: 1.5 },
              { from: 15, to: 20, density: 3 }, { from: 20, to: 30, density: 0.5 }],
          },
          prompt: tex`Find the frequency for the class $5<t\le15$.`,
          answer: { type: 'exact', expected: '15' },
          marks: 2,
          seconds: 50,
          solution: [
            tex`The bar from $5$ to $15$ has width $15-5=10$ and height $1.5$.
The frequency is its area, $10\times1.5=15$ tiles.`,
            tex`从 $5$ 到 $15$ 的直方柱宽为 $15-5=10$，高为 $1.5$。
频数等于柱面积，即 $10\times1.5=15$ 块。`,
          ],
          retry: ['Read the height of the bar that starts at 5. Multiply the height by the class width.',
            '读出从 5 开始的那根柱的高度，再乘以该组组距。'],
        },
      ],
    },
    {
      id: 'cumulative-frequency-and-percentiles',
      title: ['Cumulative frequency and percentiles', '累计频数与百分位数'],
      notePage: 4,
      questions: [
        {
          id: 'ig0580-foundation-9-complete-cumulative-table',
          number: 21,
          skill: ['Complete a cumulative frequency from the previous running total', '用前一组的累计数补全累计频数'],
          context: tex`The table groups museum waiting times $t$, in minutes.`,
          figure: {
            type: 'statistics-frequency-table',
            headers: [['Waiting time (min)', '等待时间（分钟）'], ['Frequency', '频数'],
              ['Cumulative frequency', '累计频数']],
            rows: [[tex`$0<t\le10$`, '8', '8'], [tex`$10<t\le20$`, '11', '?'], [tex`$20<t\le30$`, '5', '24']],
          },
          prompt: 'Find the missing cumulative frequency.',
          answer: { type: 'choice', options: ['$11$', '$24$', '$10$', '$19$'], correct: 3 },
          marks: 1,
          seconds: 40,
          solution: [
            tex`There are $8$ observations up to $10$ minutes. The next class adds $11$.
The cumulative frequency at $20$ minutes is $8+11=19$.`,
            tex`截至 $10$ 分钟有 $8$ 条观测数据。后一组新增 $11$ 条。
在 $20$ 分钟处的累计频数为 $8+11=19$。`,
          ],
          retry: ['Add the frequency of the current class to the cumulative frequency of the preceding class.',
            '用前一组的累计频数加上本组频数。'],
          optionRetry: [
            ['This counts only the current class. The cumulative frequency also includes earlier classes.',
              '这里只数了当前一组。累计频数还包含此前各组。'],
            ['This is the running total through the final class. Stop at the class with the missing value.',
              '这是截至最后一组的累计数。只累加到有空格的那一组。'],
            ['This is the class width in minutes. The missing entry counts observations.',
              '这是以分钟计的组距。空格需要填观测数据的个数。'],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-9-plot-cumulative-frequency',
          number: 22,
          skill: ['Plot a running total at the upper class boundary', '在上组界标出累计频数'],
          context: tex`The graph shows cumulative frequencies for parcel delivery times $t$ in hours. In the class $10<t\le15$ there are $10$ parcels.`,
          figure: {
            type: 'statistics-cumulative-frequency',
            label: ['Delivery time (h)', '送达时间（小时）'],
            xTicks: [0, 5, 10, 15, 20],
            yTicks: [0, 5, 10, 15, 20, 25, 30, 35, 40],
            points: [[0, 0], [5, 5], [10, 15], [20, 40]],
            editablePoint: true,
            smooth: true,
          },
          solutionFigure: {
            type: 'statistics-cumulative-frequency',
            label: ['Delivery time (h)', '送达时间（小时）'],
            xTicks: [0, 5, 10, 15, 20],
            yTicks: [0, 5, 10, 15, 20, 25, 30, 35, 40],
            points: [[0, 0], [5, 5], [10, 15], [15, 25], [20, 40]],
            smooth: true,
          },
          prompt: 'Plot the missing cumulative frequency point.',
          answer: { type: 'point', expected: [15, 25] },
          marks: 2,
          seconds: 55,
          solution: [
            tex`At $t=10$, the graph shows a cumulative frequency of $15$.
The class adds $10$ parcels, so the new total is $15+10=25$.
Plot $(15,25)$ at the upper class boundary.`,
            tex`图上 $t=10$ 时的累计频数为 $15$。
这一组增加 $10$ 件包裹，新的累计频数为 $15+10=25$。
在上组界处标出 $(15,25)$。`,
          ],
          retry: ['Read the running total at the lower boundary. Add the new class frequency and plot at the upper boundary.',
            '先读下组界处的累计频数，再加本组频数，最后标在上组界。'],
          componentRetry: [
            ['The running total is right. Put it at the upper boundary of the given class.',
              '累计频数正确。请把它放在题给组的上组界处。'],
            ['The boundary is right. Add the class frequency to the running total already shown at the lower boundary.',
              '组界正确。请把本组频数加到下组界已显示的累计频数上。'],
          ],
        },
        {
          id: 'ig0580-foundation-9-percentile-from-curve',
          number: 23,
          skill: ['Read a percentile of cumulative frequency', '从累计频数图读出百分位数'],
          context: 'The cumulative frequency curve shows journey times for a group of commuters.',
          figure: journeyCumulative,
          prompt: 'Estimate the 80th percentile of journey time in minutes.',
          answer: { type: 'choice', options: ['$24$', '$25$', '$30$', '$40$'], correct: 2 },
          marks: 1,
          seconds: 50,
          solution: [
            tex`The curve ends at $50$ commuters. The 80th percentile is read at cumulative frequency $0.80\times50=40$.
From $40$ on the vertical axis, read across to the curve and down to $30$ minutes.`,
            tex`曲线的累计频数最终达到 $50$ 人。第 80 百分位数在累计频数 $0.80\times50=40$ 处读取。
从纵轴 $40$ 处水平读到曲线，再向下读到 $30$ 分钟。`,
          ],
          retry: ['Take 80% of the final cumulative frequency. Start on the vertical axis at that level.',
            '先求最终累计频数的 80%。从纵轴上的这个高度开始读图。'],
          optionRetry: [
            ['Journey durations are read from the horizontal axis after finding the percentile level on the vertical axis.',
              '先在纵轴上确定百分位对应的累计频数，再到横轴读时间。'],
            ['At 25 minutes, only 30 journeys have accumulated. Compare that with 80% of the total.',
              '在 25 分钟处只累计了 30 次行程。请与总次数的 80% 比较。'],
            null,
            ['This is the cumulative frequency level to use. Read the journey time on the horizontal axis.',
              '这是要使用的累计频数高度。行程时间要从横轴读取。'],
          ],
        },
        {
          id: 'ig0580-foundation-9-count-between-cumulative-levels',
          number: 24,
          skill: ['Subtract cumulative frequencies to count an interval', '用累计频数之差求区间内的数据个数'],
          context: 'The cumulative frequency curve shows journey times for a group of commuters.',
          figure: journeyCumulative,
          prompt: 'Estimate the number of commuters whose journeys took more than 10 minutes but no more than 25 minutes.',
          answer: { type: 'exact', expected: '20' },
          marks: 2,
          seconds: 55,
          solution: [
            tex`At $25$ minutes the cumulative frequency is $30$. At $10$ minutes it is $10$.
The difference $30-10=20$ counts journeys longer than $10$ minutes and at most $25$ minutes.`,
            tex`$25$ 分钟处的累计频数为 $30$，$10$ 分钟处的累计频数为 $10$。
相减得 $30-10=20$ 人，恰好对应超过 $10$ 分钟且不超过 $25$ 分钟的行程。`,
          ],
          retry: ['Read the cumulative frequency at both time boundaries. Subtract the earlier count from the later count.',
            '读取两个时间界限处的累计频数，用后一个累计数减去前一个。'],
        },
      ],
    },
  ],
}
