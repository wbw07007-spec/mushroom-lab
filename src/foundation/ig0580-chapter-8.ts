import type { FoundationChapter, StatisticsFigure } from './types.ts'

const tex = String.raw
type ProbabilityTree = Extract<StatisticsFigure, { type: 'statistics-probability-tree' }>

const replacedTree: ProbabilityTree = {
  type: 'statistics-probability-tree',
  label: ['Two draws with replacement', '放回抽取两次'],
  first: [
    { outcome: ['Gold', '金色'], probability: tex`\frac{4}{10}`, next: [
      { outcome: ['Gold', '金色'], probability: tex`\frac{4}{10}` },
      { outcome: ['Green', '绿色'], probability: tex`\frac{6}{10}` },
    ] },
    { outcome: ['Green', '绿色'], probability: tex`\frac{6}{10}`, next: [
      { outcome: ['Gold', '金色'], probability: tex`\frac{4}{10}` },
      { outcome: ['Green', '绿色'], probability: tex`\frac{6}{10}` },
    ] },
  ],
  highlightPaths: [[0, 0]],
}

const buttonTree: ProbabilityTree = {
  type: 'statistics-probability-tree',
  label: ['First and second buttons', '第一次和第二次抽取的纽扣'],
  first: [
    { outcome: ['Dark', '深色'], probability: tex`\frac{5}{8}`, next: [
      { outcome: ['Dark', '深色'], probability: tex`\frac{4}{7}` },
      { outcome: ['Pale', '浅色'], probability: tex`\frac{3}{7}` },
    ] },
    { outcome: ['Pale', '浅色'], probability: tex`\frac{3}{8}`, next: [
      { outcome: ['Dark', '深色'], probability: tex`\frac{5}{7}` },
      { outcome: ['Pale', '浅色'], probability: tex`\frac{2}{7}` },
    ] },
  ],
}

const mossTree: ProbabilityTree = {
  type: 'statistics-probability-tree',
  label: ['First and second tiles', '第一次和第二次抽取的方片'],
  first: [
    { outcome: ['Moss', '苔绿色'], probability: tex`\frac{3}{7}`, next: [
      { outcome: ['Moss', '苔绿色'], probability: tex`\frac{2}{6}` },
      { outcome: ['Cream', '米色'], probability: tex`\frac{4}{6}` },
    ] },
    { outcome: ['Cream', '米色'], probability: tex`\frac{4}{7}`, next: [
      { outcome: ['Moss', '苔绿色'], probability: tex`\frac{3}{6}` },
      { outcome: ['Cream', '米色'], probability: tex`\frac{3}{6}` },
    ] },
  ],
}

