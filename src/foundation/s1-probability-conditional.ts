import type { FoundationSection, StatisticsFigure } from './types.ts'

const tex = String.raw
type ProbabilityTree = Extract<StatisticsFigure, { type: 'statistics-probability-tree' }>

export const s1ProbabilityConditionalSection: FoundationSection = {
  id: 'conditional-probability',
  title: ['Conditioning groups and conditional probability', '条件群体与条件概率'],
  questions: [
    {
      id: 's1-foundation-4-conditional-choose-denominator',
      number: 10,
      skill: ['Identify the denominator of a conditional probability', '确定条件概率的分母'],
      context: tex`A survey of $50$ cyclists found that $34$ cycle to work, $27$ own a helmet and $19$ do both. One cyclist is selected at random.`,
      prompt: 'Which group gives the denominator when finding the probability that the cyclist owns a helmet, given that they cycle to work?',
      answer: {
        type: 'choice',
        options: ['The cyclists who own a helmet', 'The cyclists who cycle to work',
          'All cyclists in the survey', 'The cyclists who do both'],
        correct: 1,
      },
      marks: 1,
      seconds: 45,
      solution: [
        tex`Let $C$ be the event that the cyclist cycles to work and $H$ the event that they own a helmet.
In $P(H\mid C)$, the condition is cycling to work. The denominator is the number in $C$, which is $34$.`,
        tex`设 $C$ 表示骑车上班，$H$ 表示拥有头盔。
$P(H\mid C)$ 给定的条件是骑车上班。分母取 $C$ 中的人数，即 $34$。`,
      ],
      retry: ['Read the group identified by “given that”. That group sets the denominator.',
        '先读出「已知」所限定的群体。分母取这个群体的人数。'],
      optionRetry: [
        ['Helmet ownership is the event whose probability is requested. Read the information that is already given about the cyclist.',
          '拥有头盔是要求概率的事件。请读出题目已经给定的骑车者特征。'],
        null,
        ['The condition restricts the cyclists you can count. Find the group that satisfies it.',
          '题给条件缩小了可选范围。请找出满足该条件的人群。'],
        ['The overlap satisfies both requirements. The denominator includes everyone who meets the given condition.',
          '交集中的人同时满足两个要求。分母要计入所有满足题给条件的人。'],
      ],
    },
    {
      id: 's1-foundation-4-conditional-update-without-replacement',
      number: 11,
      skill: ['Update the selection pool after a known draw', '按已知的第一次抽取更新剩余选取范围'],
      context: tex`A box contains $6$ blue labels and $9$ white labels. Two labels are drawn at random without replacement. The first label is blue.`,
      prompt: 'Find the probability that the second label is white.',
      answer: {
        type: 'choice',
        options: [tex`$\dfrac{9}{15}$`, tex`$\dfrac{8}{14}$`, tex`$\dfrac{5}{14}$`, tex`$\dfrac{9}{14}$`],
        correct: 3,
      },
      marks: 1,
      seconds: 45,
      solution: [
        tex`One blue label has been removed. There are $5$ blue labels and $9$ white labels left, a total of $14$.
The probability of choosing a white label at the second draw is $\dfrac{9}{14}$.`,
        tex`第一次已经取走一个蓝色标签。剩下 $5$ 个蓝色标签和 $9$ 个白色标签，共 $14$ 个。
第二次抽到白色标签的概率为 $\dfrac{9}{14}$。`,
      ],
      retry: ['Remove the first blue label, then count the remaining white labels and the remaining total.',
        '先去掉第一个蓝色标签，再数剩余的白色标签个数及标签总数。'],
      optionRetry: [
        ['The first label was kept out of the box. Reduce the total before calculating the second probability.',
          '第一个标签没有放回。求第二次概率前，要减少总数。'],
        ['You reduced the total. Check the colour of the removed label before adjusting the count of white labels.',
          '总数已经减一。调整白色标签个数之前，请核对第一次取走的颜色。'],
        ['This gives the probability that the second label is blue. Use the count of remaining white labels.',
          '这是第二次抽到蓝色标签的概率。请改用剩余白色标签的个数。'],
        null,
      ],
    },
    {
      id: 's1-foundation-4-conditional-from-venn-region',
      number: 12,
      skill: ['Calculate a conditional probability from Venn regions', '利用韦恩图区域求条件概率'],
      context: tex`A visitor to a library is selected at random. Set $A$ contains the visitors who borrowed a book. Set $B$ contains the visitors who reserved a desk.`,
      figure: { type: 'statistics-venn', events: ['A', 'B'], counts: [13, 8, 17, 12] },
      prompt: 'Find the probability that the visitor reserved a desk, given that they borrowed a book.',
      answer: { type: 'exact', expected: '8/21' },
      marks: 2,
      seconds: 55,
      solution: [
        tex`The condition restricts the sample to set $A$, which contains $13+8=21$ visitors.
Of those visitors, the $8$ in the intersection $A\cap B$ reserved a desk.
The required probability is $P(B\mid A)=\dfrac{8}{21}$.`,
        tex`条件将范围限定在集合 $A$，其中有 $13+8=21$ 名访客。
这些访客中，位于交集 $A\cap B$ 的 $8$ 人预约了座位。
所求概率为 $P(B\mid A)=\dfrac{8}{21}$。`,
      ],
      retry: ['Identify the whole book-borrowing set. Count the desk reservations within that set.',
        '先找出所有借书的访客，再数其中预约座位的人。'],
    },
  ],
}

