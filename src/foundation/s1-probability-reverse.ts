import type { FoundationSection, StatisticsFigure } from './types.ts'

const tex = String.raw
type Tree = Extract<StatisticsFigure, { type: 'statistics-probability-tree' }>

const inspectionTree: Tree = {
  type: 'statistics-probability-tree',
  label: ['Production line and inspection outcome', '生产线与检查结果'],
  first: [
    {
      outcome: ['North', '北线'], probability: tex`\frac{3}{5}`,
      next: [
        { outcome: ['Flagged', '标记'], probability: tex`\frac{1}{4}` },
        { outcome: ['Not flagged', '未标记'], probability: tex`\frac{3}{4}` },
      ],
    },
    {
      outcome: ['South', '南线'], probability: tex`\frac{2}{5}`,
      next: [
        { outcome: ['Flagged', '标记'], probability: tex`\frac{1}{8}` },
        { outcome: ['Not flagged', '未标记'], probability: tex`\frac{7}{8}` },
      ],
    },
  ],
}

const packagingTree: Tree = {
  type: 'statistics-probability-tree',
  label: ['Packaging and manual scan outcomes', '包装类型与人工扫描'],
  first: [
    {
      outcome: ['Crate', '箱装'], probability: tex`\frac{2}{7}`,
      next: [
        { outcome: ['Manual scan', '人工扫描'], probability: tex`\frac{3}{8}` },
        { outcome: ['No scan', '免人工扫描'], probability: tex`\frac{5}{8}` },
      ],
    },
    {
      outcome: ['Sleeve', '套装'], probability: tex`\frac{5}{7}`,
      next: [
        { outcome: ['Manual scan', '人工扫描'], probability: tex`\frac{1}{5}` },
        { outcome: ['No scan', '免人工扫描'], probability: tex`\frac{4}{5}` },
      ],
    },
  ],
}

