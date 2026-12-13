import type { FoundationSection } from './types.ts'

const tex = String.raw

export const s1Chapter5LaterSections: readonly FoundationSection[] = [
  {
    id: 'partial-arrangements-and-gaps',
    title: ['Partial arrangements and the gap method', '部分排列与间隙法'],
    questions: [
      {
        id: 's1-foundation-5-count-distinct-role-assignments',
        number: 10,
        skill: ['Count an ordered selection without repeats', '计算不重复的有序选择数'],
        context: 'A workshop chooses a host, a recorder and a timekeeper from eight volunteers. Each person can hold at most one role.',
        prompt: 'How many different assignments of the three roles are possible?',
        answer: { type: 'choice', options: [tex`$56$`, tex`$336$`, tex`$512$`, tex`$6$`], correct: 1 },
        marks: 2,
        seconds: 45,
        solution: [
          tex`The three roles are distinct. There are $8$ choices for host, then $7$ for recorder and $6$ for timekeeper.
The number of assignments is $8\times7\times6=336$.`,
          tex`三个职务各不相同。主持人有 $8$ 种选法，记录员有 $7$ 种，计时员有 $6$ 种。
共有 $8\times7\times6=336$ 种分工。`,
        ],
        retry: ['Fill one named role at a time. A volunteer already assigned a role is no longer available.',
          '按职务逐个选人。每选定一人，下一项职务的候选人就少一名。'],
        optionRetry: [
          ['This counts groups of three. The same three volunteers can switch roles to create different assignments.',
            '这个结果只数了三人小组。同样三个人交换职务，也算不同的分工。'],
          null,
          ['This uses eight choices for every role. Reduce the number of available volunteers after each selection.',
            '这里每个职务都按八人计算。每安排一人，后续可选的人数就要减少。'],
          ['This arranges one fixed group of three. The volunteers themselves have to be selected from eight people.',
            '这个结果只安排了已经选定的三个人。还需要从八位志愿者中选择人员。'],
        ],
      },
      {
        id: 's1-foundation-5-place-compulsory-print',
        number: 11,
        skill: ['Count partial arrangements with one compulsory item', '计算含一个指定对象的部分排列'],
        context: 'A curator fills four positions in a straight row using four of seven distinct prints. One specified print must be displayed.',
        prompt: 'How many arrangements are possible?',
        answer: { type: 'choice', options: [tex`$120$`, tex`$840$`, tex`$480$`, tex`$20$`], correct: 2 },
        marks: 2,
        seconds: 50,
        solution: [
          tex`First choose one of the $4$ positions for the specified print.
Fill the other three positions with different prints from the remaining six. This gives $4\times6\times5\times4=480$ arrangements.`,
          tex`先从 $4$ 个位置中为指定画作选一个位置。
再从剩余六幅画中依次选出不同的画填入其余三个位置，共 $4\times6\times5\times4=480$ 种排列。`,
        ],
        retry: ['Choose where to place the compulsory print before filling the other positions.',
          '先确定指定画作放在哪个位置，再填其余的空位。'],
        optionRetry: [
          ['This fills the three other positions for one fixed position of the specified print. Include all its possible positions.',
            '这个结果只对应指定画作固定在一个位置的情况。请计入它可以放置的所有位置。'],
          ['This fills all four positions from seven prints without requiring a particular print. Place the compulsory print first.',
            '这样从七幅画里直接选四幅，有些排列不会出现指定画作。先放指定的画作。'],
          null,
          ['This selects three of the remaining prints without assigning positions. Both the order and the compulsory print’s position matter.',
            '这里仅从剩余画作中选了三幅。这个问题还要考虑排列次序，以及指定画作的摆放位置。'],
        ],
      },
      {
        id: 's1-foundation-5-distinct-cards-in-distinct-gaps',
        number: 12,
        skill: ['Arrange distinct objects using separate gaps', '用不同间隙排列彼此可区分的对象'],
        context: 'Five distinct blue exhibit cards and three distinct green exhibit cards are placed in a straight row. No two green cards may be adjacent.',
        prompt: 'Find the number of possible arrangements.',
        answer: { type: 'number', expected: 14400 },
        marks: 3,
        seconds: 75,
        solution: [
          tex`Arrange the five blue cards first in $5!$ ways. They create six gaps, including both ends.
In a fixed order of green card names, choose a different gap for each card. There are $6$, then $5$, then $4$ choices.
Therefore the number of arrangements is $5!\times6\times5\times4=14400$.`,
          tex`先排列五张蓝色卡片，有 $5!$ 种方法。它们形成六个间隙，包括两端。
按绿卡的名字固定一个选位顺序，依次给每张卡选不同的间隙，有 $6$、$5$、$4$ 种选法。
所以共有 $5!\times6\times5\times4=14400$ 种排列。`,
        ],
        retry: ['Include the end gaps. After putting one green card in a gap, use a different gap for each remaining green card.',
          '计入行首和行尾的间隙。一个间隙放入绿卡后，其余绿卡必须另选间隙。'],
      },
    ],
  },
  {
    id: 'combinations-and-restricted-selections',
    title: ['Combinations and restricted selections', '组合与受限选择'],
    questions: [
      {
        id: 's1-foundation-5-combine-independent-category-selections',
        number: 13,
        skill: ['Multiply unordered counts for different categories', '将不同类别的无序选法相乘'],
        context: 'A sampler box must contain two different herbal blends chosen from five and three different fruit blends chosen from six. The order of the blends in the box is irrelevant.',
        prompt: 'Which expression gives the number of possible boxes?',
        answer: {
          type: 'choice',
          options: [
            tex`$\binom{11}{5}$`,
            tex`$\binom{5}{2}+\binom{6}{3}$`,
            tex`$(5\times4)(6\times5\times4)$`,
            tex`$\binom{5}{2}\binom{6}{3}$`,
          ],
          correct: 3,
        },
        marks: 1,
        seconds: 40,
        solution: [
          tex`There are $\binom{5}{2}$ unordered herbal selections. Each may be paired with any of the $\binom{6}{3}$ unordered fruit selections.
The number of boxes is $\binom{5}{2}\binom{6}{3}=200$.`,
          tex`草本配方有 $\binom{5}{2}$ 种无序选法，每种都可以搭配 $\binom{6}{3}$ 种水果配方选法。
所以共有 $\binom{5}{2}\binom{6}{3}=200$ 种礼盒。`,
        ],
        retry: ['Treat the required herbal and fruit selections separately. Each box must include both selections.',
          '分别考虑草本配方和水果配方的选法。每个礼盒都要同时装入两类配方。'],
        optionRetry: [
          ['Choosing any five blends could give the wrong number from one category. Keep the two quotas separate.',
            '直接选任意五种可能不满足某一类的数量要求。请按两类规定的数量分别选择。'],
          ['Adding would count choosing one category or the other. Every box has to contain a selection from both.',
            '相加表示只选其中一类。每个礼盒必须同时从两类中各选规定数量。'],
          ['This counts different orders of the same blends separately. The contents are unchanged when the order is swapped.',
            '这个式子把同一组配方的不同次序都计入了。交换次序不会改变礼盒的内容。'],
          null,
        ],
      },
      {
        id: 's1-foundation-5-cases-for-at-least-two',
        number: 14,
        skill: ['List mutually exclusive cases for an at-least restriction', '列全「至少」限制下互斥的情况'],
        context: tex`A committee of four is chosen from four photographers and five translators. The committee must contain at least two photographers. A pair $(p,t)$ gives the numbers of photographers and translators.`,
        prompt: 'Which list contains exactly the possible pairs?',
        answer: {
          type: 'choice',
          options: [
            tex`$(2,2)$ only`,
            tex`$(2,2),\ (3,1)$`,
            tex`$(1,3),\ (2,2),\ (3,1),\ (4,0)$`,
            tex`$(2,2),\ (3,1),\ (4,0)$`,
          ],
          correct: 3,
        },
        marks: 1,
        seconds: 35,
        solution: [
          tex`The number $p$ of photographers can be $2$, $3$ or $4$. In each case $t=4-p$.
The possible pairs are $(2,2)$, $(3,1)$ and $(4,0)$.`,
          tex`摄影师人数 $p$ 可以是 $2$、$3$ 或 $4$，且每种情况下都有 $t=4-p$。
因此可能的数对是 $(2,2)$、$(3,1)$ 和 $(4,0)$。`,
        ],
        retry: ['Start with two photographers and increase their number. The two counts must always add to four.',
          '从两位摄影师开始逐个增加。摄影师和翻译的人数之和必须始终为四。'],
        optionRetry: [
          ['This handles exactly two photographers. There may be more than two.',
            '这个选项只包含恰好两位摄影师的情况。摄影师可以超过两位。'],
          ['Check whether all four members can be photographers. The question does not require a translator.',
            '检查四位委员是否都可以是摄影师。题目没有规定必须有翻译。'],
          ['The pair with one photographer falls below the required minimum.',
            '有一位摄影师的情况不满足至少两人的要求。'],
          null,
        ],
      },
      {
        id: 's1-foundation-5-restricted-digit-multisets',
        number: 15,
        skill: ['Count restricted digit selections with indistinguishable copies', '计算相同数字不可区分时的受限选择数'],
        context: tex`Four digits are selected from $1,1,1,4,4,7,7$. The order is ignored and copies of the same digit are indistinguishable.`,
        prompt: tex`How many different selections contain at least one $7$?`,
        answer: { type: 'number', expected: 6 },
        marks: 3,
        seconds: 75,
        solution: [
          tex`With one $7$, there are three digits left to choose. The number of copies of $4$ can be $0$, $1$ or $2$, and the remaining digits are $1$s. This gives $3$ choices.
With two $7$s, there are two digits left. Again the number of copies of $4$ can be $0$, $1$ or $2$, giving $3$ choices.
The two cases are disjoint, so the total is $3+3=6$.`,
          tex`选一个 $7$ 时还要选三个数字。$4$ 的个数可以是 $0$、$1$ 或 $2$，其余用 $1$ 补足，共 $3$ 种。
选两个 $7$ 时还要选两个数字。$4$ 的个数同样可以是 $0$、$1$ 或 $2$，共 $3$ 种。
两种情况互斥，合计 $3+3=6$ 种。`,
        ],
        retry: ['Separate the cases with one or two sevens. In each case record how many of each digit value are used.',
          '按选一个或两个 $7$ 分类。每种情况下只记录各个数字值选了几个。'],
      },
    ],
  },
  {
    id: 'probability-by-counting',
    title: ['Selection and seating probabilities', '选择与座位概率'],
    questions: [
      {
        id: 's1-foundation-5-unordered-sample-space-count',
        number: 16,
        skill: ['Count equally likely unordered samples', '计算等可能的无序样本数'],
        context: 'Three tiles are drawn together at random from a bag containing seven differently labelled tiles.',
        prompt: 'How many different unordered samples are possible?',
        answer: { type: 'choice', options: [tex`$210$`, tex`$343$`, tex`$35$`, tex`$21$`], correct: 2 },
        marks: 1,
        seconds: 40,
        solution: [
          tex`Each sample is a set of three distinct labels. The number of samples is $\binom{7}{3}=\dfrac{7\times6\times5}{3!}=35$.`,
          tex`每个样本由三个不同的标签组成。样本数为 $\binom{7}{3}=\dfrac{7\times6\times5}{3!}=35$。`,
        ],
        retry: ['The tiles are drawn together. Count sets of three labels.',
          '三块牌是同时抽出的。直接数由三个标签组成的集合。'],
        optionRetry: [
          ['This counts each set of three in all six possible orders. Each set is only one sample here.',
            '这个结果给每组三块牌数了六种次序。本题中同一组牌只算一个样本。'],
          ['Using seven choices three times allows a tile to be selected more than once and also records the order.',
            '连续三次按七种选择计算，会允许重复抽到同一块牌，也会记录抽取次序。'],
          null,
          ['This counts pairs of tiles. The required samples contain three tiles each.',
            '这个结果数的是两块牌的组合。本题每个样本包含三块牌。'],
        ],
      },
      {
        id: 's1-foundation-5-exactly-two-in-an-unordered-sample',
        number: 17,
        skill: ['Use consistent unordered counts for a selection probability', '用一致的无序计数计算选择概率'],
        context: 'A box contains four dark stones and five light stones. All nine stones are individually distinguishable. Three stones are selected together at random.',
        prompt: 'Find the probability that exactly two selected stones are dark.',
        answer: {
          type: 'choice',
          options: [tex`$\dfrac{1}{14}$`, tex`$\dfrac{5}{14}$`, tex`$\dfrac{5}{84}$`, tex`$\dfrac{10}{21}$`],
          correct: 1,
        },
        marks: 2,
        seconds: 55,
        solution: [
          tex`The number of unordered samples is $\binom{9}{3}=84$.
Choose two dark stones and one light stone in $\binom{4}{2}\binom{5}{1}=30$ ways.
The probability is $\dfrac{30}{84}=\dfrac{5}{14}$.`,
          tex`无序样本共有 $\binom{9}{3}=84$ 个。
选两颗深色石子和一颗浅色石子有 $\binom{4}{2}\binom{5}{1}=30$ 种方法。
所求概率为 $\dfrac{30}{84}=\dfrac{5}{14}$。`,
        ],
        retry: ['Count the complete three-stone selections in the numerator and the denominator. Ignore order in both.',
          '分子和分母都要数出完整的三颗石子选择，并且都不计次序。'],
        optionRetry: [
          ['The numerator also needs to account for which light stone is selected.',
            '分子还要计入第三颗是哪颗浅色石子。'],
          null,
          ['The favourable count is unordered, but this denominator counts ordered draws. Use the same convention for both.',
            '有利样本按无序计算，而这里的分母按有序抽取计算。分子和分母应采用同一种计数方式。'],
          ['This counts samples with one dark stone and two light stones. Reread which colour should occur twice.',
            '这个结果对应一颗深色和两颗浅色。再确认哪种颜色需要正好选中两颗。'],
        ],
      },
      {
        id: 's1-foundation-5-adjacent-seats-given-same-row',
        number: 18,
        skill: ['Use the given condition to count the seating sample space', '按给定条件确定座位样本空间'],
        context: 'A hall has one straight row of five seats and one of four. Two named students are assigned different seats uniformly at random.',
        prompt: 'Given that the students sit in the same row, find the probability that their seats are next to each other.',
        answer: { type: 'exact', expected: '7/16' },
        marks: 3,
        seconds: 85,
        solution: [
          tex`Each unordered pair of seats allows the same two assignments of the named students, so count unordered pairs.
Within one row there are $\binom{5}{2}+\binom{4}{2}=16$ pairs.
The adjacent pairs in the two rows number $4+3=7$. The conditional probability is $\dfrac{7}{16}$.`,
          tex`每一对座位都可以让两名学生以两种方式入座，所以可按无序座位对计数。
同一排的座位对共有 $\binom{5}{2}+\binom{4}{2}=16$ 对。
两排的相邻座位共有 $4+3=7$ 对，所求条件概率为 $\dfrac{7}{16}$。`,
        ],
        retry: ['In the denominator, count only pairs that satisfy the same-row condition. Count pairs within each row separately.',
          '分母只计入满足同排条件的座位对。先分别数出每一排中的座位对。'],
      },
    ],
  },
]
