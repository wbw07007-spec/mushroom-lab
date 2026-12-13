import type { FoundationChapter } from './types.ts'

const tex = String.raw

export const chapter5: FoundationChapter = {
  number: 5,
  title: ['Trigonometry', '三角函数'],
  sections: [
    {
      id: 'unit-circle-and-exact-values',
      title: ['Unit circle and exact values', '单位圆与精确值'],
      questions: [
        {
          id: 'p1-foundation-5-unit-circle-cosine',
          number: 1,
          skill: ['Read cosine from the unit circle', '从单位圆读出余弦值'],
          context: tex`The terminal ray of $\theta$ meets the unit circle at $P\left(-\frac{3}{5},\frac{4}{5}\right)$.`,
          prompt: tex`Find $\cos\theta$.`,
          answer: {
            type: 'choice',
            options: [
              tex`$\dfrac45$`,
              tex`$-\dfrac35$`,
              tex`$\dfrac35$`,
              tex`$-\dfrac34$`,
            ],
            correct: 1,
          },
          optionRetry: [
            [tex`The vertical coordinate gives $\sin\theta$. Locate the horizontal coordinate for cosine.`, tex`纵坐标给出 $\sin\theta$。余弦要看横坐标。`],
            null,
            [tex`The horizontal coordinate of $P$ is negative. Keep its sign.`, tex`点 $P$ 的横坐标为负。请保留负号。`],
            [tex`Dividing the horizontal coordinate by the vertical one changes the value. Read cosine directly from the unit circle.`, tex`把横坐标除以纵坐标会改变数值。余弦可直接从单位圆读出。`],
          ],
          marks: 1,
          seconds: 35,
          solution: [
            tex`On the unit circle, $P=(\cos\theta,\sin\theta)$. The horizontal coordinate gives $\cos\theta=-\dfrac{3}{5}$.`,
            tex`在单位圆上，$P=(\cos\theta,\sin\theta)$。横坐标给出 $\cos\theta=-\dfrac{3}{5}$。`,
          ],
          retry: [
            'Cosine comes from the horizontal coordinate. Keep its sign.',
            '余弦值取横坐标。注意保留符号。',
          ],
        },
        {
          id: 'p1-foundation-5-reference-angle',
          number: 2,
          skill: ['Find a reference angle in radians', '用弧度求参考角'],
          prompt: tex`Find the reference angle of $\dfrac{7\pi}{6}$. Give your answer in exact form, in radians.`,
          answer: {
            type: 'choice',
            options: [
              tex`$\dfrac{5\pi}{6}$`,
              tex`$\dfrac{7\pi}{6}$`,
              tex`$\dfrac{2\pi}{3}$`,
              tex`$\dfrac{\pi}{6}$`,
            ],
            correct: 3,
          },
          optionRetry: [
            [tex`This measures back to the positive horizontal axis. In quadrant III, find the acute angle to the negative horizontal axis.`, tex`这是到横轴正半轴的夹角。在第三象限，应取与横轴负半轴之间的锐角。`],
            [tex`This is the full angle. The reference angle is the acute angle from the terminal ray to the horizontal axis.`, tex`这是原角。参考角是终边与横轴所成的锐角。`],
            [tex`Use the horizontal axis. The terminal ray is just past $\pi$ radians.`, tex`请以横轴为基准。终边刚过 $\pi$ 弧度。`],
            null,
          ],
          marks: 1,
          seconds: 40,
          solution: [
            tex`The terminal ray is in the third quadrant. Its acute angle with the negative horizontal axis is $\dfrac{7\pi}{6}-\pi=\dfrac{\pi}{6}$.`,
            tex`角的终边在第三象限。终边与横轴负半轴所夹的锐角为 $\dfrac{7\pi}{6}-\pi=\dfrac{\pi}{6}$。`,
          ],
          retry: [
            tex`Measure from the negative horizontal axis at $\pi$ radians.`,
            tex`从 $\pi$ 弧度对应的横轴负半轴量到终边。`,
          ],
        },
        {
          id: 'p1-foundation-5-exact-quadrant-sine',
          number: 3,
          skill: ['Apply the quadrant sign to an exact value', '根据象限确定三角函数精确值的正负'],
          context: tex`The angle $300^\circ$ has reference angle $60^\circ$.`,
          prompt: tex`Find the exact value of $\sin 300^\circ$.`,
          answer: { type: 'exact', expected: '-sqrt(3)/2' },
          marks: 1,
          seconds: 45,
          solution: [
            tex`The terminal point is below the horizontal axis in the fourth quadrant, so $\sin 300^\circ=-\sin 60^\circ=-\dfrac{\sqrt{3}}{2}$.`,
            tex`终边在第四象限，单位圆上的对应点位于横轴下方。所以 $\sin 300^\circ=-\sin 60^\circ=-\dfrac{\sqrt{3}}{2}$。`,
          ],
          retry: [
            tex`First recall $\sin 60^\circ$. Then decide the sign from the vertical coordinate in the fourth quadrant.`,
            tex`先回忆 $\sin 60^\circ$，再根据第四象限的纵坐标判断正负。`,
          ],
        },
      ],
    },
    {
      id: 'principal-values-and-basic-graphs',
      title: ['Principal values and basic graphs', '反三角函数主值与基本图像'],
      questions: [
        {
          id: 'p1-foundation-5-cosine-principal-range',
          number: 20,
          skill: ['Select the inverse cosine result in its principal range', '在反余弦的主值范围内选角'],
          prompt: tex`What is $\cos^{-1}(-\dfrac12)$ in degrees?`,
          answer: {
            type: 'choice',
            options: [tex`$60^\circ$`, tex`$120^\circ$`, tex`$240^\circ$`, tex`$-120^\circ$`],
            correct: 1,
          },
          optionRetry: [
            [tex`$\cos 60^\circ$ is positive. Within the principal range, look for an obtuse angle.`, tex`$\cos 60^\circ$ 为正。请在主值范围内找一个钝角。`],
            null,
            [tex`This angle has the required cosine, but inverse cosine takes a value in $[0^\circ,180^\circ]$.`, tex`这个角的余弦符合要求。反余弦的主值范围是 $[0^\circ,180^\circ]$。`],
            [tex`Cosine is even, so this negative angle has the required cosine. Inverse cosine uses the nonnegative angle in its principal range.`, tex`余弦是偶函数，所以这个负角的余弦符合要求。反余弦应在主值范围内取非负角。`],
          ],
          marks: 1,
          seconds: 35,
          solution: [
            tex`The principal range of inverse cosine is $[0^\circ,180^\circ]$. In this range, $\cos(180^\circ-60^\circ)=-\dfrac12$, so the result is $120^\circ$.`,
            tex`反余弦的主值范围是 $[0^\circ,180^\circ]$。在此范围内，$\cos(180^\circ-60^\circ)=-\dfrac12$，所以主值为 $120^\circ$。`,
          ],
          retry: [
            'Check both the cosine value and the principal range of inverse cosine.',
            '同时检查余弦值和反余弦的主值范围。',
          ],
        },
        {
          id: 'p1-foundation-5-inverse-sine-principal-value',
          number: 4,
          skill: ['Choose the principal value of inverse sine', '按主值范围确定反正弦值'],
          prompt: tex`Find $\sin^{-1}\left(-\dfrac{\sqrt{3}}{2}\right)$ in degrees.`,
          answer: {
            type: 'choice',
            options: [
              tex`$60^\circ$`,
              tex`$-120^\circ$`,
              tex`$-60^\circ$`,
              tex`$240^\circ$`,
            ],
            correct: 2,
          },
          optionRetry: [
            [tex`Check the sign of $\sin 60^\circ$. You need a negative sine value.`, tex`检查 $\sin 60^\circ$ 的符号。这里需要正弦值为负的角。`],
            [tex`This angle has the required sine, but it lies below the lower principal bound $-90^\circ$.`, tex`这个角的正弦符合要求，但小于反正弦主值的下界 $-90^\circ$。`],
            null,
            [tex`This angle has the required sine. Inverse sine selects its principal value between $-90^\circ$ and $90^\circ$.`, tex`这个角的正弦符合要求。反正弦取 $-90^\circ$ 到 $90^\circ$ 内的主值。`],
          ],
          marks: 1,
          seconds: 45,
          solution: [
            tex`The output of inverse sine is in $[-90^\circ,90^\circ]$. The angle in this interval with sine $-\dfrac{\sqrt{3}}{2}$ is $-60^\circ$.`,
            tex`反正弦的主值范围为 $[-90^\circ,90^\circ]$。这个范围内正弦值为 $-\dfrac{\sqrt{3}}{2}$ 的角是 $-60^\circ$。`,
          ],
          retry: [
            tex`Use the principal range $[-90^\circ,90^\circ]$ and choose the angle with the required negative sine value.`,
            tex`在主值范围 $[-90^\circ,90^\circ]$ 内，找一个正弦值等于题中所给负值的角。`,
          ],
        },
        {
          id: 'p1-foundation-5-tangent-undefined',
          number: 5,
          skill: ['Locate an angle where tangent is undefined', '找出正切函数无定义的角'],
          context: tex`Let $0^\circ\leq x<180^\circ$.`,
          prompt: tex`Find the value of $x$, in degrees, for which $\tan x$ is undefined.`,
          answer: { type: 'number', expected: 90, unit: 'degree' },
          marks: 1,
          seconds: 40,
          solution: [
            tex`In $\tan x=\dfrac{\sin x}{\cos x}$, the denominator is zero at $x=90^\circ$ in this interval. The graph of $y=\tan x$ has a vertical asymptote there.`,
            tex`在 $\tan x=\dfrac{\sin x}{\cos x}$ 中，给定区间里只有 $x=90^\circ$ 使分母为零。$y=\tan x$ 图像在此处有一条竖直渐近线。`,
          ],
          retry: [
            'Write the tangent function as a quotient. Check which function is in the denominator and when it is zero.',
            '分式在分母为零时无定义。先确认正切写成比值后，哪个函数在分母。',
          ],
        },
      ],
    },
    {
      id: 'transforming-trig-graphs',
      title: ['Transforming trig graphs', '三角函数图像变换'],
      questions: [
        {
          id: 'p1-foundation-5-transformed-amplitude',
          number: 6,
          skill: ['Read amplitude from the signed cosine coefficient', '由余弦项系数求振幅'],
          prompt: tex`Find the amplitude of the graph $y=2-3\cos(4x)$.`,
          answer: {
            type: 'choice',
            options: [
              tex`$3$`,
              tex`$-3$`,
              tex`$6$`,
              tex`$2$`,
            ],
            correct: 0,
          },
          optionRetry: [
            null,
            [tex`Amplitude is a distance and is positive. Take the magnitude of the coefficient of cosine.`, tex`振幅是正的距离。取余弦系数的绝对值。`],
            [tex`This is the full distance from trough to peak. Measure from the midline to a peak.`, tex`这是从波谷到波峰的全高。振幅从中线量到波峰。`],
            [tex`This constant gives the height of the midline. Measure how far the curve moves from that height.`, tex`这个常数给出中线高度。振幅是曲线偏离中线的最大距离。`],
          ],
          marks: 1,
          seconds: 35,
          solution: [
            tex`The distance from the midline to a peak is the absolute value of the coefficient of cosine, so the amplitude is $|-3|=3$.`,
            tex`从中线到峰值的距离等于余弦项系数的绝对值，所以振幅为 $|-3|=3$。`,
          ],
          retry: [
            'Amplitude is a distance measured from the midline. Take the absolute value of the coefficient outside cosine.',
            '振幅是从中线量出的距离。取余弦函数外面的系数的绝对值。',
          ],
        },
        {
          id: 'p1-foundation-5-transformed-period',
          number: 7,
          skill: ['Find the new period after a horizontal scaling', '求水平伸缩后的周期'],
          prompt: tex`Find the smallest positive period of $y=2-3\cos(4x)$. Give your answer in exact form, in radians.`,
          answer: { type: 'exact', expected: 'pi/2', unit: 'radian' },
          marks: 1,
          seconds: 45,
          solution: [
            tex`One cosine cycle requires a change of $2\pi$ in $4x$. Thus $4T=2\pi$ and the period is $T=\dfrac{\pi}{2}$.`,
            tex`余弦函数完成一个周期需要 $4x$ 改变 $2\pi$。所以 $4T=2\pi$，周期为 $T=\dfrac{\pi}{2}$。`,
          ],
          retry: [
            tex`Check the change required in $4x$ for one full cycle. Divide that change by $4$ to find the change in $x$.`,
            tex`先确定走完一个周期时 $4x$ 要改变多少，再除以 $4$ 得到 $x$ 的变化量。`,
          ],
        },
        {
          id: 'p1-foundation-5-transformed-midline',
          number: 8,
          skill: ['Read the height of a transformed graph’s midline', '读出变换后图像的中线高度'],
          prompt: tex`Find the $y$-coordinate of the midline of $y=2-3\cos(4x)$.`,
          answer: {
            type: 'choice',
            options: [
              tex`$-3$`,
              tex`$4$`,
              tex`$0$`,
              tex`$2$`,
            ],
            correct: 3,
          },
          optionRetry: [
            [tex`The cosine coefficient affects the size and orientation of the oscillation. The separate constant moves the midline.`, tex`余弦系数影响振幅和图像方向。单独加上的常数改变中线。`],
            [tex`The factor inside the brackets changes the period. The midline depends on the shift outside the cosine.`, tex`括号里的倍数改变周期。中线取决于余弦函数外的平移量。`],
            [tex`The unshifted cosine graph has midline $y=0$. Account for the upward shift by $2$.`, tex`余弦原图像的中线是 $y=0$。还要计入向上平移 $2$。`],
            null,
          ],
          marks: 1,
          seconds: 35,
          solution: [
            tex`The cosine term oscillates around zero. The vertical shift takes that centre to $y=2$.`,
            tex`余弦项以零为中心振荡。竖直平移后，图像的中线为 $y=2$。`,
          ],
          retry: [
            'Look for the constant added outside the cosine term. It fixes the centre of the oscillation.',
            '找余弦项外面加上的常数。它决定图像上下振荡的中心高度。',
          ],
        },
        {
          id: 'p1-foundation-5-transformed-range',
          number: 9,
          skill: ['Find the range of a vertically transformed sine graph', '求竖直变换后正弦函数的值域'],
          context: tex`The function $f(x)=3+2\sin(3x)$ is defined for all real $x$.`,
          prompt: tex`Which interval gives the range of $f$?`,
          answer: {
            type: 'choice',
            options: [
              tex`$[-2,2]$`,
              tex`$(1,5)$`,
              tex`$[1,5]$`,
              tex`$[3,5]$`,
            ],
            correct: 2,
          },
          optionRetry: [
            [tex`This gives the outputs of $2\sin(3x)$ before the shift. Add $3$ at both ends.`, tex`这是 $2\sin(3x)$ 平移前的输出范围。两端都要加 $3$。`],
            [tex`Both extreme sine values are attained, so the new endpoints are included.`, tex`正弦的两个最值都能取到，因此新值域应包含端点。`],
            null,
            [tex`The sine term can be negative. Find the value when $\sin(3x)=-1$.`, tex`正弦项可以为负。请代入 $\sin(3x)=-1$ 求下界。`],
          ],
          marks: 1,
          seconds: 55,
          solution: [
            tex`Sine attains both $-1$ and $1$. Thus $3+2(-1)\leq f(x)\leq 3+2(1)$, giving the range $[1,5]$.`,
            tex`正弦函数能取到 $-1$ 和 $1$。因此 $3+2(-1)\leq f(x)\leq 3+2(1)$，值域为 $[1,5]$。`,
          ],
          retry: [
            tex`Substitute the two extreme sine values, $-1$ and $1$. Both endpoints of the new range can be reached.`,
            tex`分别代入正弦的两个极值 $-1$ 和 $1$。新值域的两个端点都能取到。`,
          ],
        },
      ],
    },
    {
      id: 'identities',
      title: ['Trigonometric identities', '三角恒等式'],
      questions: [
        {
          id: 'p1-foundation-5-find-squared-sine',
          number: 21,
          skill: ['Find a squared sine from a known squared cosine', '由余弦平方值求正弦平方值'],
          context: tex`For an angle $\alpha$, $\cos^2\alpha=\dfrac59$.`,
          prompt: tex`What is $\sin^2\alpha$?`,
          answer: {
            type: 'choice',
            options: [tex`$\dfrac59$`, tex`$\dfrac{14}{9}$`, tex`$\pm\dfrac23$`, tex`$\dfrac49$`],
            correct: 3,
          },
          optionRetry: [
            [tex`This is the value of $\cos^2\alpha$. Use the sum of the two squares to find the other value.`, tex`这是 $\cos^2\alpha$ 的值。请用两个平方的和求另一项。`],
            [tex`To isolate $\sin^2\alpha$, subtract $\cos^2\alpha$ from $1$.`, tex`要单独求出 $\sin^2\alpha$，应从 $1$ 中减去 $\cos^2\alpha$。`],
            [tex`This step would be used to find $\sin\alpha$. The question asks for the already-squared value $\sin^2\alpha$.`, tex`这一步是为了求 $\sin\alpha$。题目要的是平方后的值 $\sin^2\alpha$。`],
            null,
          ],
          marks: 1,
          seconds: 30,
          solution: [
            tex`The identity $\sin^2\alpha+\cos^2\alpha=1$ gives $\sin^2\alpha=1-\dfrac59=\dfrac49$.`,
            tex`由恒等式 $\sin^2\alpha+\cos^2\alpha=1$，得 $\sin^2\alpha=1-\dfrac59=\dfrac49$。`,
          ],
          retry: [
            tex`Use the identity that adds the squares of sine and cosine. Keep $\sin^2\alpha$ in your answer.`,
            tex`用正弦平方与余弦平方相加的恒等式，求出 $\sin^2\alpha$。`,
          ],
        },
        {
          id: 'p1-foundation-5-square-identity',
          number: 10,
          skill: ['Rewrite a squared cosine using the sine value', '用正弦值改写余弦平方'],
          context: tex`Let $x=\sin\theta$.`,
          prompt: tex`Write $\cos^2\theta$ in terms of $x$.`,
          answer: {
            type: 'choice',
            options: [
              tex`$1-x$`,
              tex`$1-x^2$`,
              tex`$(1-x)^2$`,
              tex`$x^2-1$`,
            ],
            correct: 1,
          },
          optionRetry: [
            [tex`The identity uses $\sin^2\theta$. Substituting $x$ for $\sin\theta$ gives $x^2$ for that term.`, tex`恒等式用到 $\sin^2\theta$。用 $x$ 代替 $\sin\theta$ 后，该项为 $x^2$。`],
            null,
            [tex`Only the sine term is squared in the original identity. Isolate $\cos^2\theta$ by subtracting $\sin^2\theta$ from both sides.`, tex`原恒等式中的正弦项本身是平方项。两边同减 $\sin^2\theta$，得到 $\cos^2\theta$。`],
            [tex`Start from $\cos^2\theta=1-\sin^2\theta$. Subtract the squared sine from $1$.`, tex`从 $\cos^2\theta=1-\sin^2\theta$ 出发，用 $1$ 减去正弦的平方。`],
          ],
          marks: 1,
          seconds: 40,
          solution: [
            tex`From $\sin^2\theta+\cos^2\theta=1$, subtract $\sin^2\theta$ to get $\cos^2\theta=1-\sin^2\theta=1-x^2$.`,
            tex`由 $\sin^2\theta+\cos^2\theta=1$，两边减去 $\sin^2\theta$，得 $\cos^2\theta=1-\sin^2\theta=1-x^2$。`,
          ],
          retry: [
            tex`The identity contains $\sin^2\theta$. Replace that whole term by $x^2$.`,
            tex`恒等式中出现的是 $\sin^2\theta$，应把整个平方项换成 $x^2$。`,
          ],
        },
        {
          id: 'p1-foundation-5-tangent-ratio',
          number: 11,
          skill: ['Use the tangent quotient identity', '使用正切的比值恒等式'],
          context: tex`For an angle $\theta$, $\sin\theta=\dfrac{5}{13}$ and $\cos\theta=-\dfrac{12}{13}$.`,
          prompt: tex`Find the exact value of $\tan\theta$.`,
          answer: { type: 'exact', expected: '-5/12' },
          marks: 1,
          seconds: 45,
          solution: [
            tex`Since $\cos\theta\ne0$, divide sine by cosine: $\tan\theta=\dfrac{5}{13}\div\left(-\dfrac{12}{13}\right)=-\dfrac{5}{12}$.`,
            tex`因为 $\cos\theta\ne0$，用正弦除以余弦。$\tan\theta=\dfrac{5}{13}\div\left(-\dfrac{12}{13}\right)=-\dfrac{5}{12}$。`,
          ],
          retry: [
            'Put sine in the numerator and cosine in the denominator. A positive number divided by a negative number gives a negative result.',
            '正弦放在分子，余弦放在分母。正数除以负数的结果为负数。',
          ],
        },
      ],
    },
    {
      id: 'equations-on-an-interval',
      title: ['Trigonometric equations on an interval', '给定区间内的三角方程'],
      questions: [
        {
          id: 'p1-foundation-5-cosine-crossings',
          number: 12,
          skill: ['Use a cosine graph to find all solutions', '用余弦图像找出方程的全部解'],
          context: tex`The figure shows $y=\cos x$ and $y=-\dfrac{\sqrt{2}}{2}$ on $0^\circ\leq x<360^\circ$.`,
          prompt: tex`Use the graph to select the option that gives every solution of $\cos x=-\dfrac{\sqrt{2}}{2}$.`,
          figure: { type: 'cosine', level: -Math.SQRT2 / 2 },
          answer: {
            type: 'choice',
            options: [
              tex`$45^\circ$ and $315^\circ$`,
              tex`$90^\circ$ and $270^\circ$`,
              tex`$135^\circ$ only`,
              tex`$135^\circ$ and $225^\circ$`,
            ],
            correct: 3,
          },
          optionRetry: [
            [tex`At these two angles the curve is above the horizontal axis. Follow the line for the given negative height.`, tex`在这两个角，曲线位于横轴上方。请沿题给负高度的水平线读数。`],
            [tex`These are where the curve meets the horizontal axis. The marked line lies below it.`, tex`这是曲线与横轴的交点。题目所标的水平线在横轴下方。`],
            [tex`The left intersection is correct. Continue along the line past $180^\circ$ to find the other intersection.`, tex`左侧交点正确。沿水平线越过 $180^\circ$，找右侧的另一个交点。`],
            null,
          ],
          marks: 2,
          seconds: 65,
          solution: [
            tex`Follow the horizontal line to each intersection. The left intersection is halfway between $90^\circ$ and $180^\circ$. The right intersection is halfway between $180^\circ$ and $270^\circ$. Their $x$-coordinates are $135^\circ$ and $225^\circ$.`,
            tex`沿水平线找到两个交点。左侧交点在 $90^\circ$ 与 $180^\circ$ 正中间，右侧交点在 $180^\circ$ 与 $270^\circ$ 正中间。读得横坐标分别为 $135^\circ$ 和 $225^\circ$。`,
          ],
          retry: [
            tex`Follow the horizontal line on both sides of $180^\circ$. For each intersection, read its $x$-coordinate from the axis.`,
            tex`沿着水平线检查 $180^\circ$ 的两侧，从每个交点向横轴作垂线读数。`,
          ],
        },
        {
          id: 'p1-foundation-5-inner-angle-interval',
          number: 13,
          skill: ['Find the interval for the inner angle', '换算括号内角度的取值区间'],
          context: tex`Let $u=3x-30^\circ$, where $10^\circ\leq x<70^\circ$.`,
          prompt: tex`Find the interval of possible values of $u$. Give the bounds in degrees.`,
          answer: {
            type: 'intervals',
            expected: [{ min: 0, max: 180, includeMin: true, includeMax: false }],
            unit: 'degree',
            variable: 'u',
          },
          marks: 1,
          seconds: 55,
          solution: [
            tex`Multiply each part of $10^\circ\leq x<70^\circ$ by $3$ and subtract $30^\circ$. This gives $0^\circ\leq u<180^\circ$, or $[0^\circ,180^\circ)$.`,
            tex`将 $10^\circ\leq x<70^\circ$ 的三部分都乘以 $3$，再减去 $30^\circ$。得到 $0^\circ\leq u<180^\circ$，即 $[0^\circ,180^\circ)$。`,
          ],
          retry: [
            tex`Apply $3x-30^\circ$ to both bounds. Since $3>0$, the bound that was excluded stays excluded.`,
            tex`把两个边界分别代入 $3x-30^\circ$。因为 $3>0$，原来不取的上端点仍然不取。`,
          ],
        },
        {
          id: 'p1-foundation-5-recover-radian-roots',
          number: 14,
          skill: ['Recover the original angles from given inner angles', '由已知内角反求原方程的解'],
          context: tex`Let $u=2x+\dfrac{\pi}{4}$ with $0\leq x<\pi$. On $\dfrac{\pi}{4}\leq u<\dfrac{9\pi}{4}$, the solutions of $\tan u=-1$ are $\dfrac{3\pi}{4}$ and $\dfrac{7\pi}{4}$.`,
          prompt: tex`Find the corresponding values of $x$. Give your answers in exact form, in radians.`,
          answer: { type: 'set', expected: ['pi/4', '3*pi/4'], unit: 'radian' },
          marks: 2,
          seconds: 65,
          solution: [
            tex`If $2x+\dfrac{\pi}{4}=\dfrac{3\pi}{4}$, then $2x=\dfrac{\pi}{2}$ and $x=\dfrac{\pi}{4}$. If $2x+\dfrac{\pi}{4}=\dfrac{7\pi}{4}$, then $2x=\dfrac{3\pi}{2}$ and $x=\dfrac{3\pi}{4}$. Both satisfy $0\leq x<\pi$.`,
            tex`若 $2x+\dfrac{\pi}{4}=\dfrac{3\pi}{4}$，则 $2x=\dfrac{\pi}{2}$，所以 $x=\dfrac{\pi}{4}$。若 $2x+\dfrac{\pi}{4}=\dfrac{7\pi}{4}$，则 $2x=\dfrac{3\pi}{2}$，所以 $x=\dfrac{3\pi}{4}$。两者都在 $0\leq x<\pi$ 内。`,
          ],
          retry: [
            tex`The given angles equal $2x+\dfrac{\pi}{4}$. Subtract $\dfrac{\pi}{4}$ first, then divide by $2$.`,
            tex`题目给出的是 $2x+\dfrac{\pi}{4}$ 的值，先减去 $\dfrac{\pi}{4}$，再除以 $2$。`,
          ],
        },
        {
          id: 'p1-foundation-5-preserve-zero-product-branches',
          number: 15,
          skill: ['Identify both branches of a factorised trig equation', '识别因式分解后三角方程的两个分支'],
          prompt: tex`Which condition is equivalent to $\sin x(2\cos x+\sqrt{3})=0$?`,
          answer: {
            type: 'choice',
            options: [
              tex`$\cos x=-\dfrac{\sqrt{3}}{2}$`,
              tex`$\sin x=0\ \text{or}\ \cos x=-\dfrac{\sqrt{3}}{2}$`,
              tex`$\sin x=0\ \text{or}\ \cos x=\dfrac{\sqrt{3}}{2}$`,
              tex`$\sin x=0\ \text{and}\ \cos x=-\dfrac{\sqrt{3}}{2}$`,
            ],
            correct: 1,
          },
          optionRetry: [
            [tex`This keeps the cosine branch. The product also vanishes whenever $\sin x=0$.`, tex`这里保留了余弦分支。当 $\sin x=0$ 时，乘积也为零。`],
            null,
            [tex`The two branches are needed. In the second branch, move $+\sqrt3$ across the equals sign before dividing by $2$.`, tex`需要两个分支。在第二个分支中，将 $+\sqrt3$ 移项后再除以 $2$。`],
            [tex`One zero factor is sufficient. Join the two conditions with “or”.`, tex`只要一个因式为零即可。用「或」连接两个条件。`],
          ],
          marks: 1,
          seconds: 45,
          solution: [
            tex`The product is zero when at least one factor is zero. Therefore $\sin x=0$ or $2\cos x+\sqrt{3}=0$, which gives $\cos x=-\dfrac{\sqrt{3}}{2}$ in the second branch.`,
            tex`乘积为零，只需要至少一个因式为零。因此 $\sin x=0$ 或 $2\cos x+\sqrt{3}=0$。第二个分支化简为 $\cos x=-\dfrac{\sqrt{3}}{2}$。`,
          ],
          retry: [
            tex`Keep the branch where $\sin x=0$. In the other branch, check the sign after subtracting $\sqrt{3}$ from both sides.`,
            tex`保留 $\sin x=0$ 这一支。另一支两边同时减去 $\sqrt{3}$ 后，留意符号。`,
          ],
        },
      ],
    },
    {
      id: 'sketching-trig-graphs',
      title: ['Sketching a transformed trig graph', '草绘变换后的三角函数图像'],
      questions: [
        {
          id: 'p1-foundation-5-shifted-tangent-asymptote',
          number: 22,
          skill: ['Locate an asymptote after a horizontal translation', '判断水平平移后的正切渐近线'],
          context: tex`The graph $y=\tan(x-\dfrac{\pi}{6})$ is drawn for $0<x<\pi$.`,
          prompt: 'Which equation gives its vertical asymptote in this interval?',
          answer: {
            type: 'choice',
            options: [tex`$x=\dfrac{\pi}{2}$`, tex`$x=\dfrac{\pi}{3}$`, tex`$x=\dfrac{2\pi}{3}$`, tex`$x=\dfrac{\pi}{6}$`],
            correct: 2,
          },
          optionRetry: [
            [tex`$\dfrac{\pi}{2}$ is the inner angle where tangent is undefined. Set the bracket as a whole equal to $\dfrac{\pi}{2}$.`, tex`$\dfrac{\pi}{2}$ 是使正切无定义的括号内角度。请令整个括号等于 $\dfrac{\pi}{2}$。`],
            [tex`The shift in $y=\tan\left(x-\frac{\pi}{6}\right)$ is to the right. Move the original asymptote in that direction.`, tex`$y=\tan\left(x-\frac{\pi}{6}\right)$ 是向右平移。原渐近线也要向右移。`],
            null,
            [tex`At this value the inner angle is zero and the graph crosses the axis. For an asymptote, the inner tangent must be undefined.`, tex`此时括号内的角为零，图像与横轴相交。渐近线对应正切无定义的内角。`],
          ],
          marks: 1,
          seconds: 40,
          solution: [
            tex`Set $x-\dfrac{\pi}{6}=\dfrac{\pi}{2}$. This gives $x=\dfrac{2\pi}{3}$, the only such value in the stated interval. The asymptotes are spaced $\pi$ apart.`,
            tex`令 $x-\dfrac{\pi}{6}=\dfrac{\pi}{2}$，得 $x=\dfrac{2\pi}{3}$。相邻渐近线相隔 $\pi$，所以这是给定区间内唯一的一条。`,
          ],
          retry: [
            'Use the inner angle where the original tangent is undefined. Account for the horizontal translation.',
            '先用原正切函数无定义的角，再计入水平平移。',
          ],
        },
        {
          id: 'p1-foundation-5-tangent-branch-behaviour',
          number: 23,
          skill: ['Identify the behaviour of a tangent branch near its asymptote', '判断正切图像靠近渐近线时的走势'],
          context: tex`Consider $y=\tan(2x)$ for $0<x<\dfrac{\pi}{4}$.`,
          prompt: tex`What happens to $y$ as $x$ approaches $\dfrac{\pi}{4}$ from below?`,
          answer: {
            type: 'choice',
            options: [
              'It increases without bound.',
              'It decreases without bound.',
              'It approaches 1.',
              'It approaches 0.',
            ],
            correct: 0,
          },
          optionRetry: [
            null,
            [tex`The angle $2x$ is just below $\dfrac{\pi}{2}$. Both $\sin(2x)$ and $\cos(2x)$ are positive there.`, tex`$2x$ 从下方接近 $\dfrac{\pi}{2}$。此处 $\sin(2x)$ 和 $\cos(2x)$ 都为正。`],
            [tex`The height $1$ occurs at $2x=\dfrac{\pi}{4}$. Near the boundary in the question, $2x$ is approaching $\dfrac{\pi}{2}$.`, tex`图像在 $2x=\dfrac{\pi}{4}$ 时高度为 $1$。题设右端附近，$2x$ 正接近 $\dfrac{\pi}{2}$。`],
            [tex`The value $0$ occurs at the left end, where $2x=0$. Check the limiting angle at the right end.`, tex`$0$ 对应左端 $2x=0$。请检查右端趋近的角。`],
          ],
          marks: 1,
          seconds: 40,
          solution: [
            tex`As $x$ approaches $\dfrac{\pi}{4}$ from below, $2x$ approaches $\dfrac{\pi}{2}$ from below. In $\tan(2x)=\dfrac{\sin(2x)}{\cos(2x)}$ the numerator approaches $1$ and the denominator approaches $0$ through positive values. So $y$ increases without bound.`,
            tex`$x$ 从左侧接近 $\dfrac{\pi}{4}$ 时，$2x$ 从下方接近 $\dfrac{\pi}{2}$。在 $\tan(2x)=\dfrac{\sin(2x)}{\cos(2x)}$ 中，分子趋近 $1$，分母从正侧趋近 $0$，因此 $y$ 越来越大且没有上界。`,
          ],
          retry: [
            'Find the angle approached by the whole argument. Use sine divided by cosine to check the sign and size of the result.',
            '先判断整个内角趋近的值，再用正弦除以余弦来判断结果的符号和大小。',
          ],
        },
        {
          id: 'p1-foundation-5-sketch-shifted-tangent',
          number: 16,
          skill: ['Sketch one branch of a shifted tangent graph', '草绘平移后的正切图像的一个分支'],
          prompt: tex`Sketch $y=\tan\left(x+\dfrac{\pi}{4}\right)$ for $-\dfrac{3\pi}{4}<x<\dfrac{\pi}{4}$.`,
          answer: {
            type: 'trig-sketch',
            graph: { xBounds: [-3 * Math.PI / 4, Math.PI / 4], yBounds: [-4, 4], shift: Math.PI / 4 },
          },
          marks: 2,
          seconds: 90,
          solution: [
            tex`The graph of $y=\tan x$ shifts left by $\dfrac{\pi}{4}$. The $x$-intercept is at $x=-\dfrac{\pi}{4}$. The increasing branch approaches the vertical asymptotes at $x=-\dfrac{3\pi}{4}$ and $x=\dfrac{\pi}{4}$.`,
            tex`把 $y=\tan x$ 的图像向左平移 $\dfrac{\pi}{4}$。图像在 $x=-\dfrac{\pi}{4}$ 处与横轴相交，并在两条竖直渐近线 $x=-\dfrac{3\pi}{4}$ 与 $x=\dfrac{\pi}{4}$ 之间递增。`,
          ],
          retry: [
            tex`Set the argument $x+\dfrac{\pi}{4}$ to zero for the intercept. Check the behaviour as the argument approaches $-\dfrac{\pi}{2}$ and $\dfrac{\pi}{2}$.`,
            tex`先令括号内的角 $x+\dfrac{\pi}{4}$ 为零，找出图像与横轴的交点。再看括号内的角趋近 $-\dfrac{\pi}{2}$ 和 $\dfrac{\pi}{2}$ 时，图像如何变化。`,
          ],
        },
      ],
    },
  ],
}
