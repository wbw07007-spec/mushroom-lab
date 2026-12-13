import type { P1LearningGroup } from './p1-learning-types.ts'
import type { QuestionTranslation } from './types.ts'

const tex = String.raw
const parabola = Array.from({ length: 41 }, (_, index) => {
  const x = index / 20
  return [x, x * x] as const
})

export const groups: readonly P1LearningGroup[] = [
  {
    title: ['Antiderivatives and bounds', '原函数与积分上下限'],
    lessons: [
      {
        id: 'reverse-power-rule',
        title: ['Reverse the power rule', '幂函数积分'],
        objective: ['Integrate each power with its correct coefficient.', '逐项积分，确定每一项的新系数。'],
        rule: [
          tex`On an interval where the powers are defined, use $\int x^n\,\mathrm dx=\dfrac{x^{n+1}}{n+1}+C$ for $n\ne-1$. Divide by the new exponent.`,
          tex`在幂函数有定义的区间内，当 $n\ne-1$ 时，$\int x^n\,\mathrm dx=\dfrac{x^{n+1}}{n+1}+C$。先把指数加一，再除以新指数。`,
        ],
        notePage: 25,
        example: {
          prompt: [tex`Find $\int(9\sqrt{x}-6x^{-3})\,\mathrm dx$ for $x>0$.`, tex`已知 $x>0$，求 $\int(9\sqrt{x}-6x^{-3})\,\mathrm dx$。`],
          steps: [
            { math: tex`\sqrt{x}=x^{\frac12}`, reason: ['Write both terms as powers.', '把根式也改写成幂。'] },
            { math: tex`I=\dfrac{9x^{\frac32}}{\frac32}-\dfrac{6x^{-2}}{-2}+C`, reason: [tex`Call the integral $I$. Divide each term by its new exponent, $\tfrac32$ or $-2$.`, tex`将所求积分记为 $I$。两项分别除以新指数 $\tfrac32$ 和 $-2$。`] },
            { math: tex`I=6x^{\frac32}+3x^{-2}+C`, reason: ['The second coefficient is positive because both signs were negative.', '第二项中两个负数相除，系数为正。'] },
          ],
        },
        practice: ['p1-foundation-9-negative-power-antiderivative', 'p1-foundation-9-fractional-power-coefficient', 'p1-foundation-9-polynomial-antiderivative'],
      },
      {
        id: 'integrate-linear-power',
        title: ['Integrate a power of a linear expression', '一次式的幂积分'],
        objective: ['Allow for the coefficient inside a bracket when integrating.', '积分时正确处理括号内的一次项系数。'],
        rule: [
          tex`For $(ax+b)^n$ with $a\ne0$ and $n\ne-1$, raise the power by one and divide by both $n+1$ and $a$ on an interval where the powers are defined.`,
          tex`对于 $(ax+b)^n$，其中 $a\ne0$ 且 $n\ne-1$，在幂有定义的区间内，将指数加一，再除以新指数 $n+1$ 和一次项系数 $a$。`,
        ],
        notePage: 25,
        example: {
          prompt: [tex`Find $\int(5-2x)^2\,\mathrm dx$.`, tex`求 $\int(5-2x)^2\,\mathrm dx$。`],
          steps: [
            { math: tex`a=-2,\quad n+1=3`, reason: ['Keep the sign of the inner gradient.', '读出一次项系数，保留负号。'] },
            { math: tex`I=\dfrac{(5-2x)^3}{(-2)(3)}+C`, reason: [tex`For the integral $I$, divide by the inner gradient as well as the new exponent.`, tex`将所求积分记为 $I$。分母写成一次项系数与新指数的乘积。`] },
            { math: tex`I=-\dfrac{(5-2x)^3}{6}+C`, reason: [tex`Differentiating the cube produces the factor $3(-2)$, cancelling the coefficient.`, tex`对三次幂求导会产生因子 $3(-2)$，恰好与前面的系数相消。`] },
          ],
        },
        practice: [
          {
            id: 'p1-learn-9-linear-factor',
            number: 1,
            skill: ['Find the coefficient after integrating a bracket', '求一次式的幂积分后的系数'],
            context: tex`$\int (8-3x)^3\,\mathrm dx=k(8-3x)^4+C$.`,
            prompt: 'Find the exact value of $k$.',
            answer: { type: 'exact', expected: '-1/12' },
            marks: 1, seconds: 40,
            solution: [tex`Differentiating the right-hand side gives a factor of $4(-3)k$. Hence $-12k=1$ and $k=-\dfrac1{12}$.`, tex`对右边求导会产生系数 $4(-3)k$。因此 $-12k=1$，得到 $k=-\dfrac1{12}$。`],
            retry: [tex`Which number multiplies $x$ inside the bracket? Check its sign and the new exponent.`, tex`括号内 $x$ 的系数是多少？检查这个系数的符号和新指数。`],
          },
          'p1-foundation-9-linear-power-antiderivative',
        ],
      },
      {
        id: 'integration-constant',
        title: ['Find the constant of integration', '确定积分常数'],
        objective: ['Use a given point to identify one curve from a family.', '用曲线上的已知点确定积分常数。'],
        rule: [
          tex`If $y=F(x)+C$ passes through $(a,b)$, then $b=F(a)+C$. Use the equation for the height of the curve.`,
          tex`若曲线 $y=F(x)+C$ 经过 $(a,b)$，则 $b=F(a)+C$。把已知点代入积分后的曲线方程。`,
        ],
        notePage: 25,
        example: {
          prompt: [tex`A curve has $\dfrac{dy}{dx}=4x+3$ and passes through $(-2,7)$. Find its equation.`, tex`已知曲线满足 $\dfrac{dy}{dx}=4x+3$ 且经过 $(-2,7)$，求曲线方程。`],
          steps: [
            { math: tex`y=2x^2+3x+C`, reason: ['Integrate the gradient and include an arbitrary constant.', '对导函数积分，保留任意常数。'] },
            { math: tex`7=2(-2)^2+3(-2)+C`, reason: [tex`Use both coordinates of $(-2,7)$.`, tex`将 $(-2,7)$ 的横、纵坐标同时代入。`] },
            { math: tex`C=7-8+6=5`, reason: ['Isolate the constant.', '移项求出积分常数。'] },
            { math: tex`y=2x^2+3x+5`, reason: ['Write the equation of the required curve.', '把求出的常数代回，写出曲线方程。'] },
          ],
        },
        practice: [
          'p1-foundation-9-integration-constant',
          {
            id: 'p1-learn-9-point-constant',
            number: 2,
            skill: ['Determine the constant using a point', '由已知点求积分常数'],
            context: tex`The curve $y=3x^2-5x+C$ passes through $(-1,5)$.`,
            prompt: 'Find $C$.',
            answer: { type: 'number', expected: -3 },
            marks: 1, seconds: 40,
            solution: [tex`$5=3(-1)^2-5(-1)+C=8+C$, so $C=-3$.`, tex`代入点的坐标得 $5=3(-1)^2-5(-1)+C=8+C$，所以 $C=-3$。`],
            retry: [tex`Put the negative input in brackets before squaring it or multiplying by $-5$.`, tex`代入负数时加括号，再分别平方、乘以 $-5$。`],
          },
        ],
      },
      {
        id: 'integral-bounds',
        title: ['Evaluate a definite integral', '代入积分上下限'],
        objective: ['Subtract the whole lower-bound value from the upper-bound value.', '用上限代入值减去完整的下限代入值。'],
        rule: [
          tex`If $F'(x)=f(x)$ and $f$ is continuous on $[a,b]$, then $\int_a^b f(x)\,\mathrm dx=F(b)-F(a)$. The constants cancel.`,
          tex`若 $F'(x)=f(x)$，且 $f$ 在 $[a,b]$ 上连续，则 $\int_a^b f(x)\,\mathrm dx=F(b)-F(a)$。两次代入的积分常数相消。`,
        ],
        notePage: 25,
        example: {
          prompt: [tex`Evaluate $\int_{-1}^2(2x+4)\,\mathrm dx$.`, tex`计算 $\int_{-1}^2(2x+4)\,\mathrm dx$。`],
          steps: [
            { math: tex`F(x)=x^2+4x`, reason: ['Find an antiderivative first.', '先求一个原函数。'] },
            { math: tex`F(2)=4+8=12`, reason: ['Evaluate at the upper bound.', '代入积分上限。'] },
            { math: tex`F(-1)=1-4=-3`, reason: ['Keep the sign of the lower-bound value.', '代入积分下限，保留计算结果的负号。'] },
            { math: tex`[x^2+4x]_{-1}^2=12-(-3)=15`, reason: ['Subtract the negative value in brackets.', '减去整个下限代入值，减负数相当于加正数。'] },
          ],
        },
        practice: [
          'p1-foundation-9-substitute-bounds',
          {
            id: 'p1-learn-9-signed-bounds',
            number: 2,
            skill: ['Evaluate a difference at two bounds', '计算上下限代入值之差'],
            context: tex`An antiderivative of $f(x)$ is $F(x)=2x^3-x^2-x$.`,
            prompt: tex`Evaluate $\int_{-1}^1 f(x)\,\mathrm dx$.`,
            answer: { type: 'number', expected: 2 },
            marks: 1, seconds: 50,
            solution: [tex`$F(1)=0$ and $F(-1)=-2-1+1=-2$. Hence $F(1)-F(-1)=0-(-2)=2$.`, tex`$F(1)=0$，$F(-1)=-2-1+1=-2$。所以 $F(1)-F(-1)=0-(-2)=2$。`],
            retry: [tex`Check the signs of $(-1)^3$ and $(-1)^2$ before subtracting the lower-bound value.`, tex`先检查 $(-1)^3$ 和 $(-1)^2$ 的符号，再减去下限代入值。`],
          },
        ],
      },
    ],
  },
  {
    title: ['Area', '平面图形面积'],
    lessons: [
      {
        id: 'area-between-curves',
        title: ['Area between two graphs', '两条曲线之间的面积'],
        objective: ['Use the height of a vertical strip to find an enclosed area.', '利用竖直窄条的高度求围成的面积。'],
        rule: [
          tex`Find the intersections, sketch both graphs and integrate the upper function minus the lower one. Split the interval wherever the order changes.`,
          tex`先求交点，再画图判断上下位置。用上方函数减下方函数后积分。上下关系改变时要分段。`,
        ],
        notePage: 26,
        example: {
          prompt: [tex`Find the area enclosed by $y=2x$ and $y=x^2$.`, tex`求 $y=2x$ 与 $y=x^2$ 所围成的面积。`],
          steps: [
            { math: tex`x^2=2x\ \Rightarrow\ x(x-2)=0`, reason: ['Equate the two heights to locate the intersections.', '令两个函数值相等，求交点横坐标。'] },
            { math: tex`x=0,\quad x=2`, reason: ['Sketch the graphs through the two intersections.', '经过这两个交点画出直线与抛物线。'] },
            { math: tex`A=\int_0^2(2x-x^2)\,\mathrm dx`, reason: [tex`The line is above the parabola between the intersections. At $x=1$ their heights are $2$ and $1$.`, tex`在两交点之间直线在上，抛物线在下。取 $x=1$ 检查，两者的高度分别是 $2$ 和 $1$。`] },
            { math: tex`A=\left[x^2-\dfrac{x^3}{3}\right]_0^2=4-\dfrac83=\dfrac43`, reason: ['Integrate the strip height and subtract the lower-bound value.', '对窄条高度积分，再用上限代入值减去下限代入值。'] },
          ],
          diagram: {
            afterStep: 2,
            prediction: [tex`At $x=1$, which graph is higher?`, tex`在 $x=1$ 处，哪条图像在上方？`],
            figure: {
              type: 'coordinate-grid', xBounds: [-1, 3], yBounds: [-1, 5],
              curves: [parabola], segments: [[[0, 0], [2, 4]]],
              regions: [parabola], guides: [[[1, 1], [1, 2]]],
            },
          },
        },
        practice: [
          'p1-foundation-9-area-between-curves',
          {
            id: 'p1-learn-9-strip-area',
            number: 2,
            skill: ['Integrate the difference between two heights', '对上下边界的高度差积分'],
            context: tex`For $0\le x\le3$, the upper boundary is $y=3x+1$ and the lower boundary is $y=x^2+1$.`,
            prompt: 'Find the exact area between the boundaries over this interval.',
            answer: { type: 'exact', expected: '9/2' },
            marks: 2, seconds: 75,
            solution: [
              tex`The strip height is $(3x+1)-(x^2+1)=3x-x^2$. The area is $\left[\dfrac{3x^2}{2}-\dfrac{x^3}{3}\right]_0^3=\dfrac{27}{2}-9=\dfrac92$.`,
              tex`窄条高度为 $(3x+1)-(x^2+1)=3x-x^2$。面积为 $\left[\dfrac{3x^2}{2}-\dfrac{x^3}{3}\right]_0^3=\dfrac{27}{2}-9=\dfrac92$。`,
            ],
            retry: [tex`Subtract the entire lower expression in brackets. Do the two constants cancel?`, tex`用括号括住整个下方表达式再相减。两个常数项能否抵消？`],
          },
        ],
      },
      {
        id: 'area-across-axis',
        title: ['Total area across the horizontal axis', '跨横轴的总面积'],
        objective: ['Add the areas above and below the axis without cancellation.', '分段求横轴上、下方的面积，再相加。'],
        rule: [
          tex`Find the zeros and sketch the graph. Where $f(x)<0$, the strip height is $0-f(x)$. Integrate each positive height separately.`,
          tex`先求零点并画图。在 $f(x)<0$ 的区间内，窄条高度为 $0-f(x)$。按图像位置分段求面积，再相加。`,
        ],
        notePage: 26,
        example: {
          prompt: [tex`Find the total area between $y=2x-4$ and the $x$-axis for $0\le x\le3$.`, tex`求 $0\le x\le3$ 时 $y=2x-4$ 与 $x$ 轴之间的总面积。`],
          steps: [
            { math: tex`2x-4=0\ \Rightarrow\ x=2`, reason: ['Sketch the line and split the interval at the crossing.', '画直线，以它与横轴的交点为分界。'] },
            { math: tex`A_1=\int_0^2(4-2x)\,\mathrm dx`, reason: [tex`The line lies below the axis for $0\le x<2$. Use $0-(2x-4)$.`, tex`在 $0\le x<2$ 时直线位于横轴下方，窄条高度为 $0-(2x-4)$。`] },
            { math: tex`A_1=[4x-x^2]_0^2=8-4=4`, reason: ['Integrate the strip height up to the crossing.', '从左端点积分到直线与横轴的交点。'] },
            { math: tex`A_2=\int_2^3(2x-4)\,\mathrm dx`, reason: [tex`The line lies above the axis for $2<x\le3$.`, tex`在 $2<x\le3$ 时直线位于横轴上方，直接对函数积分。`] },
            { math: tex`A_2=[x^2-4x]_2^3=-3-(-4)=1`, reason: ['Subtract the whole lower-bound value.', '减去完整的下限代入值，注意负号。'] },
            { math: tex`A=A_1+A_2=4+1=5`, reason: ['Both regions contribute positively to the total area.', '两块区域的面积均取正值，再相加。'] },
          ],
          diagram: {
            afterStep: 1,
            prediction: ['Which part needs a change of sign?', '哪一段求面积时需要变号？'],
            figure: {
              type: 'coordinate-grid', xBounds: [-1, 4], yBounds: [-5, 3], separateScales: true,
              segments: [[[0, -4], [3, 2]]], guides: [[[3, 2], [3, 0]]],
              regions: [[[0, 0], [0, -4], [2, 0]], [[2, 0], [3, 2], [3, 0]]],
            },
          },
        },
        practice: ['p1-foundation-9-area-below-axis', 'p1-foundation-9-area-across-axis', 'p1-foundation-9-area-positive-then-negative'],
      },
    ],
  },
  {
    title: ['Discs and improper integrals', '圆盘法与反常积分'],
    lessons: [
      {
        id: 'disc-volume',
        title: ['Discs about the horizontal axis', '绕横轴旋转的圆盘'],
        objective: ['Square the radius to find the area of each disc before integrating.', '先将半径平方求圆盘面积，再积分求体积。'],
        rule: [
          tex`A vertical slice touching or crossing the $x$-axis rotates into a disc. Its radius $R$ is the farther endpoint’s distance from the axis. Use $V=\pi\int_a^b R^2\,\mathrm dx$.`,
          tex`竖直切片接触或跨过 $x$ 轴时，绕该轴旋转得到圆盘。半径 $R$ 取较远端点到轴的距离，体积为 $V=\pi\int_a^b R^2\,\mathrm dx$。`,
        ],
        notePage: 26,
        example: {
          prompt: [
            tex`The region $0\le y\le x+1$, $0\le x\le2$ rotates about the $x$-axis. Find the volume.`,
            tex`将区域 $0\le y\le x+1$，$0\le x\le2$ 绕 $x$ 轴旋转，求旋转体的体积。`,
          ],
          steps: [
            { math: tex`R=x+1,\quad A(x)=\pi(x+1)^2`, reason: ['The slice starts on the axis, so the disc has no hole.', '切片从旋转轴开始，因此圆盘中间没有孔。'] },
            { math: tex`V=\pi\int_0^2(x+1)^2\,\mathrm dx`, reason: ['Integrate the cross-sectional area along the axis.', '沿旋转轴对截面积积分。'] },
            { math: tex`V=\pi\left[\dfrac{(x+1)^3}{3}\right]_0^2=\dfrac{26\pi}{3}`, reason: [tex`The cubes at the bounds are $27$ and $1$.`, tex`上、下限代入三次幂后分别为 $27$ 和 $1$。`] },
          ],
        },
        practice: [
          'p1-foundation-9-x-axis-disc-volume', 'p1-foundation-9-slice-crosses-axis',
          {
            id: 'p1-learn-9-disc-volume',
            number: 3,
            skill: ['Find a volume from a disc radius', '由圆盘半径求体积'],
            context: tex`A solid has circular cross-sections perpendicular to the $x$-axis with radius $\sqrt{3x}$ for $0\le x\le2$.`,
            prompt: 'Find its exact volume.',
            answer: { type: 'exact', expected: '6*pi' },
            marks: 2, seconds: 60,
            solution: [tex`$A(x)=\pi(\sqrt{3x})^2=3\pi x$. Hence $V=\left[\dfrac{3\pi x^2}{2}\right]_0^2=6\pi$.`, tex`$A(x)=\pi(\sqrt{3x})^2=3\pi x$。因此 $V=\left[\dfrac{3\pi x^2}{2}\right]_0^2=6\pi$。`],
            retry: [tex`The given square root is a radius. What is the area of the disc?`, tex`题中的根式表示半径。圆盘的面积应怎样表示？`],
          },
        ],
      },
      {
        id: 'improper-endpoint',
        title: ['An undefined endpoint', '被积函数在端点无定义'],
        objective: ['Replace an undefined endpoint with a one-sided limit.', '用单侧极限处理被积函数无定义的端点。'],
        rule: [
          tex`If the integrand is undefined at the lower bound $0$, start at $a>0$. Integrate first, then let $a\to0^+$. A finite limit gives the integral.`,
          tex`若被积函数在下限 $0$ 处无定义，先把下限换成 $a>0$。积分后再令 $a\to0^+$。极限为有限值时，它就是积分的值。`,
        ],
        notePage: 26,
        example: {
          prompt: [tex`Evaluate $\int_0^{16}x^{-\frac34}\,\mathrm dx$.`, tex`计算 $\int_0^{16}x^{-\frac34}\,\mathrm dx$。`],
          steps: [
            { math: tex`I=\lim_{a\to0^+}\int_a^{16}x^{-\frac34}\,\mathrm dx`, reason: ['Approach the lower endpoint from inside the interval.', '从积分区间内部趋近下限。'] },
            { math: tex`I=\lim_{a\to0^+}[4x^{\frac14}]_a^{16}`, reason: [tex`The new exponent is $\tfrac14$, so the coefficient is $4$.`, tex`积分后指数为 $\tfrac14$，因此系数为 $4$。`] },
            { math: tex`I=\lim_{a\to0^+}(8-4a^{\frac14})=8`, reason: ['The term from the lower bound tends to zero.', '由下限得到的项趋近于零。'] },
          ],
        },
        practice: [
          'p1-foundation-9-finite-improper-bound',
          {
            id: 'p1-learn-9-improper-zero',
            number: 2,
            skill: ['Evaluate a one-sided integral at zero', '用单侧极限求反常积分'],
            context: tex`For $x>0$, an antiderivative of $\dfrac{2}{\sqrt{x}}$ is $4\sqrt{x}$.`,
            prompt: tex`Evaluate $\int_0^9\dfrac{2}{\sqrt{x}}\,\mathrm dx$.`,
            answer: { type: 'number', expected: 12 },
            marks: 2, seconds: 65,
            solution: [tex`$\lim_{a\to0^+}[4\sqrt{x}]_a^9=\lim_{a\to0^+}(12-4\sqrt{a})=12$.`, tex`从右侧趋近零，$\lim_{a\to0^+}[4\sqrt{x}]_a^9=\lim_{a\to0^+}(12-4\sqrt{a})=12$。`],
            retry: [tex`Use a temporary lower limit $a>0$ in the supplied antiderivative before taking the limit.`, tex`先在已知原函数中代入临时下限 $a>0$，再求极限。`],
          },
        ],
      },
    ],
  },
  {
    title: ['Radii and infinite bounds', '旋转半径与无穷上限'],
    lessons: [
      {
        id: 'washer-x',
        title: ['Volumes with a hole', '带孔旋转体的体积'],
        objective: ['Find the two radii of a washer and subtract the inner disc area.', '确定圆环的内外半径，再减去内圆的面积。'],
        rule: [
          tex`For a slice separated from the axis, measure the outer radius $R$ and inner radius $r$ as positive distances. The cross-sectional area is $\pi(R^2-r^2)$.`,
          tex`切片与旋转轴分离时，外半径 $R$ 和内半径 $r$ 都取到轴的正距离。圆环截面积为 $\pi(R^2-r^2)$。`,
        ],
        notePage: 27,
        example: {
          prompt: [
            tex`The region $-x-3\le y\le-2$, $0\le x\le1$ rotates about the $x$-axis. Find its volume.`,
            tex`区域 $-x-3\le y\le-2$，$0\le x\le1$ 绕 $x$ 轴旋转，求旋转体体积。`,
          ],
          steps: [
            { math: tex`R=x+3,\quad r=2`, reason: ['Both edges are below the axis. The lower edge is farther away.', '两条边界均在横轴下方，位置更低的边界离轴更远。'] },
            { math: tex`A(x)=\pi\big((x+3)^2-2^2\big)`, reason: ['Subtract the area of the hole from the outer disc area.', '从外圆面积中减去中心孔的面积。'] },
            { math: tex`V=\pi\int_0^1(x^2+6x+5)\,\mathrm dx`, reason: ['Expand the square before integrating.', '先展开平方，再对截面积积分。'] },
            { math: tex`V=\pi\left[\dfrac{x^3}{3}+3x^2+5x\right]_0^1=\dfrac{25\pi}{3}`, reason: ['Substitute the horizontal bounds.', '代入横坐标的上下限，求出体积。'] },
          ],
        },
        practice: ['p1-foundation-9-outer-radius-below-axis', 'p1-foundation-9-x-axis-washer-volume'],
      },
      {
        id: 'infinite-bound',
        title: ['An infinite upper bound', '无穷上限的反常积分'],
        objective: ['Evaluate an integral by letting a finite upper bound tend to infinity.', '先用有限上限积分，再令上限趋于无穷大。'],
        rule: [
          tex`Replace $\infty$ by a finite $b$. Take the limit of $F(b)-F(a)$ as $b\to\infty$. The integral converges if the limit is finite.`,
          tex`先用有限值 $b$ 代替 $\infty$，再求 $b\to\infty$ 时 $F(b)-F(a)$ 的极限。若极限为有限值，积分就收敛。`,
        ],
        notePage: 28,
        example: {
          prompt: [tex`Evaluate $\int_2^\infty \dfrac{5}{x^2}\,\mathrm dx$.`, tex`计算 $\int_2^\infty \dfrac{5}{x^2}\,\mathrm dx$。`],
          steps: [
            { math: tex`I=\lim_{b\to\infty}\int_2^b 5x^{-2}\,\mathrm dx`, reason: ['Use a variable upper bound and keep the lower bound fixed.', '固定下限，用变量作为临时上限。'] },
            { math: tex`I=\lim_{b\to\infty}\left[-\dfrac5x\right]_2^b`, reason: [tex`The power changes from $-2$ to $-1$.`, tex`对幂函数积分，指数从 $-2$ 变为 $-1$。`] },
            { math: tex`I=\lim_{b\to\infty}\left(-\dfrac5b+\dfrac52\right)=\dfrac52`, reason: [tex`The fraction $\dfrac5b$ tends to zero.`, tex`当上限增大时，$\dfrac5b$ 趋近于零。`] },
          ],
        },
        practice: ['p1-foundation-9-improper-upper-bound-setup', 'p1-foundation-9-infinite-upper-bound'],
      },
      {
        id: 'washer-y',
        title: ['Rotation about the vertical axis', '绕纵轴旋转'],
        objective: ['Use horizontal slices to find a volume about the vertical axis.', '用水平切片求绕纵轴旋转的体积。'],
        rule: [
          tex`At a fixed $y$, measure both horizontal distances from the $y$-axis. Integrate $\pi(R^2-r^2)$ with respect to $y$, using the vertical bounds.`,
          tex`固定 $y$，读出两端到 $y$ 轴的水平距离。在纵坐标的上下限之间，对 $\pi(R^2-r^2)$ 关于 $y$ 积分。`,
        ],
        notePage: 29,
        example: {
          prompt: [tex`The region $2\le x\le\sqrt{y}$, $4\le y\le9$ rotates about the $y$-axis. Find its volume.`, tex`区域 $2\le x\le\sqrt{y}$，$4\le y\le9$ 绕 $y$ 轴旋转，求旋转体体积。`],
          steps: [
            { math: tex`R=\sqrt{y},\quad r=2`, reason: ['The right endpoint is farther from the vertical axis.', '水平切片的右端离纵轴较远，给出外半径。'] },
            { math: tex`A(y)=\pi\big((\sqrt{y})^2-2^2\big)=\pi(y-4)`, reason: ['Square each radius before subtracting.', '将两个半径分别平方后再相减。'] },
            { math: tex`V=\pi\int_4^9(y-4)\,\mathrm dy`, reason: ['Add the horizontal cross-sections from bottom to top.', '从下到上累加水平截面，积分变量为纵坐标。'] },
            { math: tex`V=\pi\left[\dfrac{(y-4)^2}{2}\right]_4^9=\dfrac{25\pi}{2}`, reason: ['The cross-section collapses to zero at the lower bound.', '代入上下限。下限处两个半径相同，截面积为零。'] },
          ],
        },
        practice: [
          {
            id: 'p1-learn-9-horizontal-washer',
            number: 1,
            skill: ['Choose the area of a horizontal washer', '辨认水平圆环的截面积'],
            context: tex`For $y\ge0$, the segment $1\le x\le y+3$ rotates about the $y$-axis at a fixed height $y$.`,
            prompt: 'Which expression gives the cross-sectional area?',
            answer: {
              type: 'choice',
              options: [tex`$\pi(y+2)^2$`, tex`$\pi((y+3)^2-1)$`, tex`$\pi(y+3)^2$`, tex`$\pi(1-(y+3)^2)$`],
              correct: 1,
            },
            optionRetry: [
              ['Square the radii separately before subtracting.', '先分别求两个半径的平方，再相减。'],
              null,
              ['The segment starts away from the axis. Allow for the hole.', '线段的起点与纵轴有距离，要扣除中间的孔。'],
              ['The larger disc comes first in the subtraction.', '相减时先写较大的圆面积。'],
            ],
            marks: 1, seconds: 40,
            solution: [tex`The radii are $R=y+3$ and $r=1$, so $A=\pi((y+3)^2-1)$.`, tex`外半径为 $R=y+3$，内半径为 $r=1$，所以 $A=\pi((y+3)^2-1)$。`],
            retry: ['Find the distances from both endpoints to the vertical axis.', '分别求两个端点到纵轴的距离。'],
          },
          'p1-foundation-9-y-axis-washer-volume',
        ],
      },
    ],
  },
]