export const s1ReverseConditionalSection: FoundationSection = {
  id: 'reverse-conditional-probability',
  title: ['Reverse conditional probability', '逆向条件概率'],
  questions: [
    {
      id: 's1-foundation-4-reverse-condition-denominator',
      number: 16,
      skill: ['Identify the group given by a condition', '确定条件限定的参考组'],
      context: tex`Seeds were grown under lamp $A$ or lamp $B$. The table shows whether each seed sprouted.`,
      prompt: tex`A seed is selected at random from those that sprouted. What denominator should you use for the probability that it was grown under lamp $A$?`,
      figure: {
        type: 'statistics-frequency-table',
        headers: [['Lamp', '灯'], ['Sprouted', '发芽'], ['Did not sprout', '未发芽']],
        rows: [['$A$', '$6$', '$14$'], ['$B$', '$11$', '$9$']],
      },
      answer: { type: 'choice', options: ['$6$', '$17$', '$20$', '$40$'], correct: 1 },
      marks: 1,
      seconds: 40,
      solution: [
        tex`The selection is restricted to seeds that sprouted.
Both lamps contribute, so the denominator is $6+11=17$.`,
        tex`抽取范围是所有已发芽的种子。
两盏灯下的发芽种子都要计入，因此分母为 $6+11=17$。`,
      ],
      retry: ['Find the whole group available for selection after the stated condition is applied.',
        '先找出满足已知条件、可供抽取的全部种子。'],
      optionRetry: [
        ['This counts seeds satisfying both the condition and the event being asked about. The denominator includes every seed that satisfies the condition.',
          '这个数同时满足已知条件和所求事件。分母应包括所有满足已知条件的种子。'],
        null,
        [tex`This is the total grown under lamp $A$. Which group does the wording restrict the selection to?`,
          tex`这是灯 $A$ 下种子的总数。题目把抽取范围限定在哪一组？`],
        ['This counts all seeds. Read the wording that restricts which seeds can be selected.',
          '这个数包含全部种子。请找出题目中限定抽取范围的文字。'],
      ],
    },
    {
      id: 's1-foundation-4-reverse-production-line-from-tree',
      number: 17,
      skill: ['Use both matching paths in a reverse conditional probability', '用两条满足条件的路径求逆向条件概率'],
      followUpId: 's1-foundation-4-reverse-manual-scan-conditional',
      context: 'Products are made on the North or South line. Some products are flagged for further inspection. The probabilities are shown in the tree.',
      prompt: 'Given that a product is flagged, find the probability that it was made on the North line.',
      figure: inspectionTree,
      solutionFigure: { ...inspectionTree, highlightPaths: [[0, 0], [1, 0]] },
      answer: {
        type: 'choice',
        options: [tex`$\dfrac{1}{4}$`, tex`$\dfrac{3}{20}$`, tex`$\dfrac{3}{4}$`, tex`$\dfrac{1}{5}$`],
        correct: 2,
      },
      marks: 3,
      seconds: 85,
      solution: [
        tex`The North-and-flagged path has probability $\dfrac{3}{5}\times\dfrac{1}{4}=\dfrac{3}{20}$.
The South-and-flagged path has probability $\dfrac{2}{5}\times\dfrac{1}{8}=\dfrac{1}{20}$. The total flagged probability is $\dfrac{3}{20}+\dfrac{1}{20}=\dfrac{1}{5}$.
Divide the North-and-flagged probability by the total flagged probability to get $\dfrac{3}{20}\div\dfrac{1}{5}=\dfrac{3}{4}$.`,
        tex`北线且被标记这条路径的概率为 $\dfrac{3}{5}\times\dfrac{1}{4}=\dfrac{3}{20}$。
南线且被标记这条路径的概率为 $\dfrac{2}{5}\times\dfrac{1}{8}=\dfrac{1}{20}$。被标记的总概率为 $\dfrac{3}{20}+\dfrac{1}{20}=\dfrac{1}{5}$。
用北线且被标记的概率除以被标记的总概率，得 $\dfrac{3}{20}\div\dfrac{1}{5}=\dfrac{3}{4}$。`,
      ],
      retry: ['Find all tree paths that end in a flagged product. Use the North path as a share of their total.',
        '找出所有以被标记产品结束的路径，求北线路径占这些路径总概率的比例。'],
      optionRetry: [
        ['This is the chance of being flagged given North. Check which event the question gives as the condition.',
          '这是已知来自北线时被标记的概率。请核对题目把哪个事件作为条件。'],
        ['This is the joint probability for North and flagged. The question restricts the reference group to flagged products.',
          '这是来自北线且被标记的联合概率。题目把参考组限定为被标记的产品。'],
        null,
        ['This is the total flagged probability. Use the North-and-flagged probability as the numerator.',
          '这是被标记的总概率。分子应取来自北线且被标记的概率。'],
      ],
    },
    {
      id: 's1-foundation-4-reverse-manual-scan-conditional',
      number: 18,
      skill: ['Calculate a reverse conditional probability from a tree', '从树状图计算逆向条件概率'],
      context: 'A delivery company uses crates and sleeves for its parcels. Some parcels are sent for a manual scan on arrival. The tree gives the probabilities.',
      prompt: 'Given that a parcel is sent for a manual scan, find the probability that it was packed in a crate.',
      figure: packagingTree,
      solutionFigure: { ...packagingTree, highlightPaths: [[0, 0], [1, 0]] },
      answer: { type: 'exact', expected: '3/7' },
      marks: 3,
      seconds: 90,
      solution: [
        tex`For event $C$ (crate) and event $M$ (manual scan), $P(C\cap M)=\dfrac{2}{7}\times\dfrac{3}{8}=\dfrac{3}{28}$.
The sleeve-and-scan path has probability $\dfrac{5}{7}\times\dfrac{1}{5}=\dfrac{1}{7}$.
The total manual-scan probability is $P(M)=\dfrac{3}{28}+\dfrac{1}{7}=\dfrac{7}{28}$.
Therefore $P(C\mid M)=\dfrac{3}{28}\div\dfrac{7}{28}=\dfrac{3}{7}$.`,
        tex`设 $C$ 为箱装，$M$ 为经过人工扫描。则 $P(C\cap M)=\dfrac{2}{7}\times\dfrac{3}{8}=\dfrac{3}{28}$。
套装且经过人工扫描这条路径的概率为 $\dfrac{5}{7}\times\dfrac{1}{5}=\dfrac{1}{7}$。
人工扫描的总概率为 $P(M)=\dfrac{3}{28}+\dfrac{1}{7}=\dfrac{7}{28}$。
所以 $P(C\mid M)=\dfrac{3}{28}\div\dfrac{7}{28}=\dfrac{3}{7}$。`,
      ],
      retry: ['Keep both paths that end in a manual scan. Divide the crate-and-scan probability by the sum of those two paths.',
        '保留两条以人工扫描结束的路径。用箱装且人工扫描的概率除以这两条路径的概率和。'],
    },
  ],
}
