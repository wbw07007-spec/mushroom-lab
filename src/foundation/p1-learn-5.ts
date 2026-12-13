import type { P1LearningGroup } from './p1-learning-types.ts'
import type { QuestionTranslation } from './types.ts'

const tex = String.raw

export const groups: readonly P1LearningGroup[] = [
  {
    title: ['The unit circle and principal values', '单位圆与主值'],
    lessons: [
      {
        id: 'trig-unit-circle',
        title: ['Find a signed exact value', '用参考角确定三角函数的精确值'],
        objective: ['Use the quadrant to choose the sign of a sine or cosine.', '根据终边所在的象限确定正弦或余弦的符号。'],
        rule: [tex`On the unit circle, $P=(\cos\theta,\sin\theta)$. The reference angle gives the magnitude. The sign comes from the relevant coordinate.`,
          tex`单位圆上的点为 $P=(\cos\theta,\sin\theta)$。用参考角求绝对值，再按对应坐标的正负确定符号。`],
        notePage: 11,
        example: {
          prompt: [tex`Find the exact value of $\cos 150^\circ$.`, tex`求 $\cos 150^\circ$ 的精确值。`],
          steps: [
            { math: tex`180^\circ-150^\circ=30^\circ`, reason: ['Measure the acute angle from the negative $x$-axis.', '求终边与 $x$ 轴负半轴的夹角。'] },
            { math: tex`\cos 150^\circ=-\cos 30^\circ`, reason: ['The point is to the left of the $y$-axis. Its $x$-coordinate is negative.', '点在 $y$ 轴左侧，横坐标为负。'] },
            { math: tex`\cos 150^\circ=-\dfrac{\sqrt3}{2}`, reason: [tex`Use the exact cosine of $30^\circ$.`, tex`代入 $30^\circ$ 的余弦值。`] },
          ],
          diagram: {
            afterStep: 1,
            prediction: ['Which coordinate gives the cosine? What is its sign?', '余弦对应哪个坐标？它是正数还是负数？'],
            figure: {
              type: 'geometry-diagram', label: ['A radius at 150 degrees on the unit circle.', '单位圆上与横轴正向成 150 度角的半径。'],
              bounds: [-1.35, 1.35, -1.15, 1.15],
              arcs: [{ center: [0, 0], radius: 1, start: 0, end: 360 }, { center: [0, 0], radius: 0.42, start: 150, end: 180 }],
              segments: [
                { from: [-1.2, 0], to: [1.2, 0] }, { from: [0, -1.1], to: [0, 1.1] },
                { from: [0, 0], to: [-Math.sqrt(3) / 2, 0.5] },
                { from: [-Math.sqrt(3) / 2, 0.5], to: [-Math.sqrt(3) / 2, 0], dashed: true },
              ],
              points: [[-Math.sqrt(3) / 2, 0.5]],
              labels: [
                { at: [-1, 0.62], text: 'P' }, { at: [-0.64, 0.11], text: '30°' }, { at: [0.13, -0.18], text: 'O' },
                { at: [1.3, -0.06], text: 'x' }, { at: [0.12, 1.08], text: 'y' },
              ],
            },
          },
        },
        practice: ['p1-foundation-5-unit-circle-cosine', 'p1-foundation-5-reference-angle', 'p1-foundation-5-exact-quadrant-sine'],
      },
      {
        id: 'trig-principal-values',
        title: ['Choose the principal angle', '按主值范围选角'],
        objective: ['Return the single angle requested by an inverse trigonometric function.', '根据反三角函数的主值范围确定唯一的角。'],
        rule: [tex`In degrees, $\sin^{-1}$ returns an angle in $[-90^\circ,90^\circ]$, $\cos^{-1}$ in $[0^\circ,180^\circ]$ and $\tan^{-1}$ in $(-90^\circ,90^\circ)$.`,
          tex`用角度制度量时，$\sin^{-1}$ 的主值范围为 $[-90^\circ,90^\circ]$，$\cos^{-1}$ 为 $[0^\circ,180^\circ]$，$\tan^{-1}$ 为 $(-90^\circ,90^\circ)$。`],
        notePage: 12,
        example: {
          prompt: [tex`Evaluate $\sin^{-1}\left(-\dfrac12\right)$ in degrees.`, tex`用角度制求 $\sin^{-1}\left(-\dfrac12\right)$。`],
          steps: [
            { math: tex`\sin 30^\circ=\dfrac12`, reason: ['Find the reference angle using the positive value.', '先用正值找出参考角。'] },
            { math: tex`\sin(-30^\circ)=-\dfrac12`, reason: ['Sine is negative for negative angles in the principal range.', '在反正弦的主值范围内，负角的正弦值为负。'] },
            { math: tex`\sin^{-1}\left(-\dfrac12\right)=-30^\circ`, reason: [tex`The angle $210^\circ$ has the same sine but lies outside the principal range.`, tex`虽然 $210^\circ$ 的正弦值相同，但它不在主值范围内。`] },
          ],
        },
        practice: [
          'p1-foundation-5-cosine-principal-range', 'p1-foundation-5-inverse-sine-principal-value',
          {
            id: 'p1-learn-5-principal-tangent', number: 3,
            skill: ['Find an inverse tangent in degrees', '用角度制求反正切的主值'],
            prompt: tex`Evaluate $\tan^{-1}(-1)$ in degrees.`,
            answer: { type: 'number', expected: -45, unit: 'degree' }, marks: 1, seconds: 40,
            solution: [tex`$\tan(-45^\circ)=-1$ and $-90^\circ<-45^\circ<90^\circ$. Hence $\tan^{-1}(-1)=-45^\circ$.`,
              tex`$\tan(-45^\circ)=-1$，且 $-90^\circ<-45^\circ<90^\circ$，所以 $\tan^{-1}(-1)=-45^\circ$。`],
            retry: [tex`Which angle strictly between $-90^\circ$ and $90^\circ$ has tangent $-1$?`,
              tex`在 $-90^\circ$ 与 $90^\circ$ 之间，哪个角的正切值为 $-1$？`],
          },
        ],
      },
    ],
  },
  {
    title: ['Trigonometric graphs', '三角函数图像'],
    lessons: [
      {
        id: 'trig-tangent-asymptotes',
        title: ['Locate a break in the tangent graph', '确定正切函数无定义的位置'],
        objective: ['Use the zeros of cosine to explain vertical asymptotes of tangent.', '根据余弦的零点解释正切图像的竖直渐近线。'],
        rule: [tex`$\tan u=\dfrac{\sin u}{\cos u}$ when $\cos u\ne0$. The graph has a vertical asymptote at each $u=90^\circ+180^\circ n$ for integer $n$.`,
          tex`当 $\cos u\ne0$ 时，$\tan u=\dfrac{\sin u}{\cos u}$。在 $u=90^\circ+180^\circ n$ 处图像有竖直渐近线，其中 $n$ 为整数。`],
        notePage: 13,
        example: {
          prompt: [tex`Describe what happens to $\tan x$ as $x$ approaches $90^\circ$ from the right.`,
            tex`当 $x$ 从右侧趋近 $90^\circ$ 时，描述 $\tan x$ 的变化。`],
          steps: [
            { math: tex`90^\circ<x<180^\circ\implies\sin x>0`, reason: [tex`Approach $90^\circ$ from the second quadrant. The numerator stays positive and approaches $1$.`, tex`从第二象限靠近 $90^\circ$，分子始终为正，越来越接近 $1$。`] },
            { math: tex`\cos x<0,\qquad\cos 90^\circ=0`, reason: ['The denominator approaches zero through negative values.', '分母取负值，且越来越接近零。'] },
            { math: tex`\tan x=\dfrac{\sin x}{\cos x}<0`, reason: [tex`Dividing by a negative number ever closer to zero makes the quotient decrease without bound. At $90^\circ$ it is undefined.`, tex`除以越来越接近零的负数，商无限减小。在 $90^\circ$ 处正切无定义。`] },
          ],
        },
        practice: ['p1-foundation-5-tangent-branch-behaviour', 'p1-foundation-5-tangent-undefined'],
      },
      {
        id: 'trig-transformations',
        title: ['Read a transformed sine or cosine graph', '读出正弦与余弦图像的变换'],
        objective: ['Use the coefficients to find the midline, amplitude, range and period.', '根据系数读出中线、振幅、值域与周期。'],
        rule: [tex`For $y=k+A\cos(Bx)$ or $y=k+A\sin(Bx)$ with $AB\ne0$, the midline is $y=k$ and the amplitude is $|A|$. One cycle takes $\dfrac{2\pi}{|B|}$ radians.`,
          tex`对于 $y=k+A\cos(Bx)$ 或 $y=k+A\sin(Bx)$，其中 $AB\ne0$，中线为 $y=k$，振幅为 $|A|$。一个周期对应的弧度为 $\dfrac{2\pi}{|B|}$。`],
        notePage: 14,
        example: {
          prompt: [tex`Describe one complete cycle of $y=1-2\cos(3x)$ starting at $x=0$, with $x$ in radians.`,
            tex`从 $x=0$ 开始，描述 $y=1-2\cos(3x)$ 的一个完整周期。$x$ 用弧度表示。`],
          steps: [
            { math: tex`k=1,\qquad |A|=|-2|=2`, reason: ['The midline is $y=1$. The amplitude measures a distance, so it is positive.', '中线为 $y=1$。振幅表示距离，取正值。'] },
            { math: tex`1-2\le y\le 1+2`, reason: ['Move down and up by the amplitude from the midline.', '从中线向下、向上各移动一个振幅。'] },
            { math: tex`-1\le y\le3,\qquad y(0)=-1`, reason: [tex`Since $\cos 0=1$, the negative coefficient makes the cycle start at its minimum.`, tex`因为 $\cos 0=1$，余弦项的系数为负，所以图像从最低点开始。`] },
            { math: tex`3T=2\pi\implies T=\dfrac{2\pi}{3}`, reason: [tex`The angle $3x$ increases by $2\pi$ in one cycle. The graph reaches its next minimum at $x=T$.`,
              tex`一个周期内，角 $3x$ 增加 $2\pi$。图像在 $x=T$ 处再次到达最低点。`] },
          ],
          diagram: {
            afterStep: 1,
            prediction: ['Does the cycle start at its highest or lowest point?', '图像从最高点还是最低点开始？'],
            figure: {
              type: 'coordinate-grid', xBounds: [-0.3, 2.4], yBounds: [-1.5, 3.5], separateScales: true,
              axisLabels: [['x (radians)', 'x（弧度）'], ['y', 'y']],
              guides: [[[0, 1], [2 * Math.PI / 3, 1]]],
              curves: [Array.from({ length: 97 }, (_, i) => {
                const x = i * Math.PI / 144
                return [x, 1 - 2 * Math.cos(3 * x)] as const
              })],
            },
          },
        },
        practice: ['p1-foundation-5-transformed-amplitude', 'p1-foundation-5-transformed-midline',
          'p1-foundation-5-transformed-range', 'p1-foundation-5-transformed-period'],
      },
      {
        id: 'trig-tangent-branch',
        title: ['Sketch a shifted tangent branch', '草绘平移后的正切图像'],
        objective: ['Mark two neighbouring asymptotes and the zero between them.', '标出相邻的两条渐近线及其间的零点。'],
        rule: [tex`For $y=\tan(x-h)$, set the inner angle equal to $-\dfrac{\pi}{2}$ and $\dfrac{\pi}{2}$ to get the two asymptotes around the zero $x=h$.`,
          tex`对于 $y=\tan(x-h)$，令内角分别等于 $-\dfrac{\pi}{2}$ 和 $\dfrac{\pi}{2}$，就能确定零点 $x=h$ 两侧的渐近线。`],
        notePage: 14,
        example: {
          prompt: [tex`Sketch the branch of $y=\tan\left(x-\dfrac{\pi}{4}\right)$ containing the zero $x=\dfrac{\pi}{4}$.`,
            tex`草绘 $y=\tan\left(x-\dfrac{\pi}{4}\right)$ 经过零点 $x=\dfrac{\pi}{4}$ 的那一支。`],
          steps: [
            { math: tex`x-\dfrac{\pi}{4}=\pm\dfrac{\pi}{2}`, reason: ['Set the inner angle to the two nearest values where tangent is undefined.', '以零点为中心，找出两侧最近的使正切无定义的内角。'] },
            { math: tex`x=-\dfrac{\pi}{4},\qquad x=\dfrac{3\pi}{4}`, reason: [tex`Add $\dfrac{\pi}{4}$ to each value to locate the vertical asymptotes.`, tex`分别加上 $\dfrac{\pi}{4}$，得到两条竖直渐近线。`] },
            { math: tex`\left(0,-1\right),\ \left(\dfrac{\pi}{4},0\right),\ \left(\dfrac{\pi}{2},1\right)`, reason: ['Draw an increasing curve through these points. It approaches each asymptote without touching it.', '过这三点画一条递增曲线，两端无限接近渐近线。'] },
          ],
          diagram: {
            afterStep: 2,
            prediction: ['Where does the curve cross the horizontal axis between the dashed lines?', '两条虚线之间，图像在哪里穿过横轴？'],
            figure: {
              type: 'coordinate-grid', xBounds: [-1.3, 2.8], yBounds: [-4, 4], separateScales: true,
              axisLabels: [['x (radians)', 'x（弧度）'], ['y', 'y']],
              guides: [[[-Math.PI / 4, -4], [-Math.PI / 4, 4]], [[3 * Math.PI / 4, -4], [3 * Math.PI / 4, 4]]],
              curves: [Array.from({ length: 81 }, (_, i) => {
                const y = (i - 40) / 10
                return [Math.atan(y) + Math.PI / 4, y] as const
              })],
            },
          },
        },
        practice: ['p1-foundation-5-shifted-tangent-asymptote', 'p1-foundation-5-sketch-shifted-tangent'],
      },
    ],
  },
  {
    title: ['Identities and equations', '恒等式与三角方程'],
    lessons: [
      {
        id: 'trig-identities',
        title: ['Connect sine, cosine and tangent', '用恒等式联系正弦、余弦与正切'],
        objective: ['Choose the identity that relates a known value to the required one.', '根据已知量和所求量选择恒等式。'],
        rule: [tex`Use $\sin^2\theta+\cos^2\theta=1$ for squares and $\tan\theta=\dfrac{\sin\theta}{\cos\theta}$ for a ratio when $\cos\theta\ne0$.`,
          tex`涉及平方时用 $\sin^2\theta+\cos^2\theta=1$。当 $\cos\theta\ne0$ 时，可以用比值 $\tan\theta=\dfrac{\sin\theta}{\cos\theta}$。`],
        notePage: 15,
        example: {
          prompt: [tex`Given $\sin\theta=-\dfrac45$ and $180^\circ<\theta<270^\circ$, find $\tan\theta$.`,
            tex`已知 $\sin\theta=-\dfrac45$ 且 $180^\circ<\theta<270^\circ$，求 $\tan\theta$。`],
          steps: [
            { math: tex`\cos^2\theta=1-\left(-\dfrac45\right)^2=\dfrac9{25}`, reason: ['Use the sum of squares to find the square of the missing value.', '用平方和恒等式求出余弦值的平方。'] },
            { math: tex`\cos\theta=-\dfrac35`, reason: ['In quadrant III the cosine is negative.', '第三象限内余弦值为负，所以取负根。'] },
            { math: tex`\tan\theta=\left(-\dfrac45\right)\div\left(-\dfrac35\right)=\dfrac43`, reason: ['Divide sine by cosine. The quotient of two negative numbers is positive.', '用正弦值除以余弦值，负数除以负数得正数。'] },
          ],
        },
        practice: ['p1-foundation-5-find-squared-sine', 'p1-foundation-5-square-identity', 'p1-foundation-5-tangent-ratio'],
      },
      {
        id: 'trig-cosine-crossings',
        title: ['Find every intersection in one cycle', '找出一个周期内的所有交点'],
        objective: ['Use the cosine graph to find all the solutions in a given interval.', '从余弦图像找出指定区间内的全部解。'],
        rule: [tex`For $\cos x=c$, each intersection with $y=c$ gives a solution. Keep only the angles in the stated interval.`,
          tex`解 $\cos x=c$ 时，余弦曲线与 $y=c$ 的每个交点都对应一个解。只保留落在指定区间内的角。`],
        notePage: 15,
        example: {
          prompt: [tex`Solve $\cos x=\dfrac12$ for $0^\circ\le x<360^\circ$.`, tex`解方程 $\cos x=\dfrac12$，其中 $0^\circ\le x<360^\circ$。`],
          steps: [
            { math: tex`y=\cos x,\qquad y=\dfrac12`, reason: ['Compare the curve with a horizontal line above the axis.', '画出余弦曲线与横轴上方的水平直线。'] },
            { math: tex`x_1=\cos^{-1}\left(\dfrac12\right)=60^\circ`, reason: ['The principal angle gives the first intersection.', '反余弦的主值给出第一个交点的横坐标。'] },
            { math: tex`x_2=360^\circ-60^\circ=300^\circ`, reason: [tex`The graph is symmetric about $x=180^\circ$. Both intersections are in the interval.`, tex`图像关于 $x=180^\circ$ 对称。两个交点的横坐标都在规定区间内。`] },
          ],
          diagram: {
            afterStep: 1,
            prediction: ['How many times does the line meet the curve?', '这条水平直线与曲线有几个交点？'],
            figure: { type: 'cosine', level: 0.5 },
          },
        },
        practice: [
          'p1-foundation-5-cosine-crossings',
          {
            id: 'p1-learn-5-cosine-negative-half', number: 2,
            skill: ['Find both angles for a negative cosine', '求余弦值为负时的两个角'],
            prompt: tex`Solve $\cos x=-\dfrac12$ for $0^\circ\le x<360^\circ$. Give your answers in degrees.`,
            figure: { type: 'cosine', level: -0.5 },
            answer: { type: 'set', expected: ['120', '240'], unit: 'degree' }, marks: 2, seconds: 60,
            solution: [tex`The line $y=-\dfrac12$ cuts the graph in quadrants II and III. The reference angle is $60^\circ$.
$x=180^\circ-60^\circ=120^\circ$ or $x=180^\circ+60^\circ=240^\circ$.`,
              tex`直线 $y=-\dfrac12$ 与余弦曲线的两个交点分别对应第二、第三象限的角，参考角为 $60^\circ$。
$x=180^\circ-60^\circ=120^\circ$ 或 $x=180^\circ+60^\circ=240^\circ$。`],
            retry: [tex`Look on both sides of the minimum at $180^\circ$. Are the two angles equally far from it?`,
              tex`找出最低点两侧的交点。两个角与 $180^\circ$ 的差的绝对值是否相等？`],
          },
        ],
      },
      {
        id: 'trig-zero-product',
        title: ['Keep both factors when solving', '保留零乘积的两个分支'],
        objective: ['Find the solutions contributed by each factor.', '分别找出每个因式为零时得到的解。'],
        rule: ['If a product is zero, at least one factor is zero. Dividing by a factor can lose its roots.',
          '乘积为零时，至少有一个因式为零。直接除以某个因式，可能会漏掉它为零时的解。'],
        notePage: 15,
        example: {
          prompt: [tex`Solve $\sin x(\sqrt2\cos x+1)=0$ for $0^\circ\le x<180^\circ$.`,
            tex`解方程 $\sin x(\sqrt2\cos x+1)=0$，其中 $0^\circ\le x<180^\circ$。`],
          steps: [
            { math: tex`\sin x=0\quad\text{or}\quad \sqrt2\cos x+1=0`, reason: ['Set each factor equal to zero separately.', '分别令两个因式为零。'] },
            { math: tex`\sin x=0\implies x=0^\circ`, reason: [tex`The left endpoint is included. The other zero at $180^\circ$ is excluded.`, tex`左端点可以取到，另一个零点 $180^\circ$ 不在区间内。`] },
            { math: tex`\cos x=-\dfrac{\sqrt2}{2}\implies x=135^\circ`, reason: [tex`The reference angle is $45^\circ$. Only the quadrant II angle is in the interval.`, tex`参考角为 $45^\circ$。只有第二象限的角落在规定区间内。`] },
            { math: tex`x=0^\circ,\ 135^\circ`, reason: ['Collect the solutions from both factors.', '合并两个分支的解。'] },
          ],
        },
        practice: [
          'p1-foundation-5-preserve-zero-product-branches',
          {
            id: 'p1-learn-5-both-factors', number: 2,
            skill: ['Include solutions from both factors', '写全两个因式给出的解'],
            prompt: tex`Solve $\cos x(2\sin x-1)=0$ for $0^\circ<x\le90^\circ$. Give your answers in degrees.`,
            answer: { type: 'set', expected: ['30', '90'], unit: 'degree' }, marks: 2, seconds: 75,
            solution: [tex`$\cos x=0\implies x=90^\circ$. The right endpoint is included.
$2\sin x-1=0\implies\sin x=\dfrac12\implies x=30^\circ$.
Hence $x=30^\circ,\ 90^\circ$.`,
              tex`$\cos x=0\implies x=90^\circ$，右端点可以取到。
$2\sin x-1=0\implies\sin x=\dfrac12\implies x=30^\circ$。
所以 $x=30^\circ,\ 90^\circ$。`],
            retry: [tex`Check the factor $\cos x$ at the right endpoint before solving for $\sin x$.`, tex`先检查右端点能否使因式 $\cos x$ 为零，再求 $\sin x$ 对应的角。`],
          },
        ],
      },
      {
        id: 'trig-inner-angle',
        title: ['Change the interval with the angle', '换元时同步变换角的范围'],
        objective: ['Solve for the inner angle over its own interval and convert each solution back.', '在内角的取值范围内求解，再把每个解还原为原来的角。'],
        rule: ['Apply the substitution to both ends of the interval. Check which endpoints are included before converting back.',
          '换元时把原区间的两个端点一起代入。还原前，检查新范围的端点能否取到。'],
        notePage: 16,
        example: {
          prompt: [tex`Solve $\sin\left(2x+\dfrac{\pi}{6}\right)=\dfrac12$ for $0\le x<\pi$.`,
            tex`解方程 $\sin\left(2x+\dfrac{\pi}{6}\right)=\dfrac12$，其中 $0\le x<\pi$。`],
          steps: [
            { math: tex`u=2x+\dfrac{\pi}{6}`, reason: ['Use a single letter for the angle inside sine.', '用一个字母代替正弦函数的内角。'] },
            { math: tex`\dfrac{\pi}{6}\le u<\dfrac{13\pi}{6}`, reason: [tex`Double each bound, then add $\dfrac{\pi}{6}$. The upper bound is still excluded.`, tex`两端先乘以二，再加 $\dfrac{\pi}{6}$。右端点仍不能取到。`] },
            { math: tex`\sin u=\dfrac12\implies u=\dfrac{\pi}{6},\ \dfrac{5\pi}{6}`, reason: [tex`Read the intersections with $y=\dfrac12$. The next one at $\dfrac{13\pi}{6}$ lies outside the interval.`,
              tex`读出与 $y=\dfrac12$ 的交点。下一次相交恰好在 $\dfrac{13\pi}{6}$，该端点不能取到。`] },
            { math: tex`x=\dfrac12\left(u-\dfrac{\pi}{6}\right)`, reason: ['Undo the addition before dividing by two.', '先减去加上的常数，再除以二。'] },
            { math: tex`x=0,\ \dfrac{\pi}{3}`, reason: ['Convert both angles back and check the original interval.', '分别代入两个内角，核对原来的取值范围。'] },
          ],
          diagram: {
            afterStep: 2,
            prediction: ['If the curve meets the line at both ends, which endpoint counts?', '如果曲线在左右端点都与直线相交，哪个端点可以取到？'],
            figure: {
              type: 'coordinate-grid', xBounds: [0, 7], yBounds: [-1.4, 1.4], separateScales: true,
              axisLabels: [['u (radians)', 'u（弧度）'], ['y', 'y']],
              segments: [[[Math.PI / 6, 0.5], [13 * Math.PI / 6, 0.5]]],
              guides: [[[Math.PI / 6, 0], [Math.PI / 6, 0.5]], [[13 * Math.PI / 6, 0], [13 * Math.PI / 6, 0.5]]],
              curves: [Array.from({ length: 145 }, (_, i) => {
                const u = Math.PI / 6 + i * Math.PI / 72
                return [u, Math.sin(u)] as const
              })],
            },
          },
        },
        practice: ['p1-foundation-5-inner-angle-interval', 'p1-foundation-5-recover-radian-roots'],
      },
    ],
  },
]