const tileTree: ProbabilityTree = {
  type: 'statistics-probability-tree',
  label: ['First and second tiles', '第一次和第二次抽取的瓷砖'],
  first: [
    { outcome: ['Slate', '灰色'], probability: tex`\frac{7}{10}`, next: [
      { outcome: ['Slate', '灰色'], probability: tex`\frac{6}{9}` },
      { outcome: ['Cream', '米色'], probability: tex`\frac{3}{9}` },
    ] },
    { outcome: ['Cream', '米色'], probability: tex`\frac{3}{10}`, next: [
      { outcome: ['Slate', '灰色'], probability: tex`\frac{7}{9}` },
      { outcome: ['Cream', '米色'], probability: tex`\frac{2}{9}` },
    ] },
  ],
}

const parcelTree: ProbabilityTree = {
  type: 'statistics-probability-tree',
  label: ['Parcel destination and label check', '包裹去向与标签检查'],
  first: [
    { outcome: ['Local', '本地'], probability: tex`\frac{3}{8}`, next: [
      { outcome: ['Pass', '通过'], probability: tex`\frac{4}{5}` },
      { outcome: ['Fail', '未通过'], probability: tex`\frac{1}{5}` },
    ] },
    { outcome: ['Overseas', '海外'], probability: tex`\frac{5}{8}`, next: [
      { outcome: ['Pass', '通过'], probability: tex`\frac{4}{7}` },
      { outcome: ['Fail', '未通过'], probability: tex`\frac{3}{7}` },
    ] },
  ],
}

const badgeTree: ProbabilityTree = {
  type: 'statistics-probability-tree',
  label: ['First and second badges', '第一次和第二次抽取的徽章'],
  first: [
    { outcome: ['Gold', '金色'], probability: tex`\frac{4}{10}`, next: [
      { outcome: ['Gold', '金色'], probability: tex`\frac{3}{9}` },
      { outcome: ['Silver', '银色'], probability: tex`\frac{6}{9}` },
    ] },
    { outcome: ['Silver', '银色'], probability: tex`\frac{6}{10}`, next: [
      { outcome: ['Gold', '金色'], probability: tex`\frac{4}{9}` },
      { outcome: ['Silver', '银色'], probability: tex`\frac{5}{9}` },
    ] },
  ],
}

