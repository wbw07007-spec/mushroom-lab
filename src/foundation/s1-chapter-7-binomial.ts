import type { FoundationSection, StatisticsFigure } from './types.ts'

const tex = String.raw

const correctPrintMass: StatisticsFigure = {
  type: 'statistics-probability-mass',
  label: ['Number of correctly printed flags', '正确印制的旗帜数'],
  masses: [[0, 1 / 16], [1, 1 / 4], [2, 3 / 8], [3, 1 / 4], [4, 1 / 16]],
  yTicks: [
    { value: 0 },
    { value: 1 / 16, label: tex`\frac{1}{16}` },
    { value: 1 / 4, label: tex`\frac{1}{4}` },
    { value: 3 / 8, label: tex`\frac{3}{8}` },
  ],
}

export const s1BinomialSections: readonly FoundationSection[] = [
  {
    id: 'binomial-model-and-point-probability',
    title: ['Binomial models and point probabilities', '二项模型与点概率'],
    questions: [
      {
        id: 's1-foundation-7-recognise-binomial-assumptions',
        number: 1,
        skill: ['Recognise the conditions for a binomial model', '识别二项模型的条件'],
        prompt: 'Which count can be modelled exactly by a binomial distribution under the stated assumptions?',
        answer: {
          type: 'choice',
          options: [
            'The number of red tokens in four draws without replacement from a bag of six red and six blue tokens.',
            'The number of signals received in eight independent transmissions, each with probability 0.7 of being received.',
            'The number of attempts until the first successful scan, with independent attempts and a constant success probability.',
            'The number of lights that turn on in five independent tests, where the probability of turning on is different in each test.',
          ],
          correct: 1,
        },
        marks: 1,
        seconds: 45,
        solution: [
          tex`There are eight fixed trials. Each transmission is received or not received, the trials are independent, and the probability of being received is always $0.7$.
The count of received signals has distribution $\mathrm{B}(8,0.7)$.`,
          tex`试验次数固定为八次。每次传输只有接收和未接收两种结果，各次试验独立，接收概率恒为 $0.7$。
因此接收到的信号数服从 $\mathrm{B}(8,0.7)$。`,
        ],
        retry: ['Check the number of trials, the two outcomes, independence and the success probability in each setting.',
          '逐个情境检查试验次数、两种结果、独立性和成功概率。'],
        optionRetry: [
          ['Removing a token changes the proportions remaining. Consider how a draw changes the probability on the next draw.',
            '抽出一个筹码后，袋内各色筹码的比例会改变。考虑前一次抽取会怎样影响下一次的概率。'],
          null,
          ['The process stops at the first success. Check whether the number of attempts is fixed in advance.',
            '试验在首次成功时停止。检查试验次数是否预先固定。'],
          ['Independence alone is insufficient. Check whether the probability of the counted outcome stays constant.',
            '仅有独立性还不够。检查所计结果的概率是否保持不变。'],
        ],
      },
      {
        id: 's1-foundation-7-choose-success-positions',
        number: 2,
        skill: ['Identify the coefficient that counts success positions', '确定计数成功位置的组合系数'],
        context: 'Seven independent sensors are checked. Consider the event that exactly two of them detect a pulse.',
        prompt: 'Which expression counts the possible pairs of positions for the two detections?',
        answer: {
          type: 'choice',
          options: [tex`$7^2$`, tex`$7\times6$`, tex`$\binom{7}{2}$`, tex`$7!$`],
          correct: 2,
        },
        marks: 1,
        seconds: 40,
        solution: [
          tex`Choose two distinct positions out of seven for the detections.
Choosing positions $2$ and $5$ gives the same detection pattern as choosing $5$ and $2$. The number of patterns is $\binom{7}{2}$.`,
          tex`从七个位置中选两个不同的位置发生探测。
选位置 $2$、$5$ 与先选 $5$、后选 $2$ 对应同一种探测结果。因此共有 $\binom{7}{2}$ 种。`,
        ],
        retry: ['Ask whether choosing the same two positions in reverse order makes a new detection pattern.',
          '想一想，将相同的两个位置对调选取顺序，会不会得到一种新的探测结果。'],
        optionRetry: [
          ['This count allows the same position twice. The detections occupy two distinct positions.',
            '这个式子允许同一个位置被选两次。两次探测必须占据不同的位置。'],
          ['This counts ordered pairs of distinct positions. Check whether reversing a pair creates a different pattern.',
            '这个式子统计两个不同位置组成的有序对。检查反转一对位置是否会产生新结果。'],
          null,
          ['This would arrange all seven positions. The task is to choose which two positions contain detections.',
            '这个式子排列了全部七个位置。本题只需选出发生探测的两个位置。'],
        ],
      },
      {
        id: 's1-foundation-7-calculate-binomial-point-probability',
        number: 3,
        skill: ['Calculate a binomial probability at one value', '计算二项分布的单点概率'],
        context: tex`The number $X$ of accepted proposals follows $\mathrm{B}\left(5,\dfrac{1}{3}\right)$.`,
        prompt: tex`Find the exact value of $P(X=2)$.`,
        answer: { type: 'exact', expected: '80/243' },
        marks: 2,
        seconds: 55,
        solution: [
          tex`Choose two of the five positions for acceptances. The other three are rejections.
The probability is $\binom{5}{2}\left(\dfrac{1}{3}\right)^2\left(\dfrac{2}{3}\right)^3=\dfrac{80}{243}$.`,
          tex`从五个位置中选两个表示通过，其余三个位置表示未通过。
所求概率为 $\binom{5}{2}\left(\dfrac{1}{3}\right)^2\left(\dfrac{2}{3}\right)^3=\dfrac{80}{243}$。`,
        ],
        retry: ['Use two acceptance factors and three rejection factors. Count the distinct ways to place the two acceptances.',
          '用两个通过概率因子和三个未通过概率因子。再数两个通过结果可以怎样放在不同位置。'],
      },
    ],
  },
  {
    id: 'binomial-tails-and-complements',
    title: ['Integer bounds and complementary events', '整数边界与补事件'],
    questions: [
      {
        id: 's1-foundation-7-choose-cumulative-integer-bounds',
        number: 4,
        skill: ['Write an integer interval using cumulative probabilities', '用累计概率表示整数区间'],
        context: tex`$X$ is a binomial random variable and $F(k)=P(X\le k)$.`,
        prompt: 'Which expression gives the probability that there are at least two and fewer than five successes?',
        answer: {
          type: 'choice',
          options: [tex`$F(4)-F(1)$`, tex`$F(5)-F(1)$`, tex`$F(4)-F(2)$`, tex`$F(5)-F(2)$`],
          correct: 0,
        },
        marks: 1,
        seconds: 40,
        solution: [
          tex`At least two and fewer than five means $X=2,3$ or $4$.
Start with $P(X\le4)$ and remove $P(X\le1)$. The required expression is $F(4)-F(1)$.`,
          tex`至少两个且少于五个表示 $X$ 可取 $2$、$3$ 或 $4$。
从 $P(X\le4)$ 中减去 $P(X\le1)$，得到 $F(4)-F(1)$。`,
        ],
        retry: ['List the allowed integers, then remove the cumulative probability strictly below the smallest one.',
          '先列出区间内允许的整数，再减去严格小于最小整数的累计概率。'],
        optionRetry: [
          null,
          [tex`$F(5)$ includes five successes. Use the greatest integer strictly below five.`,
            tex`$F(5)$ 包含五次成功。请用严格小于五的最大整数。`],
          [tex`Subtracting $F(2)$ removes the probability of exactly two successes, which the question includes.`,
            tex`减去 $F(2)$ 会去掉恰好两次成功的概率，而两次成功应保留。`],
          [tex`This expression includes $5$ and excludes $2$. Compare both endpoints with the wording.`,
            tex`这个式子计入 $5$ 却排除了 $2$。请对照题意检查两个端点。`],
        ],
      },
      {
        id: 's1-foundation-7-read-upper-tail-from-mass-graph',
        number: 5,
        skill: ['Read and add the masses beyond a strict cutoff', '读出严格大于给定值的概率并相加'],
        context: tex`The graph shows the distribution of the number $X$ of flags printed correctly in four independent trials.`,
        prompt: tex`Find $P(X>2)$ from the graph.`,
        figure: correctPrintMass,
        solutionFigure: { ...correctPrintMass, highlightValues: [3, 4] },
        answer: {
          type: 'choice',
          options: [tex`$\dfrac{11}{16}$`, tex`$\dfrac{5}{16}$`, tex`$\dfrac{3}{8}$`, tex`$\dfrac{1}{16}$`],
          correct: 1,
        },
        marks: 1,
        seconds: 45,
        solution: [
          tex`The allowed counts are $3$ and $4$. The graph gives $P(X=3)=\dfrac{1}{4}$ and $P(X=4)=\dfrac{1}{16}$.
Add these masses to get $P(X>2)=\dfrac{1}{4}+\dfrac{1}{16}=\dfrac{5}{16}$.`,
          tex`满足条件的次数为 $3$ 和 $4$。从图上读得 $P(X=3)=\dfrac{1}{4}$、$P(X=4)=\dfrac{1}{16}$。
把两个概率相加，得 $P(X>2)=\dfrac{1}{4}+\dfrac{1}{16}=\dfrac{5}{16}$。`,
        ],
        retry: ['Mark the values strictly to the right of two on the horizontal axis, then add their bar heights.',
          '先找出横轴上严格位于二右侧的取值，再把对应柱高相加。'],
        optionRetry: [
          [tex`The event starts at $3$. Check whether you included the bar at $2$ or read the other side of the graph.`,
            tex`这个事件从 $3$ 开始。检查是否多计了 $2$ 对应的柱形，或读到了图的另一侧。`],
          null,
          [tex`This is the height at $X=2$. The strict inequality excludes that value.`,
            tex`这是 $X=2$ 对应的柱高。严格不等式排除了这个值。`],
          [tex`You have included $X=4$. Check the other integer above $2$.`,
            tex`你已计入 $X=4$。请检查严格大于 $2$ 的另一个整数。`],
        ],
      },
      {
        id: 's1-foundation-7-find-inclusive-binomial-tail',
        number: 6,
        skill: ['Calculate a binomial upper tail with an included boundary', '计算包含端点的二项上尾概率'],
        context: tex`$Y\sim\mathrm{B}\left(4,\dfrac{2}{3}\right)$.`,
        prompt: tex`Find the exact value of $P(Y\ge3)$.`,
        answer: { type: 'exact', expected: '16/27' },
        marks: 2,
        seconds: 55,
        solution: [
          tex`$P(Y=3)=\binom{4}{3}\left(\dfrac{2}{3}\right)^3\dfrac{1}{3}=\dfrac{32}{81}$.
$P(Y=4)=\left(\dfrac{2}{3}\right)^4=\dfrac{16}{81}$.
Therefore $P(Y\ge3)=\dfrac{32}{81}+\dfrac{16}{81}=\dfrac{16}{27}$.`,
          tex`$P(Y=3)=\binom{4}{3}\left(\dfrac{2}{3}\right)^3\dfrac{1}{3}=\dfrac{32}{81}$。
$P(Y=4)=\left(\dfrac{2}{3}\right)^4=\dfrac{16}{81}$。
因此 $P(Y\ge3)=\dfrac{32}{81}+\dfrac{16}{81}=\dfrac{16}{27}$。`,
        ],
        retry: ['List the possible values starting at three. Evaluate the probability for each and add them.',
          '从三开始列出符合条件的全部取值。分别计算概率，再相加。'],
      },
    ],
  },
  {
    id: 'binomial-minimum-number-of-trials',
    title: ['Binomial parameters and minimum trial counts', '二项参数与最小试验次数'],
    questions: [
      {
        id: 's1-foundation-7-write-no-success-inequality',
        number: 7,
        skill: ['Convert an at-least-one target to a zero-success inequality', '用零次成功改写至少一次成功的要求'],
        context: tex`A test succeeds with probability $0.3$ on each of $n$ independent attempts. The probability of at least one success must be greater than $0.95$.`,
        prompt: 'Which inequality in the number of attempts expresses this requirement?',
        answer: {
          type: 'choice',
          options: [tex`$0.7^n>0.05$`, tex`$0.3^n<0.05$`, tex`$0.7^n<0.95$`, tex`$0.7^n<0.05$`],
          correct: 3,
        },
        marks: 1,
        seconds: 45,
        solution: [
          tex`The complement of at least one success is no successes. Its probability is $0.7^n$.
The condition $1-0.7^n>0.95$ gives $0.7^n<0.05$.`,
          tex`至少一次成功的补事件是零次成功，其概率为 $0.7^n$。
由条件 $1-0.7^n>0.95$ 得 $0.7^n<0.05$。`,
        ],
        retry: ['Work out the probability that every attempt fails. Use it in the complement of this event.',
          '先求每一次都失败的概率，再用补事件得到至少一次成功的概率。'],
        optionRetry: [
          ['A larger chance of success leaves a smaller chance of no successes. Check the direction after rearranging.',
            '至少一次成功的概率越大，零次成功的概率越小。移项后检查不等号方向。'],
          [tex`$0.3^n$ is the probability of all successes. Use the probability that all attempts fail.`,
            tex`$0.3^n$ 是每次都成功的概率。请用每次都失败的概率。`],
          [tex`$0.95$ is the threshold for at least one success. What threshold does it give for zero successes?`,
            tex`$0.95$ 是至少一次成功的阈值。换成零次成功后，阈值应为多少？`],
          null,
        ],
      },
      {
        id: 's1-foundation-7-reverse-logarithmic-inequality',
        number: 8,
        skill: ['Reverse the inequality when dividing by a negative logarithm', '除以负对数时反转不等号'],
        context: tex`A binomial trial-count condition simplifies to $0.8^n<0.1$.`,
        prompt: tex`Which inequality for $n$ is equivalent to this condition?`,
        answer: {
          type: 'choice',
          options: [tex`$n<\dfrac{\ln(0.1)}{\ln(0.8)}$`, tex`$n>\dfrac{\ln(0.1)}{\ln(0.8)}$`,
            tex`$n>\dfrac{\ln(0.8)}{\ln(0.1)}$`, tex`$n>\ln(0.1)-\ln(0.8)$`],
          correct: 1,
        },
        marks: 1,
        seconds: 45,
        solution: [
          tex`Taking natural logarithms gives $n\ln(0.8)<\ln(0.1)$.
Since $\ln(0.8)<0$, dividing by it reverses the inequality. Hence $n>\dfrac{\ln(0.1)}{\ln(0.8)}$.`,
          tex`两边取自然对数，得 $n\ln(0.8)<\ln(0.1)$。
由于 $\ln(0.8)<0$，两边除以它时不等号反向，所以 $n>\dfrac{\ln(0.1)}{\ln(0.8)}$。`,
        ],
        retry: ['Take logarithms first, then check the sign of the factor multiplying the number of trials.',
          '先取对数，再检查试验次数所乘因数的正负。'],
        optionRetry: [
          [tex`The quotient is in the right order. What happens to the inequality when dividing by $\ln(0.8)$?`,
            tex`商的分子和分母顺序正确。除以 $\ln(0.8)$ 时不等号会怎样变化？`],
          null,
          [tex`Divide both sides by the factor of $n$, which is $\ln(0.8)$. This becomes the denominator.`,
            tex`两边除以 $n$ 前的因数 $\ln(0.8)$。这个因数应在分母。`],
          [tex`After taking logarithms, $\ln(0.8)$ is multiplied by $n$. Isolate $n$ by division.`,
            tex`取对数后，$\ln(0.8)$ 与 $n$ 相乘。应当用除法解出 $n$。`],
        ],
      },
      {
        id: 's1-foundation-7-find-minimum-trials-strict-probability',
        number: 9,
        skill: ['Check the adjacent integers at a strict probability threshold', '在严格概率阈值处检验相邻整数'],
        context: tex`On each independent attempt, a scanner reads a code correctly with probability $\dfrac{1}{2}$. The probability of at least one correct reading must exceed $\dfrac{31}{32}$.`,
        prompt: 'Find the least number of attempts required.',
        answer: { type: 'exact', expected: '6' },
        marks: 3,
        seconds: 65,
        solution: [
          tex`After $n$ attempts, the chance of at least one correct reading is $1-\left(\dfrac{1}{2}\right)^n$. This increases with $n$.
For $n=5$ the probability is $\dfrac{31}{32}$, which does not exceed the threshold.
For $n=6$ it is $\dfrac{63}{64}>\dfrac{31}{32}$. The least possible $n$ is $6$.`,
          tex`试验 $n$ 次后，至少一次读对的概率为 $1-\left(\dfrac{1}{2}\right)^n$，随 $n$ 增大而增大。
当 $n=5$ 时，概率恰为 $\dfrac{31}{32}$，未超过阈值。
当 $n=6$ 时，概率为 $\dfrac{63}{64}>\dfrac{31}{32}$。因此最少要试验 $6$ 次。`,
        ],
        retry: ['Compare the probability of no correct readings with the complementary threshold. Equality is excluded, so test both integers at the boundary.',
          '用零次读对的概率和补集阈值比较。本题不包含等号，要检验分界处的两个相邻整数。'],
      },
    ],
  },
  {
    id: 'binomial-mean-variance-and-parameters',
    title: ['Binomial mean, variance and parameters', '二项分布的期望、方差与参数'],
    questions: [
      {
        id: 's1-foundation-7-find-binomial-mean',
        number: 10,
        skill: ['Calculate a binomial mean using the success probability', '用成功概率求二项分布的期望'],
        context: tex`$X$ counts the passes in $24$ independent trials. Each trial results in a pass with probability $\dfrac{3}{8}$.`,
        prompt: tex`Find $E(X)$.`,
        answer: {
          type: 'choice',
          options: [tex`$15$`, tex`$\dfrac{3}{8}$`, tex`$9$`, tex`$\dfrac{45}{8}$`],
          correct: 2,
        },
        marks: 1,
        seconds: 35,
        solution: [
          tex`For a binomial count, the mean is $np$. Here $n=24$ and $p=\dfrac{3}{8}$.
Hence $E(X)=24\times\dfrac{3}{8}=9$.`,
          tex`二项分布的期望为 $np$。本题 $n=24$、$p=\dfrac{3}{8}$。
因此 $E(X)=24\times\dfrac{3}{8}=9$。`,
        ],
        retry: ['Multiply the number of trials by the probability of the outcome that is counted.',
          '用试验次数乘以所计结果的单次概率。'],
        optionRetry: [
          ['This is the expected count of failures. Use the pass probability for this variable.',
            '这是未通过的期望次数。这个变量统计的是通过次数。'],
          ['This is the probability of one pass. Account for all twenty-four trials.',
            '这是单次通过的概率。还要计入全部二十四次试验。'],
          null,
          [tex`This is the variance $np(1-p)$. The mean uses $np$.`,
            tex`这个值是方差 $np(1-p)$。期望只用 $np$。`],
        ],
      },
      {
        id: 's1-foundation-7-distinguish-binomial-variance-and-sd',
        number: 11,
        skill: ['Calculate binomial variance and distinguish it from standard deviation', '求二项分布方差并区分标准差'],
        context: tex`$Y\sim\mathrm{B}\left(20,\dfrac{1}{5}\right)$.`,
        prompt: tex`Find $\mathrm{Var}(Y)$.`,
        answer: {
          type: 'choice',
          options: [tex`$\dfrac{16}{5}$`, tex`$\sqrt{\dfrac{16}{5}}$`, tex`$4$`, tex`$\dfrac{4}{25}$`],
          correct: 0,
        },
        marks: 1,
        seconds: 40,
        solution: [
          tex`The probability of failure is $1-\dfrac{1}{5}=\dfrac{4}{5}$.
The variance is $np(1-p)=20\times\dfrac{1}{5}\times\dfrac{4}{5}=\dfrac{16}{5}$.`,
          tex`一次试验失败的概率为 $1-\dfrac{1}{5}=\dfrac{4}{5}$。
方差为 $np(1-p)=20\times\dfrac{1}{5}\times\dfrac{4}{5}=\dfrac{16}{5}$。`,
        ],
        retry: ['Use the number of trials, the success probability and its complement. Take a square root only if the standard deviation is requested.',
          '用试验次数、成功概率及其补概率。只有要求标准差时才开平方。'],
        optionRetry: [
          null,
          ['The square root gives the standard deviation. Keep the variance itself.',
            '开平方得到的是标准差。题目要求保留方差本身。'],
          [tex`This is $np$, the mean. For variance, also include the probability of failure.`,
            tex`这是期望 $np$。计算方差时还要乘以失败概率。`],
          ['This is the variance for one trial. Multiply it by the number of trials.',
            '这是一次试验对应的方差。再乘以试验次数。'],
        ],
      },
      {
        id: 's1-foundation-7-recover-trial-number-from-moments',
        number: 12,
        skill: ['Recover a binomial trial count from its mean and variance', '利用二项分布的期望和方差反求试验次数'],
        context: tex`$X\sim \mathrm{B}(n,p)$ with $E(X)=6$ and $\mathrm{Var}(X)=\dfrac{18}{5}$.`,
        prompt: tex`Find $n$.`,
        answer: { type: 'exact', expected: '15' },
        marks: 3,
        seconds: 65,
        solution: [
          tex`The mean gives $np=6$ and the variance gives $np(1-p)=\dfrac{18}{5}$.
Dividing the variance by the mean gives $1-p=\dfrac{18}{5}\div6=\dfrac{3}{5}$, so $p=\dfrac{2}{5}$.
Then $n=6\div\dfrac{2}{5}=15$.`,
          tex`由期望得 $np=6$，由方差得 $np(1-p)=\dfrac{18}{5}$。
用方差除以期望，得 $1-p=\dfrac{18}{5}\div6=\dfrac{3}{5}$，所以 $p=\dfrac{2}{5}$。
因此 $n=6\div\dfrac{2}{5}=15$。`,
        ],
        retry: ['The variance and mean share a factor. Divide the variance by the mean to isolate the probability of failure.',
          '方差和期望有一个公因子。用方差除以期望，先求失败概率。'],
      },
    ],
  },
]
