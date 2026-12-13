import type { FoundationChapter, StatisticsFigure } from './types.ts'

const tex = String.raw
type ProbabilityTable = Extract<StatisticsFigure, { type: 'statistics-frequency-table' }>
type ProbabilityMass = Extract<StatisticsFigure, { type: 'statistics-probability-mass' }>

function distributionTable(rows: ProbabilityTable['rows']): ProbabilityTable {
  return {
    type: 'statistics-frequency-table',
    label: ['Probability distribution table', '概率分布表'],
    headers: [['$x$', '$x$'], ['$P(X=x)$', '$P(X=x)$']],
    rows,
  }
}

const sensorDistribution: ProbabilityMass = {
  type: 'statistics-probability-mass',
  label: ['Number of failed sensors, X', '故障传感器数量 X'],
  masses: [[0, 0.1], [1, 0.5], [2, 0.3], [3, 0.1]],
  yTicks: [0, 0.1, 0.2, 0.3, 0.4, 0.5].map(value => ({ value })),
}

export const s1Chapter6: FoundationChapter = {
  number: 6,
  title: ['Probability distributions', '概率分布'],
  sections: [
    {
      id: 'discrete-variables-and-mass',
      title: ['Discrete random variables and probability distributions', '离散随机变量与概率分布'],
      questions: [
        {
          id: 's1-foundation-6-validate-discrete-probabilities',
          number: 1,
          skill: ['Check that a probability distribution is valid', '检验概率分布是否合法'],
          context: tex`The only possible values of $X$ are $0$, $1$ and $2$.`,
          prompt: tex`Which list could give $P(X=0)$, $P(X=1)$ and $P(X=2)$, in that order?`,
          answer: {
            type: 'choice', correct: 2,
            options: [
              tex`$0.50,\ 0.20,\ 0.20$`,
              tex`$0.60,\ 0.50,\ -0.10$`,
              tex`$0.15,\ 0.30,\ 0.55$`,
              tex`$0.40,\ 0.40,\ 0.40$`,
            ],
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Each probability must be between $0$ and $1$, inclusive. The probabilities must add to $1$.
The third list meets both checks: $0.15+0.30+0.55=1$.`,
            tex`每个概率都必须在 $0$ 到 $1$ 之间（含端点），且全部概率之和必须等于 $1$。
第三组数符合两项要求：$0.15+0.30+0.55=1$。`,
          ],
          retry: [
            'First check each entry. Then add the entries for all possible values of the variable.',
            '先检查每个数能否作为概率，再将变量所有可能取值对应的概率相加。',
          ],
          optionRetry: [
            [
              tex`These probabilities add to $0.90$. The list already accounts for every possible value of $X$.`,
              tex`这三个数的和是 $0.90$。题目已列出 $X$ 的所有可能取值。`,
            ],
            [
              tex`These numbers add to $1$. Check whether $-0.10$ can be a probability.`,
              tex`这三个数的和是 $1$，但请检查 $-0.10$ 能否作为概率。`,
            ],
            null,
            [
              tex`Each entry is possible on its own, but their total is $1.20$.`,
              tex`每个数单看都可以作为概率，但三个数的和等于 $1.20$。`,
            ],
          ],
        },
        {
          id: 's1-foundation-6-read-tail-from-mass-plot',
          number: 2,
          skill: ['Read a tail probability from a probability-mass graph', '从离散概率图读尾概率'],
          context: tex`The graph shows the distribution of the number $X$ of sensors that fail during a test.`,
          prompt: tex`Find $P(X\ge 2)$.`,
          figure: sensorDistribution,
          solutionFigure: { ...sensorDistribution, highlightValues: [2, 3] },
          answer: { type: 'choice', options: ['$0.10$', '$0.30$', '$0.40$', '$0.60$'], correct: 2 },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The event $X\ge 2$ includes the two bars at $X=2$ and $X=3$.
Their heights are $0.30$ and $0.10$, so $P(X\ge 2)=0.40$.`,
            tex`事件 $X\ge 2$ 包含 $X=2$ 和 $X=3$ 对应的两条柱。
柱高分别为 $0.30$ 和 $0.10$，所以 $P(X\ge 2)=0.40$。`,
          ],
          retry: [
            tex`List the integers on the graph that satisfy $X\ge 2$. Add the corresponding bar heights.`,
            tex`找出图上满足 $X\ge 2$ 的所有整数，再把对应的柱高相加。`,
          ],
          optionRetry: [
            [
              tex`This includes only $X=3$. The inequality includes its boundary, so keep the bar at $X=2$ too.`,
              tex`这里只计入了 $X=3$。不等式包含边界，还要保留 $X=2$ 对应的柱。`,
            ],
            [
              tex`This is the height at $X=2$. The value $X=3$ also satisfies the inequality.`,
              tex`这是 $X=2$ 对应的柱高。$X=3$ 也满足不等式。`,
            ],
            null,
            [
              tex`This is the combined height of the bars with $X<2$. Use the bars on the other side of that boundary.`,
              tex`这是 $X<2$ 的柱高之和。应计算边界另一侧符合条件的柱高之和。`,
            ],
          ],
        },
        {
          id: 's1-foundation-6-reject-infeasible-normalisation-root',
          number: 3,
          skill: ['Use probability constraints to reject an algebraic root', '用概率条件舍去不合法的代数根'],
          context: tex`The table gives the full probability distribution of $X$.`,
          figure: distributionTable([['$1$', '$a^2$'], ['$2$', '$2a$'], ['$3$', tex`$\dfrac{2}{9}$`]]),
          prompt: tex`Find the value of $a$.`,
          answer: { type: 'exact', expected: '1/3' },
          marks: 3,
          seconds: 85,
          solution: [
            tex`The probabilities add to $1$, so $a^2+2a+\dfrac{2}{9}=1$.
Rearranging gives $9a^2+18a-7=(3a-1)(3a+7)=0$.
The candidates are $\dfrac{1}{3}$ and $-\dfrac{7}{3}$. The negative candidate makes $2a$ negative.
For $a=\dfrac{1}{3}$, the probabilities are $\dfrac{1}{9}$, $\dfrac{2}{3}$ and $\dfrac{2}{9}$, so this value is valid.`,
            tex`概率之和为 $1$，所以 $a^2+2a+\dfrac{2}{9}=1$。
整理得 $9a^2+18a-7=(3a-1)(3a+7)=0$。
候选值为 $\dfrac{1}{3}$ 和 $-\dfrac{7}{3}$。负根会使概率 $2a$ 为负，故舍去。
取 $a=\dfrac{1}{3}$ 时，各项概率为 $\dfrac{1}{9}$、$\dfrac{2}{3}$ 和 $\dfrac{2}{9}$，符合要求。`,
          ],
          retry: [
            'Use the probability sum to write an equation for the parameter. Substitute each candidate back into the probability column.',
            '先用概率和列出关于参数的方程，再把每个候选值代回概率列逐项检查。',
          ],
        },
      ],
    },
    {
      id: 'distributions-without-replacement',
      title: ['Distributions from sampling without replacement', '不放回抽样与分布建模'],
      questions: [
        {
          id: 's1-foundation-6-support-with-limited-complement',
          number: 4,
          skill: ['Find all feasible counts in a sample', '列出样本中可行的计数'],
          context: tex`Four different adapters are picked from a box containing five rechargeable adapters and two mains adapters. Let $X$ be the number of rechargeable adapters picked.`,
          prompt: tex`Which list gives all possible values of $X$?`,
          answer: {
            type: 'choice', correct: 2,
            options: [tex`$0,\ 1,\ 2,\ 3,\ 4$`, tex`$0,\ 1,\ 2$`, tex`$2,\ 3,\ 4$`, tex`$2,\ 3,\ 4,\ 5$`],
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`At most two chosen adapters can be mains adapters. Therefore at least $4-2=2$ must be rechargeable.
The sample can contain $2$, $3$ or $4$ rechargeable adapters.`,
            tex`样本中最多只有两个插电适配器，所以至少有 $4-2=2$ 个可充电适配器。
样本可以包含 $2$、$3$ 或 $4$ 个可充电适配器。`,
          ],
          retry: [
            'Find the most mains adapters that can be picked. Use the fixed sample size to get the least possible number of rechargeable adapters.',
            '先找出最多能选几个插电适配器，再根据固定样本量求最少可充电适配器数。',
          ],
          optionRetry: [
            ['This includes counts that would require more than two mains adapters. Check the minimum feasible count.',
              '其中有些取值需要选出超过两个插电适配器。请核对可充电适配器数的下限。'],
            ['Two is the most mains adapters you can choose. The variable counts rechargeable adapters.',
              '两个是插电适配器可选数量的上限。随机变量统计的是可充电适配器。'],
            null,
            ['The minimum is right. The sample has only four places, even though the box contains five rechargeable adapters.',
              '最小值正确。虽然箱中有五个可充电适配器，但样本只有四个位置。'],
          ],
        },
        {
          id: 's1-foundation-6-choose-counts-for-a-specific-mass',
          number: 5,
          skill: ['Select the counts for a mass probability', '为指定取值选出正确的组合计数'],
          context: tex`A technician selects four clips at random from six copper clips and four steel clips. All ten clips are distinct. Let $X$ count the copper clips selected.`,
          prompt: tex`Which expression gives $P(X=2)$?`,
          answer: {
            type: 'choice', correct: 1,
            options: [
              tex`$\dfrac{\binom{4}{2}}{\binom{10}{4}}$`,
              tex`$\dfrac{\binom{6}{2}\binom{4}{2}}{\binom{10}{4}}$`,
              tex`$\dfrac{\binom{6}{2}}{\binom{10}{2}}$`,
              tex`$\dfrac{\binom{6}{4}}{\binom{10}{4}}$`,
            ],
          },
          marks: 1,
          seconds: 50,
          solution: [
            tex`A sample counted by $X=2$ contains two copper clips and two steel clips.
Choose the two clips from each group. There are $\binom{10}{4}$ possible samples.
Thus $P(X=2)=\dfrac{\binom{6}{2}\binom{4}{2}}{\binom{10}{4}}=\dfrac{3}{7}$.`,
            tex`$X=2$ 时，样本包含两个铜夹和两个钢夹。
分别在两组中各选两个夹子。所有四个夹子的样本有 $\binom{10}{4}$ 种。
所以 $P(X=2)=\dfrac{\binom{6}{2}\binom{4}{2}}{\binom{10}{4}}=\dfrac{3}{7}$。`,
          ],
          retry: [
            'After choosing the copper clips, complete the sample with steel clips. Count all possible samples of the original size in the denominator.',
            '选完铜夹后用钢夹补足样本。分母要数原定样本量下的所有样本。',
          ],
          optionRetry: [
            ['This counts the steel pair. Include the possible copper pairs that can be chosen with it.',
              '这里只数了钢夹的选法。还要计入可以与之搭配的铜夹选法。'],
            null,
            ['This denominator counts samples of two. The event is checked after four clips are selected.',
              '这个分母统计的是抽两个夹子的样本。事件是在抽好四个夹子后才判断的。'],
            ['This numerator counts four copper clips. Fill the remaining places with steel once the specified copper count is reached.',
              '这个分子统计选四个铜夹的选法。铜夹达到指定数量后，应以钢夹补齐。'],
          ],
          followUpId: 's1-foundation-6-calculate-one-mass-without-replacement',
        },
        {
          id: 's1-foundation-6-calculate-one-mass-without-replacement',
          number: 6,
          skill: ['Calculate one mass from sampling without replacement', '用组合计数求不放回抽样的一个概率'],
          context: tex`A class selects three different cameras at random from four refurbished cameras and three new cameras. Let $X$ be the number of refurbished cameras selected.`,
          prompt: tex`Find $P(X=1)$.`,
          answer: { type: 'exact', expected: '12/35' },
          marks: 2,
          seconds: 60,
          solution: [
            tex`Choose one of the four refurbished cameras and two of the three new cameras. There are $\binom{4}{1}\binom{3}{2}=12$ such samples.
All unordered samples of three from the seven cameras are equally likely, with $\binom{7}{3}=35$ possibilities.
Therefore $P(X=1)=\dfrac{12}{35}$.`,
            tex`从四台翻新相机中选一台，再从三台新相机中选两台，共有 $\binom{4}{1}\binom{3}{2}=12$ 种选法。
从七台相机中无序选三台的每种选法等可能，共有 $\binom{7}{3}=35$ 种。
因此 $P(X=1)=\dfrac{12}{35}$。`,
          ],
          retry: [
            'Divide the number of samples containing one refurbished camera and two new cameras by the number of samples of three.',
            '用含一台翻新相机和两台新相机的选法数，除以选三台相机的总选法数。',
          ],
        },
      ],
    },
    {
      id: 'expectation-of-a-discrete-variable',
      title: ['Expectation of a discrete random variable', '离散随机变量的期望'],
      questions: [
        {
          id: 's1-foundation-6-expectation-is-weighted',
          number: 7,
          skill: ['Use the probabilities as weights in an expectation', '用概率作为权重求期望'],
          context: tex`The table gives the distribution of $X$.`,
          figure: distributionTable([['$-2$', '$0.10$'], ['$1$', '$0.50$'], ['$5$', '$0.40$']]),
          prompt: tex`Find $E(X)$.`,
          answer: {
            type: 'choice', correct: 3,
            options: [tex`$\dfrac{4}{3}$`, '$2.7$', '$1$', '$2.3$'],
          },
          marks: 2,
          seconds: 45,
          solution: [
            tex`Multiply each outcome value by its own probability.
Then add the products: $E(X)=(-2)(0.10)+1(0.50)+5(0.40)=2.3$.`,
            tex`每个取值乘以它对应的概率。
再求和：$E(X)=(-2)(0.10)+1(0.50)+5(0.40)=2.3$。`,
          ],
          retry: [
            'Multiply each signed value by its probability before adding the contributions.',
            '用每个带正负号的取值乘以对应概率，再把各项相加。',
          ],
          optionRetry: [
            ['This is the ordinary mean of the three values. The rows have different probabilities, so weight the values.',
              '这是三个取值的普通平均数。各行概率不同，应按概率加权。'],
            [
              tex`This uses a positive contribution from $X=-2$. Keep the negative sign in that product.`,
              tex`这个结果把 $X=-2$ 的贡献算成了正数。计算该项时应保留负号。`,
            ],
            ['This is the most likely single value. An expectation uses all the values and their probabilities.',
              '这是最可能出现的单一取值。求期望时要计入所有取值及其概率。'],
            null,
          ],
        },
        {
          id: 's1-foundation-6-interpret-expectation-outside-support',
          number: 8,
          skill: ['Interpret a non-integer expected count', '解释非整数的计数期望'],
          context: tex`A machine sorts three items in each of a series of independent cycles under the same conditions. The number $X$ of items it rejects in a cycle has $E(X)=1.8$.`,
          prompt: 'Which statement correctly interprets this expectation?',
          answer: {
            type: 'choice', correct: 2,
            options: [
              'A cycle can have 1.8 rejected items.',
              'Rejecting exactly two items is the most likely outcome.',
              'Over many repeated cycles, the mean number rejected per cycle is expected to be close to 1.8.',
              'Every five cycles have a total of exactly nine rejected items.',
            ],
          },
          marks: 1,
          seconds: 35,
          solution: [
            tex`Each individual cycle has a whole-number count.
The expectation is a long-run average per cycle and can be $1.8$.`,
            tex`每个周期的拒收件数都是整数。
期望指长期重复试验中每个周期的平均拒收件数，可以等于 $1.8$。`,
          ],
          retry: [
            'Distinguish the count in one cycle from the mean count over many cycles.',
            '区分单个周期的拒收件数和大量周期的平均拒收件数。',
          ],
          optionRetry: [
            ['A single cycle produces an integer count. The decimal describes an average over repeated cycles.',
              '单个周期的计数是整数。小数描述的是多次重复后取平均的结果。'],
            ['Rounding the expectation does not identify the most likely count. That would require comparing the individual probabilities.',
              '把期望四舍五入不能确定最可能的计数。求最可能的计数要比较各取值的概率。'],
            null,
            ['Nine is the expected total over five cycles. The actual total can vary between different groups of five.',
              '九件是五个周期的期望总数。不同组的五个周期可以有不同的实际总数。'],
          ],
        },
        {
          id: 's1-foundation-6-calculate-expected-net-change',
          number: 9,
          skill: ['Calculate the expected signed change', '计算带正负号的期望变化'],
          context: tex`The random variable $X$ is the net change in a player's credits in one round. The distribution is shown in the table.`,
          figure: distributionTable([
            ['$-3$', tex`$\dfrac{3}{8}$`], ['$2$', tex`$\dfrac{1}{2}$`], ['$7$', tex`$\dfrac{1}{8}$`],
          ]),
          prompt: 'Find the expected net change in credits in one round.',
          answer: { type: 'exact', expected: '3/4' },
          marks: 2,
          seconds: 55,
          solution: [
            tex`Use the given signed net changes as the outcome values.
$E(X)=(-3)\left(\dfrac{3}{8}\right)+2\left(\dfrac{1}{2}\right)+7\left(\dfrac{1}{8}\right)$.
The result is $-\dfrac{9}{8}+1+\dfrac{7}{8}=\dfrac{3}{4}$ credits.`,
            tex`直接使用表中带正负号的净变化量作为取值。
$E(X)=(-3)\left(\dfrac{3}{8}\right)+2\left(\dfrac{1}{2}\right)+7\left(\dfrac{1}{8}\right)$。
结果为 $-\dfrac{9}{8}+1+\dfrac{7}{8}=\dfrac{3}{4}$ 积分。`,
          ],
          retry: [
            'Write one product for each row of the table. The loss contributes a negative term.',
            '把表中每一行写成一项乘积。损失对应的是负项。',
          ],
        },
      ],
    },
    {
      id: 'variance-of-a-discrete-variable',
      title: ['Variance and standard deviation', '方差与标准差'],
      questions: [
        {
          id: 's1-foundation-6-weight-squared-values',
          number: 10,
          skill: ['Calculate the second moment of a discrete variable', '计算离散随机变量的二阶矩'],
          context: tex`The table gives the distribution of $X$.`,
          figure: distributionTable([['$-2$', tex`$\dfrac{1}{4}$`], ['$0$', tex`$\dfrac{1}{2}$`], ['$3$', tex`$\dfrac{1}{4}$`]]),
          prompt: tex`Find $E(X^2)$.`,
          answer: {
            type: 'choice', correct: 1,
            options: [tex`$\dfrac{1}{16}$`, tex`$\dfrac{13}{4}$`, tex`$\dfrac{51}{16}$`, tex`$\dfrac{13}{16}$`],
          },
          marks: 2,
          seconds: 50,
          solution: [
            tex`Square each value of $X$, leaving its probability unchanged.
$E(X^2)=(-2)^2\left(\dfrac{1}{4}\right)+0^2\left(\dfrac{1}{2}\right)+3^2\left(\dfrac{1}{4}\right)$.
The result is $\dfrac{13}{4}$.`,
            tex`将每个 $X$ 的取值平方，概率保持原值。
$E(X^2)=(-2)^2\left(\dfrac{1}{4}\right)+0^2\left(\dfrac{1}{2}\right)+3^2\left(\dfrac{1}{4}\right)$。
结果为 $\dfrac{13}{4}$。`,
          ],
          retry: [
            'Square the values first. Then take their probability-weighted mean.',
            '先将各个取值平方，再按原概率求加权平均。',
          ],
          optionRetry: [
            [
              tex`This is $\bigl(E(X)\bigr)^2$. To calculate $E(X^2)$, square the outcome values before averaging.`,
              tex`这是 $\bigl(E(X)\bigr)^2$。求 $E(X^2)$ 时，应先平方取值再求平均。`,
            ],
            null,
            [
              tex`This is the variance. The requested second moment is the result before subtracting $\bigl(E(X)\bigr)^2$.`,
              tex`这是方差。题目所求二阶矩是减去 $\bigl(E(X)\bigr)^2$ 之前的结果。`,
            ],
            ['This squares the probabilities as well as the values. The probability weights stay the same.',
              '这里把概率也平方了。概率权重应保持原值。'],
          ],
        },
        {
          id: 's1-foundation-6-subtract-square-of-mean',
          number: 11,
          skill: ['Calculate variance from two moments', '由一阶矩和二阶矩求方差'],
          context: tex`For a discrete random variable $X$, $E(X)=2.4$ and $E(X^2)=7.2$.`,
          prompt: tex`Find $\operatorname{Var}(X)$.`,
          answer: { type: 'choice', options: ['$7.2$', '$1.44$', '$4.8$', '$1.2$'], correct: 1 },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Use $\operatorname{Var}(X)=E(X^2)-\bigl(E(X)\bigr)^2$.
Substitute the given moments: $\operatorname{Var}(X)=7.2-(2.4)^2=1.44$.`,
            tex`用公式 $\operatorname{Var}(X)=E(X^2)-\bigl(E(X)\bigr)^2$。
代入给出的一阶矩和二阶矩，得 $\operatorname{Var}(X)=7.2-(2.4)^2=1.44$。`,
          ],
          retry: [
            'Identify the second moment and the square of the mean. Use their difference.',
            '分别确定二阶矩和期望的平方，再求两者的差。',
          ],
          optionRetry: [
            ['This is the second moment. Subtract the square of the mean to obtain the variance.',
              '这是二阶矩。再减去期望的平方才得到方差。'],
            null,
            ['This subtracts the mean itself. Square the mean before subtracting.',
              '这里直接减去了期望。要先将期望平方，再相减。'],
            ['This is the standard deviation. The question asks for the variance before taking a square root.',
              '这是标准差。题目要求开平方之前的方差。'],
          ],
        },
        {
          id: 's1-foundation-6-exact-standard-deviation-from-distribution',
          number: 12,
          skill: ['Find the exact standard deviation of a discrete distribution', '求离散分布的精确标准差'],
          context: tex`A timed machine waits for one of the durations shown before restarting. The table gives the distribution of this waiting time $X$, in minutes.`,
          figure: distributionTable([
            ['$0$', tex`$\dfrac{1}{5}$`], ['$2$', tex`$\dfrac{2}{5}$`], ['$4$', tex`$\dfrac{2}{5}$`],
          ]),
          prompt: tex`Find the exact standard deviation of $X$, in minutes.`,
          answer: { type: 'exact', expected: '2sqrt(14)/5' },
          marks: 3,
          seconds: 80,
          solution: [
            tex`The zero outcome contributes zero to both moments.
$E(X)=2\left(\dfrac{2}{5}\right)+4\left(\dfrac{2}{5}\right)=\dfrac{12}{5}$.
$E(X^2)=2^2\left(\dfrac{2}{5}\right)+4^2\left(\dfrac{2}{5}\right)=8$.
The variance is $8-\left(\dfrac{12}{5}\right)^2=\dfrac{56}{25}$.
Take the positive square root to obtain the standard deviation $\dfrac{2\sqrt{14}}{5}$ minutes.`,
            tex`取值为零的项对两个矩的贡献都为零。
$E(X)=2\left(\dfrac{2}{5}\right)+4\left(\dfrac{2}{5}\right)=\dfrac{12}{5}$。
$E(X^2)=2^2\left(\dfrac{2}{5}\right)+4^2\left(\dfrac{2}{5}\right)=8$。
方差为 $8-\left(\dfrac{12}{5}\right)^2=\dfrac{56}{25}$。
取正平方根，得标准差 $\dfrac{2\sqrt{14}}{5}$ 分钟。`,
          ],
          retry: [
            'Find the two moments. Subtract the square of the mean from the second moment and then take the positive square root.',
            '先求两个矩，用二阶矩减去期望的平方，最后取正平方根。',
          ],
        },
      ],
    },
  ],
}