export const translations: Readonly<Record<string, QuestionTranslation>> = {
  'p1-foundation-9-negative-power-antiderivative': {
    context: tex`设 $x\ne0$。`,
    prompt: tex`以下哪个式子等于 $\int 8x^{-3}\,\mathrm dx$？`,
  },
  'p1-foundation-9-fractional-power-coefficient': {
    context: tex`当 $x>0$ 时，$\int 15x^{\frac{3}{2}}\,\mathrm dx=kx^{\frac{5}{2}}+C$。`,
    prompt: '求 $k$。',
  },
  'p1-foundation-9-polynomial-antiderivative': {
    prompt: tex`求 $\int (10x^4-9x^2+4)\,\mathrm dx$。只输入 $+C$ 之前的表达式。`,
  },
  'p1-learn-9-linear-factor': {
    context: tex`已知 $\int (8-3x)^3\,\mathrm dx=k(8-3x)^4+C$。`,
    prompt: '求 $k$ 的精确值。',
  },
  'p1-foundation-9-linear-power-antiderivative': {
    prompt: tex`求 $\int (3x-4)^4\,\mathrm dx$。只输入 $+C$ 之前的表达式。`,
  },
  'p1-foundation-9-integration-constant': {
    context: '曲线方程为 $y=2x^3-4x+C$，且曲线经过 $(-2,3)$。',
    prompt: '求 $C$。',
  },
  'p1-learn-9-point-constant': {
    context: '曲线 $y=3x^2-5x+C$ 经过 $(-1,5)$。',
    prompt: '求 $C$。',
  },
  'p1-foundation-9-substitute-bounds': {
    context: '已知 $f(x)$ 的一个原函数为 $F(x)=x^3-2x$。',
    prompt: tex`计算 $\int_{-2}^{1}f(x)\,\mathrm dx$。`,
  },
  'p1-learn-9-signed-bounds': {
    context: '已知 $f(x)$ 的一个原函数为 $F(x)=2x^3-x^2-x$。',
    prompt: tex`计算 $\int_{-1}^1 f(x)\,\mathrm dx$。`,
  },
  'p1-foundation-9-area-between-curves': {
    context: tex`当 $0\le x\le2$ 时，直线 $y=2x+3$ 位于曲线 $y=x^2+1$ 上方。`,
    prompt: '以下哪个积分表示两条图像之间的面积？',
  },
  'p1-learn-9-strip-area': {
    context: tex`当 $0\le x\le3$ 时，上边界为 $y=3x+1$，下边界为 $y=x^2+1$。`,
    prompt: '求该区间内两条边界之间面积的精确值。',
  },
  'p1-foundation-9-area-below-axis': {
    context: tex`当 $0\le x\le2$ 时，曲线 $y=x^2-9$ 在 $x$ 轴下方。该区间上的定积分为 $-\dfrac{46}{3}$。`,
    prompt: '求该区间内曲线与 $x$ 轴之间的面积。',
  },
  'p1-foundation-9-area-across-axis': {
    context: tex`在 $0\le x\le3$ 内，曲线 $y=x^2-4$ 在 $x=2$ 处穿过 $x$ 轴。`,
    prompt: tex`求 $0\le x\le3$ 内曲线与 $x$ 轴之间总面积的精确值。`,
  },
  'p1-foundation-9-area-positive-then-negative': {
    context: tex`在 $0\le x\le2$ 内，曲线 $y=1-x^2$ 在 $x=1$ 处与 $x$ 轴相交。`,
    prompt: tex`求 $0\le x\le2$ 内曲线与 $x$ 轴之间总面积的精确值。`,
  },
  'p1-foundation-9-x-axis-disc-volume': {
    context: tex`将区域 $0\le y\le2\sqrt{x}$，$1\le x\le3$ 绕 $x$ 轴旋转。`,
    prompt: '以下哪个积分表示旋转体的体积？',
  },
  'p1-foundation-9-slice-crosses-axis': {
    context: tex`固定 $x$，将从 $y=-5$ 到 $y=2$ 的竖直切片绕 $x$ 轴旋转。`,
    prompt: '求截面积的精确值。',
  },
  'p1-learn-9-disc-volume': {
    context: tex`在 $0\le x\le2$ 内，某立体垂直于 $x$ 轴的截面都是半径为 $\sqrt{3x}$ 的圆盘。`,
    prompt: '求该立体体积的精确值。',
  },
  'p1-foundation-9-finite-improper-bound': {
    context: tex`当 $x>0$ 时，$x^{-\frac{2}{3}}$ 的一个原函数为 $3x^{\frac{1}{3}}$。`,
    prompt: tex`下列哪个极限可用于计算 $\displaystyle\int_0^8 x^{-\frac{2}{3}}\,\mathrm dx$？`,
  },
  'p1-learn-9-improper-zero': {
    context: tex`当 $x>0$ 时，$\dfrac{2}{\sqrt{x}}$ 的一个原函数为 $4\sqrt{x}$。`,
    prompt: tex`计算 $\int_0^9\dfrac{2}{\sqrt{x}}\,\mathrm dx$。`,
  },
  'p1-foundation-9-outer-radius-below-axis': {
    context: tex`固定 $x\ge0$，将从 $y=-x-4$ 到 $y=-1$ 的竖直切片绕 $x$ 轴旋转。`,
    prompt: '外半径是多少？',
  },
  'p1-foundation-9-x-axis-washer-volume': {
    context: tex`将区域 $2\le y\le x+2$，$0\le x\le3$ 绕 $x$ 轴旋转。`,
    prompt: '求旋转体体积的精确值。',
  },
  'p1-foundation-9-improper-upper-bound-setup': {
    context: tex`已知积分 $\displaystyle\int_3^\infty x^{-2}\,\mathrm dx$。`,
    prompt: '下列哪个极限给出了这个积分的定义？',
  },
  'p1-foundation-9-infinite-upper-bound': {
    context: tex`当 $x>0$ 时，$12x^{-3}$ 的一个原函数为 $-\dfrac{6}{x^2}$。`,
    prompt: tex`计算 $\int_2^\infty 12x^{-3}\,\mathrm dx$。`,
  },
  'p1-learn-9-horizontal-washer': {
    context: tex`对于 $y\ge0$，在固定高度 $y$ 处将线段 $1\le x\le y+3$ 绕 $y$ 轴旋转。`,
    prompt: '以下哪个表达式给出该截面的面积？',
  },
  'p1-foundation-9-y-axis-washer-volume': {
    context: tex`将区域 $1\le x\le y+1$，$1\le y\le3$ 绕 $y$ 轴旋转。`,
    prompt: '求旋转体体积的精确值。',
  },
}