export const translations: Readonly<Record<string, QuestionTranslation>> = {
  'p1-foundation-5-unit-circle-cosine': {
    context: tex`角 $\theta$ 的终边与单位圆相交于 $P\left(-\frac{3}{5},\frac{4}{5}\right)$。`,
    prompt: tex`求 $\cos\theta$。`,
  },
  'p1-foundation-5-reference-angle': { prompt: tex`求 $\dfrac{7\pi}{6}$ 的参考角，用弧度表示精确值。` },
  'p1-foundation-5-exact-quadrant-sine': {
    context: tex`角 $300^\circ$ 的参考角为 $60^\circ$。`,
    prompt: tex`求 $\sin 300^\circ$ 的精确值。`,
  },
  'p1-foundation-5-cosine-principal-range': { prompt: tex`用角度制表示，$\cos^{-1}(-\dfrac12)$ 等于多少？` },
  'p1-foundation-5-inverse-sine-principal-value': { prompt: tex`用角度制求 $\sin^{-1}\left(-\dfrac{\sqrt{3}}{2}\right)$。` },
  'p1-learn-5-principal-tangent': { prompt: tex`用角度制求 $\tan^{-1}(-1)$。` },
  'p1-foundation-5-tangent-branch-behaviour': {
    context: tex`考虑 $0<x<\dfrac{\pi}{4}$ 时的函数 $y=\tan(2x)$。`,
    prompt: tex`当 $x$ 从左侧趋近 $\dfrac{\pi}{4}$ 时，$y$ 怎样变化？`,
    options: ['无限增大。', '无限减小。', '趋近于 1。', '趋近于 0。'],
  },
  'p1-foundation-5-tangent-undefined': {
    context: tex`设 $0^\circ\leq x<180^\circ$。`,
    prompt: tex`求使 $\tan x$ 无定义的 $x$ 值，用角度表示。`,
  },
  'p1-foundation-5-transformed-amplitude': { prompt: tex`求图像 $y=2-3\cos(4x)$ 的振幅。` },
  'p1-foundation-5-transformed-midline': { prompt: tex`求图像 $y=2-3\cos(4x)$ 的中线的纵坐标 $y$。` },
  'p1-foundation-5-transformed-range': {
    context: tex`函数 $f(x)=3+2\sin(3x)$ 的定义域为全体实数 $x$。`,
    prompt: '哪个区间是 $f$ 的值域？',
  },
  'p1-foundation-5-transformed-period': { prompt: tex`求 $y=2-3\cos(4x)$ 的最小正周期，用弧度表示精确值。` },
  'p1-foundation-5-shifted-tangent-asymptote': {
    context: tex`在 $0<x<\pi$ 内画出 $y=\tan(x-\dfrac{\pi}{6})$ 的图像。`,
    prompt: '哪个方程表示此区间内的竖直渐近线？',
  },
  'p1-foundation-5-sketch-shifted-tangent': {
    prompt: tex`在 $-\dfrac{3\pi}{4}<x<\dfrac{\pi}{4}$ 内草绘 $y=\tan\left(x+\dfrac{\pi}{4}\right)$ 的图像。`,
  },
  'p1-foundation-5-find-squared-sine': {
    context: tex`已知角 $\alpha$ 满足 $\cos^2\alpha=\dfrac59$。`,
    prompt: tex`$\sin^2\alpha$ 等于多少？`,
  },
  'p1-foundation-5-square-identity': {
    context: tex`设 $x=\sin\theta$。`,
    prompt: tex`用 $x$ 表示 $\cos^2\theta$。`,
  },
  'p1-foundation-5-tangent-ratio': {
    context: tex`已知角 $\theta$ 满足 $\sin\theta=\dfrac{5}{13}$ 且 $\cos\theta=-\dfrac{12}{13}$。`,
    prompt: tex`求 $\tan\theta$ 的精确值。`,
  },
  'p1-foundation-5-cosine-crossings': {
    context: tex`图中画出了 $0^\circ\leq x<360^\circ$ 内的曲线 $y=\cos x$ 与直线 $y=-\dfrac{\sqrt{2}}{2}$。`,
    prompt: tex`根据图像，哪一项列出了 $\cos x=-\dfrac{\sqrt{2}}{2}$ 的全部解？`,
    options: [tex`$45^\circ$ 和 $315^\circ$`, tex`$90^\circ$ 和 $270^\circ$`, tex`只有 $135^\circ$`, tex`$135^\circ$ 和 $225^\circ$`],
  },
  'p1-learn-5-cosine-negative-half': { prompt: tex`解方程 $\cos x=-\dfrac12$，其中 $0^\circ\le x<360^\circ$。答案用角度表示。` },
  'p1-foundation-5-preserve-zero-product-branches': {
    prompt: tex`哪个条件与 $\sin x(2\cos x+\sqrt{3})=0$ 等价？`,
    options: [null, tex`$\sin x=0$ 或 $\cos x=-\dfrac{\sqrt{3}}{2}$`, tex`$\sin x=0$ 或 $\cos x=\dfrac{\sqrt{3}}{2}$`,
      tex`$\sin x=0$ 且 $\cos x=-\dfrac{\sqrt{3}}{2}$`],
  },
  'p1-learn-5-both-factors': { prompt: tex`解方程 $\cos x(2\sin x-1)=0$，其中 $0^\circ<x\le90^\circ$。答案用角度表示。` },
  'p1-foundation-5-inner-angle-interval': {
    context: tex`设 $u=3x-30^\circ$，其中 $10^\circ\leq x<70^\circ$。`,
    prompt: '求 $u$ 的取值区间，用角度表示上下界。',
  },
  'p1-foundation-5-recover-radian-roots': {
    context: tex`设 $u=2x+\dfrac{\pi}{4}$，其中 $0\leq x<\pi$。在 $\dfrac{\pi}{4}\leq u<\dfrac{9\pi}{4}$ 内，方程 $\tan u=-1$ 的解为 $\dfrac{3\pi}{4}$ 和 $\dfrac{7\pi}{4}$。`,
    prompt: '求对应的 $x$ 值，用弧度表示精确值。',
  },
}