export const ig0580Chapter8: FoundationChapter = {
  number: 8,
  title: ['Probability', '概率'],
  sections: [
    {
      id: 'probability-scale-and-single-events',
      title: ['Probability scale and single events', '概率范围与单个事件'],
      notePage: 1,
      questions: [
        {
          id: 'ig0580-foundation-8-probability-scale',
          number: 1,
          skill: ['Recognise a valid probability', '识别有效的概率'],
          prompt: 'Which of these values can be a probability?',
          answer: { type: 'choice', options: ['$-0.04$', '$1.06$', '$0.04$', '$4$'], correct: 2 },
          marks: 1,
          seconds: 30,
          solution: [
            tex`Every probability satisfies $0\le P(A)\le 1$.
The value $0.04$ lies in this interval.`,
            tex`任一事件的概率都满足 $0\le P(A)\le 1$。
$0.04$ 在这个范围内。`,
          ],
          retry: ['Check the value against the probability of an impossible event and the probability of a certain event.',
            '用不可能事件和必然事件的概率检查这个值。'],
          optionRetry: [
            ['$0$ is the probability of an impossible event. Check which side of $0$ your value lies on.',
              '$0$ 是不可能事件的概率。检查所选的值在 $0$ 的哪一侧。'],
            ['$1.06$ is greater than the probability of a certain event.', '$1.06$ 大于必然事件的概率。'],
            null,
            ['$4$ is a possible count. As a probability it would exceed $100\\%$.',
              '$4$ 可以是计数。若当作概率，则会超过 $100\\%$。'],
          ],
        },
        {
          id: 'ig0580-foundation-8-complement-notation',
          number: 2,
          skill: ['Use the complement of an event', '求对立事件的概率'],
          context: tex`Let $E$ be the event that a randomly selected seed germinates. $P(E)=0.35$.`,
          prompt: tex`Find $P(E')$.`,
          answer: { type: 'choice', options: ['$0.65$', '$0.35$', '$0.70$', '$0.55$'], correct: 0 },
          marks: 1,
          seconds: 35,
          solution: [
            tex`$E'$ is the event that the seed does not germinate.
$P(E')=1-P(E)=1-0.35=0.65$.`,
            tex`$E'$ 表示种子没有发芽。
$P(E')=1-P(E)=1-0.35=0.65$。`,
          ],
          retry: [tex`Interpret the prime in $E'$ and use $P(E)+P(E')=1$.`,
            tex`先判断 $E'$ 的含义，再用 $P(E)+P(E')=1$。`],
          optionRetry: [
            null,
            [tex`$0.35$ is the probability of $E$. The prime denotes the event in which $E$ does not occur.`,
              tex`$0.35$ 是 $E$ 的概率。撇号表示 $E$ 不发生的事件。`],
            ['Doubling the given probability counts the same event twice. Find the remainder of the full probability.',
              '把给定概率乘二会把同一个事件算两次。请算出总概率中剩余的部分。'],
            [tex`Check your subtraction by adding your value to $0.35$. The sum should be $1$.`,
              tex`把所求的值与 $0.35$ 相加，检查和是否为 $1$。`],
          ],
        },
        {
          id: 'ig0580-foundation-8-count-single-event',
          number: 3,
          skill: ['Count equally likely outcomes for an event', '用等可能结果计数求概率'],
          context: tex`Eight identical tiles are numbered $3,5,6,8,9,12,14,15$. One tile is chosen at random.`,
          prompt: 'Find the probability that its number is a multiple of 3.',
          answer: { type: 'exact', expected: '5/8', acceptPercent: true },
          marks: 2,
          seconds: 50,
          solution: [
            tex`The favourable tiles are $3,6,9,12,15$, giving $5$ favourable outcomes.
The $8$ individual tiles are equally likely, so the probability is $\dfrac{5}{8}$.`,
            tex`符合条件的方片为 $3,6,9,12,15$，共 $5$ 种结果。
每块方片被抽到的可能性相同，共 $8$ 块，因此概率为 $\dfrac{5}{8}$。`,
          ],
          retry: ['Mark every number divisible by 3, including 3 itself. Use the number of tiles as your denominator.',
            '标出能被 3 整除的每个数，包括 3 本身。分母取方片总数。'],
        },
      ],
    },
    {
      id: 'relative-and-expected-frequencies',
      title: ['Relative and expected frequencies', '相对频率与期望频数'],
      notePage: 1,
      questions: [
        {
          id: 'ig0580-foundation-8-fair-and-random',
          number: 4,
          skill: ['Distinguish a fair trial from a random but biased trial', '区分公平试验与有偏随机试验'],
          context: 'A spinner can land on blue, orange or green.',
          prompt: 'Which statement means that the spinner is fair?',
          answer: { type: 'choice', options: [
            'Every colour appears exactly once in the next three spins.',
            'The three colours have the same probability on each spin.',
            'It is impossible to predict the next colour with certainty.',
            'No colour appears twice in a row.',
          ], correct: 1 },
          marks: 1,
          seconds: 40,
          solution: [
            tex`On a fair three-colour spinner, all three outcomes are equally likely.
Each colour has probability $\dfrac{1}{3}$ on a spin. The numbers observed in a short run can vary.`,
            tex`公平的三色转盘中，三种结果等可能。
每次转动时，每种颜色的概率都是 $\dfrac{1}{3}$。少量试验中各颜色出现的次数可以不同。`,
          ],
          retry: ['Fairness describes the probabilities before a spin. Think about whether the three colours are equally likely.',
            '公平性描述的是转动前的概率。想一想三种颜色是否等可能。'],
          optionRetry: [
            ['Equal probabilities allow different short-run counts. A colour can be absent in three spins.',
              '即使颜色等可能，少量试验的次数也可以不同。转三次可能始终没转到某个颜色。'],
            null,
            ['A biased spinner can also have unpredictable outcomes. Compare the chances of individual colours.',
              '有偏转盘的结果也可能无法确定预测。请比较各颜色出现的概率。'],
            ['Landing on a colour once does not prevent the same outcome on the next spin.',
              '转到某种颜色一次，下一次仍可能转到它。'],
          ],
        },
        {
          id: 'ig0580-foundation-8-relative-frequency',
          number: 5,
          skill: ['Estimate a probability using relative frequency', '用相对频率估计概率'],
          context: 'A fitting is tested 84 times. It passes 63 times and fails on the other occasions.',
          prompt: 'Estimate the probability that it fails on one test.',
          answer: { type: 'choice', options: ['$0.75$', '$21$', tex`$\dfrac{1}{3}$`, '$0.25$'], correct: 3 },
          marks: 1,
          seconds: 45,
          solution: [
            tex`The number of failures is $84-63=21$.
The relative frequency of failure is $\dfrac{21}{84}=0.25$.`,
            tex`未通过的次数为 $84-63=21$。
未通过的相对频率为 $\dfrac{21}{84}=0.25$。`,
          ],
          retry: ['Find the number of failures and divide it by the total number of tests.',
            '先求未通过次数，再除以试验总次数。'],
          optionRetry: [
            ['This uses the passes. Count the tests in which the fitting fails.', '这里用了通过次数。请数未通过的试验。'],
            ['This is the number of failures. Express it as a proportion of all tests.',
              '这是未通过的次数。请把它表示成占全部试验的比例。'],
            ['This divides the failures by the passes. The denominator should include every test.',
              '这里用未通过次数除以通过次数。分母应包括全部试验。'],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-8-expected-count',
          number: 6,
          skill: ['Calculate an expected frequency', '求期望频数'],
          context: tex`A spinner lands on white with probability $0.35$ on each spin. It is spun $240$ times.`,
          prompt: 'Find the expected number of spins that land on white.',
          answer: { type: 'exact', expected: '84' },
          marks: 1,
          seconds: 45,
          solution: [
            tex`\[\text{Expected frequency}=240\times 0.35=84.\]
The actual number can vary from one run of spins to another.`,
            tex`\[\text{Expected frequency}=240\times 0.35=84.\]
不同轮次的实际命中次数可以不同。`,
          ],
          retry: ['Use the chance that one spin lands on white as the expected proportion of all spins.',
            '把单次转中白色的概率作为全部试验中白色所占的期望比例。'],
        },
      ],
    },
    {
      id: 'sample-spaces-and-venn-diagrams',
      title: ['Sample spaces and Venn diagrams', '样本空间与韦恩图'],
      notePage: 1,
      questions: [
        {
          id: 'ig0580-foundation-8-count-sample-space',
          number: 7,
          skill: ['Count equally likely cells in a sample-space diagram', '从样本空间图数出等可能结果'],
          context: 'One card is chosen at random from each of two packs. The diagram shows the sum for every pair of cards.',
          figure: {
            type: 'statistics-frequency-table',
            label: ['Sums for all pairs', '每一对卡片的数字和'],
            headers: [['Left / right card', '左／右卡片'], ['$2$', '$2$'], ['$4$', '$4$'], ['$5$', '$5$'], ['$7$', '$7$']],
            rows: [['$1$', '$3$', '$5$', '$6$', '$8$'], ['$2$', '$4$', '$6$', '$7$', '$9$'],
              ['$3$', '$5$', '$7$', '$8$', '$10$']],
          },
          prompt: 'Find the probability that the sum is 7.',
          answer: { type: 'choice', options: [tex`$\dfrac{1}{3}$`, tex`$\dfrac{1}{6}$`,
            tex`$\dfrac{1}{12}$`, tex`$\dfrac{2}{7}$`], correct: 1 },
          marks: 1,
          seconds: 45,
          solution: [
            tex`The cells with sum $7$ correspond to $(2,5)$ and $(3,4)$.
All $3\times4=12$ outcome cells are equally likely, so the probability is $\dfrac{2}{12}=\dfrac{1}{6}$.`,
            tex`和等于 $7$ 的格子对应 $(2,5)$ 和 $(3,4)$。
$3\times4=12$ 个结果格等可能，因此概率为 $\dfrac{2}{12}=\dfrac{1}{6}$。`,
          ],
          retry: ['Count the cells containing 7. Divide by the number of outcome cells, leaving out row and column headers.',
            '数出写有 7 的格子。除以结果格总数，行标题和列标题不计。'],
          optionRetry: [
            ['Different totals can occur in different numbers of cells. Use the number of cells in the diagram.',
              '不同的和值可能出现不同次数。分母要取结果格子的总数。'],
            null,
            ['Two different card pairs can give the same sum. Scan every row for another match.',
              '不同的卡片配对可能有相同和值。逐行查看是否还有符合条件的格子。'],
            ['Adding the pack sizes counts cards rather than pairs. Each left card can be paired with each right card.',
              '两个卡包的张数相加只得到卡片数量。每张左卡都可与每张右卡配对。'],
          ],
        },
        {
          id: 'ig0580-foundation-8-read-union-from-venn',
          number: 8,
          skill: ['Read a union from a Venn diagram', '从韦恩图读取并集'],
          context: tex`One camper is chosen at random. The sets $C$ and $S$ contain the campers who chose cycling and sailing respectively.`,
          figure: { type: 'statistics-venn', events: ['C', 'S'], counts: [11, 7, 9, 13] },
          prompt: tex`Find $P(C\cup S)$.`,
          answer: { type: 'choice', options: [tex`$\dfrac{20}{40}$`, tex`$\dfrac{7}{40}$`,
            tex`$\dfrac{34}{40}$`, tex`$\dfrac{27}{40}$`], correct: 3 },
          marks: 1,
          seconds: 45,
          solution: [
            tex`The union includes everyone in either circle, counting the overlap once.
$P(C\cup S)=\dfrac{11+7+9}{11+7+9+13}=\dfrac{27}{40}$.`,
            tex`并集包含两个圆中所有的人，重叠部分只算一次。
$P(C\cup S)=\dfrac{11+7+9}{11+7+9+13}=\dfrac{27}{40}$。`,
          ],
          retry: ['Include the overlap once in the numerator. Include all four regions in the total.',
            '分子中重叠部分只算一次。分母要计入四个区域。'],
          optionRetry: [
            ['Campers who chose both activities also belong to the union. Include the overlapping region.',
              '两项活动都选的人也属于并集。请把重叠区域计入。'],
            ['The overlapping region is the intersection. The union includes the two non-overlapping parts as well.',
              '重叠区域是交集。并集还包含两个不重叠的圆内部分。'],
            ['Adding the totals in both circles counts the overlap twice. Count each camper once.',
              '把两个圆的人数直接相加会把重叠区域算两次。每人只计一次。'],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-8-mutually-exclusive',
          number: 9,
          skill: ['Find the intersection probability of mutually exclusive events', '求互斥事件同时发生的概率'],
          context: tex`A scratch card can award at most one prize. $A$ is the event of winning a book and $B$ is the event of winning a mug.`,
          prompt: tex`Find $P(A\cap B)$.`,
          answer: { type: 'exact', expected: '0', acceptPercent: true },
          marks: 1,
          seconds: 35,
          solution: [
            tex`$A\cap B$ means winning both a book and a mug on the one card.
Only one prize can be won on a card, so $A$ and $B$ are mutually exclusive and $P(A\cap B)=0$.`,
            tex`$A\cap B$ 表示用同一张卡同时赢得书和杯子。
每张卡最多只能获得一个奖品，因此 $A$ 和 $B$ 互斥，$P(A\cap B)=0$。`,
          ],
          retry: ['Read “intersection” as “both”. Could either prize be awarded together with the other on the same card?',
            '交集表示两个事件同时发生。检查同一张卡能否同时获得这两个奖品。'],
        },
      ],
    },
    {
      id: 'trees-and-replacement',
      title: ['Trees and replacement', '树状图与放回抽取'],
      notePage: 2,
      questions: [
        {
          id: 'ig0580-foundation-8-with-replacement-branch',
          number: 10,
          skill: ['Assign a second branch probability with replacement', '确定放回抽取时第二层分支的概率'],
          context: 'A jar contains 4 gold counters and 6 green counters. A gold counter is drawn and returned to the jar. A second counter is then drawn at random.',
          prompt: 'Find the probability that the second counter is gold.',
          answer: { type: 'choice', options: [tex`$\dfrac{6}{10}$`, tex`$\dfrac{3}{9}$`,
            tex`$\dfrac{4}{10}$`, tex`$\dfrac{4}{9}$`], correct: 2 },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Replacing the gold counter restores $4$ gold and $6$ green counters.
On the branch for gold at the second draw, the probability is $\dfrac{4}{10}$.
Replacing the first counter makes the second-draw probability the same whichever colour was drawn first.`,
            tex`放回金色计数片后，罐中恢复为 $4$ 枚金色和 $6$ 枚绿色。
第二次抽到金色的分支概率为 $\dfrac{4}{10}$。
第一次取出的计数片已经放回，所以不论第一次抽到哪种颜色，第二次的概率都相同。`,
          ],
          solutionFigure: replacedTree,
          retry: ['Count the gold counters and the total immediately before the second draw.',
            '数清第二次抽取前罐中的金色计数片数和总数。'],
          optionRetry: [
            ['This counts the green counters. The second draw needs a gold counter.',
              '这里数的是绿色计数片。题目问的是第二次抽到金色。'],
            ['This assumes the first gold counter stays out of the jar. It is returned.',
              '这样算相当于没有放回第一次抽出的金色计数片。题目说明已经放回。'],
            null,
            ['Returning the counter restores the total as well as the gold count.',
              '放回计数片后，金色计数片数和总数都恢复。'],
          ],
        },
        {
          id: 'ig0580-foundation-8-add-two-tree-paths',
          number: 11,
          skill: ['Find an event represented by two complete tree paths', '用树状图求包含两条完整路径的事件概率'],
          context: 'Two buttons are drawn at random without replacement. The tree shows the colour probabilities.',
          figure: buttonTree,
          prompt: 'Find the probability that exactly one button is dark.',
          answer: { type: 'choice', options: [tex`$\dfrac{15}{56}$`, tex`$\dfrac{55}{64}$`,
            tex`$\dfrac{3}{7}$`, tex`$\dfrac{15}{28}$`], correct: 3 },
          marks: 2,
          seconds: 60,
          solution: [
            tex`Exactly one dark button means dark then pale, or pale then dark.
\[P(\text{one dark})=\dfrac{5}{8}\times\dfrac{3}{7}+\dfrac{3}{8}\times\dfrac{5}{7}
=\dfrac{30}{56}=\dfrac{15}{28}.\]`,
            tex`恰好一枚深色包括先深后浅和先浅后深两种情况。
\[P(\text{one dark})=\dfrac{5}{8}\times\dfrac{3}{7}+\dfrac{3}{8}\times\dfrac{5}{7}
=\dfrac{30}{56}=\dfrac{15}{28}.\]`,
          ],
          solutionFigure: { ...buttonTree, highlightPaths: [[0, 1], [1, 0]] },
          retry: ['List both possible orders. Multiply along each path, then add their probabilities.',
            '列出两种顺序。每条路径上的概率相乘，再把两条路径的概率相加。'],
          optionRetry: [
            ['This represents one valid order. Check the other order too.', '这里只算了一种顺序。还要检查另一种顺序。'],
            ['This is the chance of at least one dark button if the first button was replaced. Use the displayed second branches and count exactly one.',
              '这是放回抽取时至少一枚深色的概率。请使用图中第二层分支，并只算恰好一枚深色。'],
            ['This is the probability of pale on the second branch after a dark draw. Include the first branch and the other suitable path.',
              '这是先取深色后再取浅色的第二层分支概率。还需要乘以第一层分支，并计入另一条符合条件的路径。'],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-8-at-least-one-from-complement',
          number: 12,
          skill: ['Use the complement to find an at-least-one probability', '用对立事件求至少出现一次的概率'],
          context: 'A bag contains 2 green counters and 5 purple counters. Two counters are drawn at random without replacement.',
          prompt: 'Find the exact probability that at least one counter is green.',
          answer: { type: 'exact', expected: '11/21', acceptPercent: true },
          marks: 2,
          seconds: 65,
          solution: [
            tex`The only outcome with no green counters is purple followed by purple.
$P(\text{both purple})=\dfrac{5}{7}\times\dfrac{4}{6}=\dfrac{10}{21}$.
$P(\text{at least one green})=1-\dfrac{10}{21}=\dfrac{11}{21}$.`,
            tex`没有绿色计数片的唯一情况是连续两次抽到紫色。
$P(\text{both purple})=\dfrac{5}{7}\times\dfrac{4}{6}=\dfrac{10}{21}$。
$P(\text{at least one green})=1-\dfrac{10}{21}=\dfrac{11}{21}$。`,
          ],
          retry: ['Start with the probability of drawing no green counters. Reduce the number of purple counters after the first purple draw.',
            '先求一次绿色也没有抽到的概率。第一次抽到紫色后，紫色计数片数要减一。'],
        },
      ],
    },
    {
      id: 'conditional-probability',
      title: ['Conditional probability', '条件概率'],
      notePage: 2,
      questions: [
        {
          id: 'ig0580-foundation-8-conditional-from-venn',
          number: 13,
          skill: ['Restrict the sample to a set on a Venn diagram', '在韦恩图中按条件缩小样本范围'],
          context: tex`At an arts workshop, set $A$ contains the people who tried printing and set $B$ contains the people who tried weaving.`,
          figure: { type: 'statistics-venn', events: ['A', 'B'], counts: [12, 5, 8, 15] },
          prompt: 'Find the probability that a person chosen at random from those who tried printing also tried weaving.',
          answer: { type: 'choice', options: [tex`$\dfrac{5}{40}$`, tex`$\dfrac{5}{17}$`,
            tex`$\dfrac{5}{13}$`, tex`$\dfrac{12}{17}$`], correct: 1 },
          marks: 1,
          seconds: 50,
          solution: [
            tex`The person is chosen from set $A$, which has $12+5=17$ people.
Of these, $5$ also tried weaving, so the probability is $\dfrac{5}{17}$.`,
            tex`选取范围是集合 $A$，其中有 $12+5=17$ 人。
其中 $5$ 人也尝试了编织，因此概率为 $\dfrac{5}{17}$。`,
          ],
          retry: ['Read the group named after “from”. Count all its members in the denominator.',
            '读清「从哪一组中选择」。分母要计入该组的所有人。'],
          optionRetry: [
            ['The selection is restricted to people who tried printing. Use that set for the denominator.',
              '选取范围只包含尝试过印花的人。分母要用该集合的人数。'],
            null,
            ['This conditions on having tried weaving. Read which activity was already given in the question.',
              '这样相当于已知尝试过编织。请看题干实际限定的是哪项活动。'],
            ['The numerator here counts people who only tried printing. Look at the overlap for people who also tried weaving.',
              '这个分子数的是只尝试过印花的人。也尝试了编织的人位于重叠区。'],
          ],
        },
        {
          id: 'ig0580-foundation-8-conditional-from-tree',
          number: 14,
          skill: ['Compare one event to the permitted tree paths', '在满足条件的树状图路径中求目标概率'],
          context: 'Two tiles are drawn at random without replacement. Each tile is either moss green or cream. At least one of the two tiles is moss green.',
          figure: mossTree,
          prompt: 'Find the probability that both tiles are moss green, given this information.',
          answer: { type: 'choice', options: [tex`$\dfrac{1}{7}$`, tex`$\dfrac{2}{7}$`,
            tex`$\dfrac{1}{3}$`, tex`$\dfrac{1}{5}$`], correct: 3 },
          marks: 2,
          seconds: 70,
          solution: [
            tex`The both-moss path has probability $\dfrac{3}{7}\times\dfrac{2}{6}=\dfrac{1}{7}$.
The probability of at least one moss tile is $1-\dfrac{4}{7}\times\dfrac{3}{6}=\dfrac{5}{7}$.
Among the permitted paths, the required proportion is $\dfrac{1}{7}\div\dfrac{5}{7}=\dfrac{1}{5}$.`,
            tex`两块都是苔绿色的路径概率为 $\dfrac{3}{7}\times\dfrac{2}{6}=\dfrac{1}{7}$。
至少有一块苔绿色的概率为 $1-\dfrac{4}{7}\times\dfrac{3}{6}=\dfrac{5}{7}$。
在满足条件的路径中，目标路径所占比例为 $\dfrac{1}{7}\div\dfrac{5}{7}=\dfrac{1}{5}$。`,
          ],
          solutionFigure: { ...mossTree, highlightPaths: [[0, 0], [0, 1], [1, 0]] },
          retry: ['Find the probability of both moss tiles and the total probability of all paths with a moss tile. Compare these two probabilities.',
            '分别求两块均为苔绿色的概率，以及至少有一块苔绿色的所有路径的概率之和，再求占比。'],
          optionRetry: [
            ['This is the probability of both moss tiles before using the information. Divide it by the total probability of the permitted paths.',
              '这是使用条件前两块均为苔绿色的概率。还要除以满足条件的路径概率之和。'],
            ['This is the probability of a mixed-colour path. The required path ends with both tiles moss green.',
              '这是某条两色混合路径的概率。目标路径要两块都是苔绿色。'],
            ['Three paths are allowed, but their probabilities differ. Use the sum of their probabilities rather than the number of paths.',
              '虽然有三条符合条件的路径，它们的概率不同。用概率之和，不直接用路径条数。'],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-8-conditional-from-table',
          number: 15,
          skill: ['Find a conditional probability from a two-way table', '从双向表求条件概率'],
          context: 'The table shows when parcels arrived and whether they were delivered on a weekday or at the weekend.',
          figure: {
            type: 'statistics-frequency-table',
            headers: [['Delivery day', '送达日期'], ['Early', '提前'], ['Late', '迟到'], ['Total', '合计']],
            rows: [['Weekday', '6', '14', '20'], ['Weekend', '9', '11', '20'], ['Total', '15', '25', '40']],
          },
          prompt: 'A late parcel is chosen at random. Find the probability that it was delivered at the weekend.',
          answer: { type: 'exact', expected: '11/25', acceptPercent: true },
          marks: 2,
          seconds: 55,
          solution: [
            tex`Read the Late column. There are $25$ late parcels in total.
Of these, $11$ were delivered at the weekend, so the probability is $\dfrac{11}{25}$.`,
            tex`看「迟到」这一列，共有 $25$ 件迟到包裹。
其中 $11$ 件在周末送达，因此概率为 $\dfrac{11}{25}$。`,
          ],
          retry: ['Use all late parcels for the total. Then read the cell where late and weekend meet.',
            '分母取所有迟到包裹，再读出「迟到」列与「周末」行交叉处的数值。'],
        },
      ],
    },
  ],
}
