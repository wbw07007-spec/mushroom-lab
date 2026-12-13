import type { FoundationCheck } from './types'

const tex = String.raw

export const checks4to6: readonly FoundationCheck[] = [
  {
    chapter: 4,
    title: ['Radians and sector perimeter', '弧度与扇形周长'],
    questions: [
      {
        id: 'p1-foundation-4-check-degrees-to-radians',
        number: 16,
        skill: ['Choose the radian measure of an angle', '辨认角的弧度数'],
        prompt: tex`Which is $150^\circ$ in radians?`,
        answer: {
          type: 'choice',
          options: [tex`$\dfrac{\pi}{6}$`, tex`$\dfrac{5\pi}{12}$`, tex`$\dfrac{5\pi}{6}$`, tex`$\dfrac{6\pi}{5}$`],
          correct: 2,
        },
        optionRetry: [
          [
            tex`$\dfrac{\pi}{6}$ gives the angle left over from a half-turn. Convert the full $150^\circ$.`,
            tex`$\dfrac{\pi}{6}$ 对应它与半周角的差。应把整个 $150^\circ$ 换成弧度。`,
          ],
          [
            tex`A full turn is $360^\circ$ and also $2\pi$ radians. Check the factor you used for the full turn.`,
            tex`一周是 $360^\circ$，也等于 $2\pi$ 弧度。检查换算时一周对应的弧度数。`,
          ],
          null,
          [
            tex`$150^\circ$ is less than a half-turn. Check which angle should be in the numerator of the conversion fraction.`,
            tex`$150^\circ$ 小于半周角。检查换算分数中哪个角应该放在分子。`,
          ],
        ],
        marks: 1,
        seconds: 35,
        solution: [
          tex`Since $180^\circ=\pi$ radians, $150^\circ$ is $\dfrac{150}{180}\pi=\dfrac{5\pi}{6}$ radians.`,
          tex`因为 $180^\circ=\pi$ 弧度，$150^\circ$ 对应 $\dfrac{150}{180}\pi=\dfrac{5\pi}{6}$ 弧度。`,
        ],
        retry: [
          tex`Use the fraction of a half-turn represented by $150^\circ$.`,
          tex`先求 $150^\circ$ 占半周角的几分之几。`,
        ],
      },
      {
        id: 'p1-foundation-4-check-sector-boundary',
        number: 17,
        skill: ['Identify all the lengths in a sector perimeter', '辨认扇形周长包含的各段长度'],
        context: tex`The shaded sector has radius $8\,\mathrm{cm}$ and central angle $\dfrac{\pi}{3}$ radians.`,
        prompt: 'Which expression gives the perimeter of the shaded sector, in centimetres?',
        figure: { type: 'circle', centralAngle: Math.PI / 3, highlight: 'minor-sector', radius: '8 cm', angle: 'π/3' },
        answer: {
          type: 'choice',
          options: [
            tex`$\dfrac{8\pi}{3}$`,
            tex`$16+\dfrac{8\pi}{3}$`,
            tex`$16+\dfrac{32\pi}{3}$`,
            tex`$8+\dfrac{8\pi}{3}$`,
          ],
          correct: 1,
        },
        optionRetry: [
          [
            'This is the length of the curved edge. Follow the whole boundary of the shaded sector.',
            '这是弧的长度。沿着阴影扇形的整条边界走一圈，检查还缺哪些边。',
          ],
          null,
          [
            tex`The term $\dfrac{32\pi}{3}$ comes from the sector area formula. Use an arc length for the curved edge.`,
            tex`$\dfrac{32\pi}{3}$ 是用扇形面积公式算出的。曲边应计入弧长。`,
          ],
          [
            'You included the arc and one straight edge. The boundary has a second straight edge.',
            '你计入了弧和一条直边。扇形的边界还有另一条直边。',
          ],
        ],
        marks: 1,
        seconds: 45,
        solution: [
          tex`The perimeter is two radii plus the arc. The arc length is $8\times\dfrac{\pi}{3}$, so the perimeter is $8+8+\dfrac{8\pi}{3}=16+\dfrac{8\pi}{3}$ cm.`,
          tex`周长由两条半径和一段弧组成。弧长为 $8\times\dfrac{\pi}{3}$，所以周长为 $8+8+\dfrac{8\pi}{3}=16+\dfrac{8\pi}{3}$ cm。`,
        ],
        retry: [
          'Trace the shaded boundary once. Add the curved length and the straight lengths.',
          '沿阴影区域的边界走一圈，把弧长和直边的长度相加。',
        ],
      },
      {
        id: 'p1-foundation-4-check-calculate-sector-perimeter',
        number: 18,
        skill: ['Calculate a sector perimeter from an angle in degrees', '由角度计算扇形周长'],
        context: tex`A sector has radius $9\,\mathrm{cm}$ and central angle $80^\circ$.`,
        prompt: 'Find the exact perimeter of the sector, in centimetres.',
        answer: { type: 'exact', expected: '18+4*pi', unit: 'cm' },
        marks: 3,
        seconds: 75,
        solution: [
          tex`The angle in radians is $\theta=\dfrac{80}{180}\pi=\dfrac{4\pi}{9}$.`
            + '\n' + tex`The arc length is $9\theta=4\pi$ cm.`
            + '\n' + tex`The perimeter is $9+9+4\pi=18+4\pi$ cm.`,
          tex`先换成弧度，得 $\theta=\dfrac{80}{180}\pi=\dfrac{4\pi}{9}$。`
            + '\n' + tex`弧长为 $9\theta=4\pi$ cm。`
            + '\n' + tex`周长为 $9+9+4\pi=18+4\pi$ cm。`,
        ],
        retry: [
          'Convert the angle to radians before finding the arc length. Then check both straight edges of the sector.',
          '先把角换成弧度，再求弧长。算周长时再检查扇形的两条直边。',
        ],
      },
    ],
  },
  {
    chapter: 5,
    title: ['Reading and translating cosine graphs', '读余弦图像与平移'],
    questions: [
      {
        id: 'p1-foundation-5-check-read-cosine-zeros',
        number: 17,
        skill: ['Read the zeros of cosine from a graph', '从余弦图像读出零点'],
        context: tex`The graph shows $y=\cos x$ and the dashed line $y=0$ for $0^\circ\leq x\leq 360^\circ$.`,
        prompt: tex`Use the graph to choose the two solutions of $\cos x=0$.`,
        figure: { type: 'cosine', level: 0 },
        answer: {
          type: 'choice',
          options: [
            tex`$0^\circ$ or $360^\circ$`,
            tex`$90^\circ$ or $180^\circ$`,
            tex`$0^\circ$ or $180^\circ$`,
            tex`$90^\circ$ or $270^\circ$`,
          ],
          correct: 3,
        },
        optionRetry: [
          [
            'The two endpoints of this cosine graph are above the dashed line. Look for crossings instead.',
            '这一段余弦图像的两个端点都在虚线上方。要找的是曲线与虚线的交点。',
          ],
          [
            tex`At $180^\circ$ the cosine curve reaches its minimum. Check whether that point lies on the dashed line.`,
            tex`余弦曲线在 $180^\circ$ 处取到最小值。检查该点是否在虚线上。`,
          ],
          [
            'Check the heights of the curve at both angles. A zero must lie on the horizontal line at height zero.',
            '检查这两个角对应的曲线高度。零点必须落在高度为零的横线上。',
          ],
          null,
        ],
        marks: 1,
        seconds: 35,
        solution: [
          tex`Read the $x$-coordinate at each point where the curve meets the dashed line. These are $90^\circ$ and $270^\circ$.`,
          tex`读出曲线与虚线交点的横坐标，得到 $90^\circ$ 和 $270^\circ$。`,
        ],
        retry: [
          tex`Follow the dashed line and read the horizontal coordinate wherever it meets the curve.`,
          tex`沿虚线找它与曲线的交点，再读出交点的横坐标。`,
        ],
      },
      {
        id: 'p1-foundation-5-check-cosine-vertical-translation',
        number: 18,
        skill: ['Identify a vertical translation of the cosine graph', '辨认余弦图像的竖直平移'],
        context: tex`A translation maps the graph of $y=\cos x$ onto the graph of $y=2+\cos x$.`,
        prompt: 'Which is the translation vector?',
        answer: {
          type: 'choice',
          options: [
            tex`$\begin{pmatrix}0\\2\end{pmatrix}$`,
            tex`$\begin{pmatrix}2\\0\end{pmatrix}$`,
            tex`$\begin{pmatrix}0\\-2\end{pmatrix}$`,
            tex`$\begin{pmatrix}-2\\0\end{pmatrix}$`,
          ],
          correct: 0,
        },
        optionRetry: [
          null,
          [
            tex`The top entry changes $x$. Check which coordinate is affected when $2$ is added after evaluating cosine.`,
            tex`向量的上分量改变 $x$。想一想在算出余弦值之后再加 $2$，改变的是哪个坐标。`,
          ],
          [
            tex`The second entry is the vertical change. Compare the old and new heights at the same $x$ to check the sign.`,
            tex`向量的下分量表示竖直变化量。比较同一个 $x$ 的新旧高度，检查正负号。`,
          ],
          [
            tex`A horizontal translation changes the input of cosine. Compare the two inputs in the question.`,
            tex`水平平移会影响余弦的输入。比较题目中两个式子里的余弦输入。`,
          ],
        ],
        marks: 1,
        seconds: 40,
        solution: [
          tex`At the same $x$, the new height is $2$ more than the original height. The translation vector is $\begin{pmatrix}0\\2\end{pmatrix}$.`,
          tex`同一个 $x$ 对应的高度增加 $2$，横坐标保持不变，故平移向量为 $\begin{pmatrix}0\\2\end{pmatrix}$。`,
        ],
        retry: [
          'Compare the output of the two expressions at the same input.',
          '取同一个输入，比较两个式子的输出。',
        ],
      },
      {
        id: 'p1-foundation-5-check-shifted-cosine-solutions',
        number: 19,
        skill: ['Find all solutions for a shifted cosine graph', '找出平移后余弦方程的全部解'],
        prompt: tex`Solve $\cos x-3=-\dfrac{5}{2}$ for $-180^\circ\leq x\leq 180^\circ$. Give your answers in degrees.`,
        answer: { type: 'set', expected: ['-60', '60'], unit: 'degree' },
        marks: 2,
        seconds: 70,
        solution: [
          tex`Add $3$ to both sides to get $\cos x=\dfrac12$.`
            + '\n' + tex`On the given interval the cosine graph meets $y=\dfrac12$ at $x=-60^\circ$ and $x=60^\circ$.`,
          tex`等式两边都加 $3$，得 $\cos x=\dfrac12$。`
            + '\n' + tex`在给定区间内，余弦曲线与 $y=\dfrac12$ 相交于 $x=-60^\circ$ 和 $x=60^\circ$。`,
        ],
        retry: [
          'Undo the vertical translation to isolate cosine. Check the cosine graph on both sides of zero in the given interval.',
          tex`先移项，把余弦单独留在一边。再检查给定区间内 $x=0$ 两侧的余弦图像。`,
        ],
      },
    ],
  },
  {
    chapter: 6,
    title: ['Terms and finite sums of geometric progressions', '等比数列的通项与有限项和'],
    questions: [
      {
        id: 'p1-foundation-6-check-geometric-nth-term',
        number: 19,
        skill: ['Recognise the nth term of a geometric progression', '辨认等比数列的通项'],
        context: tex`A geometric progression has first term $6$ and common ratio $-\dfrac32$.`,
        prompt: tex`Which expression gives the $n$th term?`,
        answer: {
          type: 'choice',
          options: [
            tex`$6+(n-1)\left(-\dfrac32\right)$`,
            tex`$6\left(-\dfrac32\right)^n$`,
            tex`$6\left(-\dfrac32\right)^{n-1}$`,
            tex`$6\left(\dfrac32\right)^{n-1}$`,
          ],
          correct: 2,
        },
        optionRetry: [
          [
            'This adds a fixed amount at each step. A common ratio tells you what to multiply by at each step.',
            '这个式子每次加上一个固定数。等比数列每次要乘以公比。',
          ],
          [
            tex`Try $n=1$. How many times should you multiply by the ratio to obtain the first term itself?`,
            tex`试代 $n=1$。要得到首项本身，应该乘几次公比？`,
          ],
          null,
          [
            'The ratio is negative, so the signs alternate. Check the sign of the second term given by your formula.',
            '公比为负时，数列各项正负交替。用所选式子算一下第二项的符号。',
          ],
        ],
        marks: 1,
        seconds: 40,
        solution: [
          tex`From the first term to the $n$th term there are $n-1$ multiplications by $-\dfrac32$. So $u_n=6\left(-\dfrac32\right)^{n-1}$.`,
          tex`从首项到第 $n$ 项要乘 $n-1$ 次 $-\dfrac32$，所以 $u_n=6\left(-\dfrac32\right)^{n-1}$。`,
        ],
        retry: [
          tex`A correct expression must give $6$ for $n=1$ and give a negative second term.`,
          tex`正确的式子在 $n=1$ 时应为 $6$，在 $n=2$ 时应给出负数。`,
        ],
      },
      {
        id: 'p1-foundation-6-check-geometric-finite-sum-formula',
        number: 20,
        skill: ['Select the finite sum formula with a negative ratio', '选择公比为负时的有限项和算式'],
        context: tex`A geometric progression has first term $8$ and common ratio $-\dfrac12$.`,
        prompt: 'Which expression gives the sum of its first four terms?',
        answer: {
          type: 'choice',
          options: [
            tex`$8\left(-\dfrac12\right)^3$`,
            tex`$\dfrac{8\bigl(1-(-\tfrac12)^4\bigr)}{1-(-\tfrac12)}$`,
            tex`$\dfrac{8\bigl(1-(-\tfrac12)^3\bigr)}{1-(-\tfrac12)}$`,
            tex`$\dfrac{8\bigl(1-(-\tfrac12)^4\bigr)}{1-\tfrac12}$`,
          ],
          correct: 1,
        },
        optionRetry: [
          [
            'This gives the fourth term. The question asks for the total of four terms.',
            '这个式子算的是第四项。题目要求把前四项相加。',
          ],
          null,
          [
            tex`The exponent in $1-r^n$ counts how many terms are added. Check that count.`,
            tex`在 $1-r^n$ 中，指数表示所加的项数。检查本题一共加了几项。`,
          ],
          [
            tex`The numerator uses the signed ratio. Use that same negative ratio in the denominator $1-r$.`,
            tex`分子用的是带符号的公比。分母 $1-r$ 也应代入同一个负数公比。`,
          ],
        ],
        marks: 1,
        seconds: 45,
        solution: [
          tex`Substitute $a=8$, $r=-\dfrac12$ and $n=4$ into $S_n=\dfrac{a(1-r^n)}{1-r}$ to get $S_4=\dfrac{8\bigl(1-(-\tfrac12)^4\bigr)}{1-(-\tfrac12)}$.`,
          tex`把 $a=8$、$r=-\dfrac12$ 和 $n=4$ 代入 $S_n=\dfrac{a(1-r^n)}{1-r}$，得 $S_4=\dfrac{8\bigl(1-(-\tfrac12)^4\bigr)}{1-(-\tfrac12)}$。`,
        ],
        retry: [
          'Use the number of terms in the finite sum formula and keep the negative sign of the ratio.',
          '在有限项和公式里用实际相加的项数，并保留公比的负号。',
        ],
      },
      {
        id: 'p1-foundation-6-check-calculate-finite-sum',
        number: 21,
        skill: ['Calculate a finite sum with a negative common ratio', '计算公比为负的等比数列有限项和'],
        context: tex`A geometric progression has first term $27$ and common ratio $-\dfrac13$.`,
        prompt: 'Find the sum of the first four terms.',
        answer: { type: 'number', expected: 20 },
        marks: 2,
        seconds: 55,
        solution: [
          tex`Multiplying by $-\dfrac13$ each time gives $27,-9,3,-1$. So $S_4=27-9+3-1=20$.`,
          tex`每次乘以 $-\dfrac13$，得到前四项 $27,-9,3,-1$。因此 $S_4=27-9+3-1=20$。`,
        ],
        retry: [
          'List the first four terms in order and keep their signs when adding. A negative ratio makes the signs alternate.',
          '按顺序写出前四项，相加时保留各项符号。公比为负时，各项正负交替。',
        ],
      },
    ],
  },
]