export const s1ProbabilityTreeSection: FoundationSection = {
  id: 'dependent-probability-trees',
  title: ['Dependent selections and probability tree paths', '相依选取与树状图路径'],
  questions: [
    {
      id: 's1-foundation-4-tree-multiply-along-one-path',
      number: 13,
      skill: ['Multiply the probabilities along a dependent path', '在一条相依路径上相乘'],
      context: 'Two tiles are drawn at random from a container without replacement. The probability tree shows their colours.',
      figure: tileTree,
      solutionFigure: { ...tileTree, highlightPaths: [[0, 0]] },
      prompt: 'Which expression gives the probability that both tiles are slate coloured?',
      answer: {
        type: 'choice',
        options: [tex`$\dfrac{7}{10}\times\dfrac{7}{10}$`, tex`$\dfrac{7}{10}+\dfrac{6}{9}$`,
          tex`$\dfrac{7}{10}\times\dfrac{6}{9}$`, tex`$\dfrac{6}{9}$`],
        correct: 2,
      },
      marks: 1,
      seconds: 50,
      solution: [
        tex`Follow the Slate branch on the first draw and the Slate branch that follows it.
Multiply the probabilities along this path to get $\dfrac{7}{10}\times\dfrac{6}{9}=\dfrac{7}{15}$.`,
        tex`第一次沿灰色分支，再沿接在它后面的灰色分支。
将这条路径上的概率相乘，得到 $\dfrac{7}{10}\times\dfrac{6}{9}=\dfrac{7}{15}$。`,
      ],
      retry: ['Trace both slate outcomes in order. Use the probabilities on the two branches you followed.',
        '按顺序沿着两次灰色结果的路径走，取经过的两条分支上的概率。'],
      optionRetry: [
        ['The first tile is kept out. Read the new slate probability after the first slate outcome.',
          '第一块瓷砖没有放回。请读取第一次抽到灰色后更新的灰色概率。'],
        ['These two branches are consecutive steps of a single path. Combine both branch probabilities by multiplication.',
          '这两条分支是一条路径上连续的两步。应把两步的概率相乘。'],
        null,
        ['This is the conditional probability for the second draw. Include the probability of reaching that branch on the first draw.',
          '这是第二次抽取的条件概率。还要计入第一次走到该分支的概率。'],
      ],
    },
    {
      id: 's1-foundation-4-tree-add-all-failure-paths',
      number: 14,
      skill: ['Include every tree path ending in a specified outcome', '计入所有以指定结果结束的树状图路径'],
      context: 'A randomly selected parcel is either local or overseas. It then passes or fails a label check. The tree shows the probabilities.',
      figure: parcelTree,
      solutionFigure: { ...parcelTree, highlightPaths: [[0, 1], [1, 1]] },
      prompt: 'Which expression gives the overall probability that the parcel fails the label check?',
      answer: {
        type: 'choice',
        options: [
          tex`$\dfrac{1}{5}+\dfrac{3}{7}$`,
          tex`$\dfrac{3}{8}\times\dfrac{1}{5}+\dfrac{5}{8}\times\dfrac{3}{7}$`,
          tex`$\dfrac{3}{8}\times\dfrac{1}{5}$`,
          tex`$\dfrac{3}{8}\times\dfrac{4}{5}+\dfrac{5}{8}\times\dfrac{4}{7}$`,
        ],
        correct: 1,
      },
      marks: 2,
      seconds: 65,
      solution: [
        tex`The paths ending in Fail are Local then Fail and Overseas then Fail.
Their probabilities are $\dfrac{3}{8}\times\dfrac{1}{5}$ and $\dfrac{5}{8}\times\dfrac{3}{7}$.
The destinations are mutually exclusive, so add the path probabilities to get $\dfrac{3}{8}\times\dfrac{1}{5}+\dfrac{5}{8}\times\dfrac{3}{7}=\dfrac{12}{35}$.`,
        tex`以未通过结束的路径有两条，本地且未通过、海外且未通过。
它们的概率分别为 $\dfrac{3}{8}\times\dfrac{1}{5}$ 和 $\dfrac{5}{8}\times\dfrac{3}{7}$。
本地和海外互斥，所以将两条路径的概率相加，得到 $\dfrac{3}{8}\times\dfrac{1}{5}+\dfrac{5}{8}\times\dfrac{3}{7}=\dfrac{12}{35}$。`,
      ],
      retry: ['Find both final Fail branches. Trace each one back to the start to get its whole path.',
        '找出两个以未通过结束的分支。分别向前追溯到起点，找全每条路径。'],
      optionRetry: [
        ['These are conditional failure probabilities. Weight each one by the probability of its destination.',
          '这两个是条件概率。每个都要乘以对应去向的概率。'],
        null,
        ['This includes local parcels that fail. Add the probability of the overseas failure path as well.',
          '这一项计入本地且未通过的包裹。还要加上海外且未通过的路径概率。'],
        ['Both paths here end in Pass. Trace the paths ending in Fail.',
          '这两条路径都以通过结束。请找出以未通过结束的路径。'],
      ],
    },
    {
      id: 's1-foundation-4-tree-unlike-badges-without-replacement',
      number: 15,
      skill: ['Find a probability by adding both orders of a dependent selection', '把相依选取的两种顺序的概率相加'],
      context: 'Two badges are drawn at random without replacement. The probability tree shows the possible colours.',
      figure: badgeTree,
      solutionFigure: { ...badgeTree, highlightPaths: [[0, 1], [1, 0]] },
      prompt: 'Find the probability that the two badges are of different colours.',
      answer: { type: 'exact', expected: '8/15' },
      marks: 3,
      seconds: 70,
      solution: [
        tex`The Gold then Silver path has probability $\dfrac{4}{10}\times\dfrac{6}{9}=\dfrac{24}{90}$.
The Silver then Gold path has probability $\dfrac{6}{10}\times\dfrac{4}{9}=\dfrac{24}{90}$.
The paths are mutually exclusive. Their total probability is $\dfrac{48}{90}=\dfrac{8}{15}$.`,
        tex`先金后银的路径概率为 $\dfrac{4}{10}\times\dfrac{6}{9}=\dfrac{24}{90}$。
先银后金的路径概率为 $\dfrac{6}{10}\times\dfrac{4}{9}=\dfrac{24}{90}$。
两条路径互斥，概率相加得到 $\dfrac{48}{90}=\dfrac{8}{15}$。`,
      ],
      retry: ['List both possible orders. Multiply the probabilities along each path, then add the two path probabilities.',
        '列出两种可能的顺序。分别将每条路径上的概率相乘，再将两个路径概率相加。'],
    },
  ],
}
