import type { FoundationChapter } from './types.ts'

const tex = String.raw

export const s1Chapter4: FoundationChapter = {
  number: 4,
  title: ['Probability', '概率'],
  sections: [
    {
      id: 'experiments-and-outcomes',
      title: ['Experiments, events and outcomes', '试验、事件与结果'],
      questions: [
        {
          id: 's1-foundation-4-equally-likely-ordered-pairs',
          number: 1,
          skill: ['Count equally likely ordered pairs', '统计等可能的有序数对'],
          context: tex`One spinner can show $1$, $2$ or $3$. Another can show $1$, $2$, $3$ or $4$. Both are spun once. Each possible pair of scores is equally likely.`,
          prompt: tex`Find the probability that the two scores add to $5$.`,
          answer: {
            type: 'choice',
            options: [tex`$\dfrac{1}{6}$`, tex`$\dfrac{1}{4}$`, tex`$\dfrac{1}{12}$`, tex`$\dfrac{1}{3}$`],
            correct: 1,
          },
          marks: 2,
          seconds: 60,
          solution: [
            tex`There are $3\times4=12$ equally likely pairs of scores.
Writing the first spinner's score first, the pairs that add to $5$ are $(1,4)$, $(2,3)$ and $(3,2)$.
The probability is $\dfrac{3}{12}=\dfrac{1}{4}$.`,
            tex`共有 $3\times4=12$ 个等可能的结果。
把第一个转盘的分数写在前面，总分为 $5$ 的数对是 $(1,4)$、$(2,3)$ 和 $(3,2)$。
所求概率为 $\dfrac{3}{12}=\dfrac{1}{4}$。`,
          ],
          retry: [
            'Count the pairs of spinner scores. For each first score, find the second score that would make the required total.',
            '按两个转盘的分数统计数对。依次固定第一个分数，找出能凑出所需总分的第二个分数。',
          ],
          optionRetry: [
            ['There are six possible totals. Different totals can come from different numbers of pairs, so use the equally likely pairs.',
              '有六种可能的总分。不同的总分可以对应不同数量的数对，所以要按等可能的数对来数。'],
            null,
            ['This is the probability of one specified pair. Look for every pair that makes the required total.',
              '这是单个指定数对的概率。请找齐所有能凑出所需总分的数对。'],
            [tex`Check that the first entry of each pair is possible on the first spinner. Can it show $4$?`,
              tex`检查每个数对的第一个数能否由第一个转盘转出。它能转出 $4$ 吗？`],
          ],
        },
        {
          id: 's1-foundation-4-complement-of-at-least-one',
          number: 2,
          skill: ['Identify the complement of an “at least one” event', '识别「至少一个」事件的补事件'],
          context: tex`Two parcels are inspected. Event $A$ is that at least one parcel has a damaged label.`,
          prompt: tex`What is the complement of $A$?`,
          answer: {
            type: 'choice',
            options: ['Exactly one parcel has a damaged label.', 'Both parcels have damaged labels.',
              'At least one parcel has an undamaged label.', 'Neither parcel has a damaged label.'],
            correct: 3,
          },
          marks: 1,
          seconds: 35,
          solution: [
            tex`Let $d$ be the number of parcels with damaged labels. Event $A$ consists of $d=1$ or $d=2$.
Its complement is $d=0$, so neither parcel has a damaged label.`,
            tex`设 $d$ 为标签破损的包裹数。事件 $A$ 包含 $d=1$ 或 $d=2$。
其补事件为 $d=0$，即两个包裹的标签都未破损。`,
          ],
          retry: ['List the three possible counts of damaged labels and keep the count excluded by the event.',
            '列出标签破损数量的三种可能，再留下原事件未包含的数量。'],
          optionRetry: [
            ['Exactly one damaged label already satisfies “at least one”. Which count makes the original event false?',
              '恰有一个破损标签已经满足「至少一个」。哪种数量会使原事件不成立？'],
            ['Two damaged labels also satisfy “at least one”. Test the possible count zero.',
              '两个标签都破损也满足「至少一个」。试试破损数量为零的情形。'],
            ['One damaged and one undamaged label satisfies this option and the original event. The complement cannot contain such an outcome.',
              '一个标签破损、另一个未破损，同时满足这个选项与原事件。补事件不能包含这种结果。'],
            null,
          ],
        },
        {
          id: 's1-foundation-4-expected-count-from-probability',
          number: 3,
          skill: ['Find an expected number of occurrences', '求预期发生次数'],
          context: tex`A random generator shows a circle with probability $\dfrac{5}{18}$ on each run. The generator is run $126$ times.`,
          prompt: 'Find the expected number of runs that show a circle.',
          answer: { type: 'number', expected: 35 },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Multiply the number of runs by the probability of a circle on one run.
The expected number is $126\times\dfrac{5}{18}=35$. The recorded count may vary.`,
            tex`用试验次数乘以单次出现圆形的概率。
预期次数为 $126\times\dfrac{5}{18}=35$。实际记录的次数可能不同。`,
          ],
          retry: ['Apply the probability for one run to the total number of runs.',
            '把单次试验的概率应用到全部试验次数。'],
        },
      ],
    },
    {
      id: 'mutually-exclusive-events',
      title: ['Mutually exclusive events and Venn regions', '互斥事件与韦恩图区域'],
      questions: [
        {
          id: 's1-foundation-4-mutually-exclusive-condition',
          number: 4,
          skill: ['Recognise the condition for mutually exclusive events', '识别事件互斥的条件'],
          context: tex`In a trial, events $M$ and $T$ both have positive probabilities. They are mutually exclusive.`,
          prompt: 'Which statement must be true?',
          answer: {
            type: 'choice',
            options: [tex`$P(M\cap T)=0$`, tex`$P(M)+P(T)=1$`, tex`$P(M)=P(T)$`, tex`$P(M\cup T)=0$`],
            correct: 0,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Mutually exclusive events cannot occur together. The intersection $M\cap T$ is empty.
Therefore $P(M\cap T)=0$.`,
            tex`互斥事件不可能同时发生，交集 $M\cap T$ 为空集。
因此 $P(M\cap T)=0$。`,
          ],
          retry: ['Think about the region of a Venn diagram that would represent the two events occurring together.',
            '想一想韦恩图中代表两个事件同时发生的是哪个区域。'],
          optionRetry: [
            null,
            ['They may leave other outcomes outside both events. Mutual exclusivity only prevents an overlap.',
              '两个事件外仍可能有其他结果。互斥只说明两事件没有重叠。'],
            ['The events can have different probabilities. Consider the probability of their overlap.',
              '两个事件的概率可以不同。请考虑两事件重叠部分的概率。'],
            [tex`The union includes every outcome in either event. Since $P(M)>0$, the union has positive probability.`,
              tex`并集包含两个事件中任意一个发生的结果。由于 $P(M)>0$，并集的概率也为正。`],
          ],
        },
        {
          id: 's1-foundation-4-union-from-disjoint-regions',
          number: 5,
          skill: ['Use disjoint Venn regions to find a union probability', '用互斥的韦恩图区域求并集概率'],
          context: tex`The Venn diagram shows whether $40$ museum visitors visited galleries $A$ and $B$. One visitor is selected at random.`,
          figure: { type: 'statistics-venn', events: ['A', 'B'], counts: [11, 5, 14, 10] },
          prompt: 'Find the probability that this visitor visits at least one of the two galleries.',
          answer: {
            type: 'choice',
            options: [tex`$\dfrac{5}{8}$`, tex`$\dfrac{7}{8}$`, tex`$\dfrac{3}{4}$`, tex`$\dfrac{1}{4}$`],
            correct: 2,
          },
          marks: 2,
          seconds: 50,
          solution: [
            tex`The three disjoint regions are only $A$, only $B$, and both.
Their counts give $11+14+5=30$ visitors. The probability is $\dfrac{30}{40}=\dfrac{3}{4}$.`,
            tex`把目标人群分成三个互斥区域，只参观 $A$、只参观 $B$、两个都参观。
三部分共有 $11+14+5=30$ 人。概率为 $\dfrac{30}{40}=\dfrac{3}{4}$。`,
          ],
          retry: ['Include each region where at least one gallery is visited. Count each visitor only once.',
            '计入至少参观一个展厅的所有区域，每位访客只计一次。'],
          optionRetry: [
            ['This includes only the visitors who choose exactly one gallery. The visitors to both galleries also qualify.',
              '这只计入恰好参观一个展厅的人。两个都参观的人也满足题意。'],
            ['Adding the two individual gallery totals counts visitors to both galleries twice.',
              '把两个展厅的人数直接相加，会把两个都参观的人计算两次。'],
            null,
            ['This is the fraction who visit neither gallery. The question asks for the complementary group.',
              '这是两个展厅都未参观的人所占比例。题目问它的补集。'],
          ],
        },
        {
          id: 's1-foundation-4-exactly-two-of-three',
          number: 6,
          skill: ['Separate the pair-only regions from the triple intersection', '区分只属于两组的区域与三组交集'],
          context: tex`In a survey of $50$ students, $A$, $B$ and $C$ are the sets who attend three different clubs. The numbers in $A\cap B$, $A\cap C$ and $B\cap C$ are $9$, $12$ and $8$ respectively. These counts include those who attend all three clubs. There are $4$ students in $A\cap B\cap C$.`,
          prompt: 'A student is selected at random. Find the probability that this student attends exactly two clubs.',
          answer: { type: 'exact', expected: '17/50' },
          marks: 2,
          seconds: 70,
          solution: [
            tex`Each pair intersection includes the $4$ students who attend all three. The pair-only counts are $9-4=5$, $12-4=8$ and $8-4=4$.
These three regions are disjoint. Exactly two clubs means $5+8+4=17$ students, so the probability is $\dfrac{17}{50}$.`,
            tex`每个两组交集都包含参加全部三个社团的 $4$ 人。只参加对应两个社团的人数分别为 $9-4=5$、$12-4=8$ 和 $8-4=4$。
三个区域互斥。恰参加两个社团的共有 $5+8+4=17$ 人，所以所求概率为 $\dfrac{17}{50}$。`,
          ],
          retry: ['Check how many times a member of all three clubs appears in the three given pair counts.',
            '检查参加全部三个社团的人，在题目给出的三个两组交集中一共出现了几次。'],
        },
      ],
    },
    {
      id: 'independent-events',
      title: ['Independent experiments and events', '独立试验与独立事件'],
      questions: [
        {
          id: 's1-foundation-4-independent-branch-probability',
          number: 7,
          skill: ['Keep the same branch probability after an independent trial', '独立试验后保持后续分支的概率'],
          context: tex`A model treats the outcomes of two sensors as independent. The first detects a pulse with probability $\dfrac{2}{3}$ and the second detects it with probability $\dfrac{3}{5}$.`,
          prompt: 'Given that the first sensor fails to detect the pulse, what is the probability that the second detects it?',
          answer: {
            type: 'choice',
            options: [tex`$\dfrac{1}{5}$`, tex`$\dfrac{3}{5}$`, tex`$\dfrac{2}{5}$`, tex`$\dfrac{2}{3}$`],
            correct: 1,
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`In this independent model, the first outcome does not change the second sensor's detection probability.
The tree branch for detection by the second sensor has probability $\dfrac{3}{5}$ even after a miss by the first.`,
            tex`在这个独立模型中，第一个传感器的结果不改变第二个传感器检出脉冲的概率。
即使第一个未检出，树图上第二个检出脉冲的分支概率仍为 $\dfrac{3}{5}$。`,
          ],
          retry: ['The first result is already given. Decide whether independence lets it change the probability on the second branch.',
            '第一个结果已经给定。判断在独立的条件下，它会不会改变第二个分支的概率。'],
          optionRetry: [
            ['Multiplying both branch probabilities gives the joint probability. The first outcome is already given in this question.',
              '把两个分支概率相乘得到联合概率。本题已经给定第一个结果。'],
            null,
            ['This is the second sensor’s probability of missing the pulse. The question asks for detection.',
              '这是第二个传感器未检出的概率。题目问的是检出的概率。'],
            ['This probability describes the first sensor. Use the detection probability of the second sensor.',
              '这个概率属于第一个传感器。请取第二个传感器的检出概率。'],
          ],
        },
        {
          id: 's1-foundation-4-test-independence-from-probabilities',
          number: 8,
          skill: ['Check independence using the intersection probability', '用交集概率检验事件是否独立'],
          context: tex`Events $A$ and $B$ have probabilities $P(A)=\dfrac{1}{3}$, $P(B)=\dfrac{3}{8}$ and $P(A\cap B)=\dfrac{1}{8}$.`,
          prompt: 'Which statement correctly determines whether the events are independent?',
          answer: {
            type: 'choice',
            options: [
              tex`They are dependent because $P(A\cap B)>0$.`,
              tex`They are independent because $P(A)+P(B)<1$.`,
              tex`They are dependent because $P(A)\ne P(B)$.`,
              tex`They are independent because $P(A\cap B)=P(A)P(B)$.`,
            ],
            correct: 3,
          },
          marks: 2,
          seconds: 55,
          solution: [
            tex`$P(A)P(B)=\dfrac{1}{3}\times\dfrac{3}{8}=\dfrac{1}{8}$.
This equals $P(A\cap B)$, so $A$ and $B$ are independent.`,
            tex`$P(A)P(B)=\dfrac{1}{3}\times\dfrac{3}{8}=\dfrac{1}{8}$。
它等于 $P(A\cap B)$，所以 $A$ 与 $B$ 独立。`,
          ],
          retry: ['Multiply the two individual probabilities. Compare the result with the probability that both events occur.',
            '把两个事件各自的概率相乘，再与两者同时发生的概率比较。'],
          optionRetry: [
            ['Independent events with positive probabilities can overlap. Compare the overlap with the product.',
              '两个概率为正的独立事件可以重叠。请将重叠部分的概率与两概率的乘积比较。'],
            ['The sum alone does not check independence. Compare the intersection with the product.',
              '只看两概率之和无法检验独立性。请比较交集概率与两概率的乘积。'],
            ['Independent events can have different probabilities. Use the probability of both occurring.',
              '独立事件各自的概率可以不同。请利用两事件同时发生的概率。'],
            null,
          ],
        },
        {
          id: 's1-foundation-4-exactly-one-independent-success',
          number: 9,
          skill: ['Find a probability by adding two disjoint paths', '将两条互斥路径的概率相加'],
          context: tex`Two competitors attempt separate puzzles. The first solves their puzzle with probability $\dfrac{5}{6}$ and the second with probability $\dfrac{3}{4}$. Their outcomes are independent.`,
          prompt: 'Find the probability that exactly one competitor solves their puzzle.',
          answer: { type: 'exact', expected: '1/3' },
          marks: 3,
          seconds: 75,
          solution: [
            tex`One possible path is that the first competitor solves their puzzle and the second does not. Its probability is $\dfrac{5}{6}\times\dfrac{1}{4}=\dfrac{5}{24}$.
The other path has probability $\dfrac{1}{6}\times\dfrac{3}{4}=\dfrac{3}{24}$.
The paths are mutually exclusive. Add their probabilities to get $\dfrac{5}{24}+\dfrac{3}{24}=\dfrac{1}{3}$.`,
            tex`一条路径是第一位解出、第二位未解出，其概率为 $\dfrac{5}{6}\times\dfrac{1}{4}=\dfrac{5}{24}$。
另一条路径的概率为 $\dfrac{1}{6}\times\dfrac{3}{4}=\dfrac{3}{24}$。
两条路径互斥，概率相加得到 $\dfrac{5}{24}+\dfrac{3}{24}=\dfrac{1}{3}$。`,
          ],
          retry: ['List both ways for exactly one competitor to solve their puzzle. Multiply within each path and add the path probabilities.',
            '列出恰有一人解出的两种可能。每条路径内相乘，再把两条路径的概率相加。'],
        },
      ],
    },
  ],
}
