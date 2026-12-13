import type { FoundationCheck } from './types.ts'

const tex = String.raw

export const checks7to9: readonly FoundationCheck[] = [
  {
    chapter: 7,
    title: ['Differentiating negative powers', '负指数幂的求导'],
    questions: [
      {
        id: 'p1-foundation-7-check-outer-negative-power',
        number: 10,
        skill: ['Differentiate the outer power', '确定外层负指数幂的导数'],
        context: tex`Let $y=u^{-4}$, where $u=5-2x$ and $u\ne0$.`,
        prompt: tex`Which expression is $\dfrac{\mathrm dy}{\mathrm du}$?`,
        answer: {
          type: 'choice',
          options: [tex`$-4u^{-3}$`, tex`$8u^{-5}$`, tex`$-4u^{-5}$`, tex`$4u^{-5}$`],
          correct: 2,
        },
        marks: 1,
        seconds: 35,
        solution: [
          tex`Use the signed exponent $-4$ as the coefficient and reduce the exponent by $1$. This gives $\dfrac{\mathrm dy}{\mathrm du}=-4u^{-5}$.`,
          tex`把带符号的指数 $-4$ 作为系数，再将指数减 $1$，得到 $\dfrac{\mathrm dy}{\mathrm du}=-4u^{-5}$。`,
        ],
        retry: [
          tex`Apply the power rule with respect to $u$. Work out the coefficient and the exponent separately.`,
          tex`对 $u$ 使用幂函数求导法则，分别检查系数和指数。`,
        ],
        optionRetry: [
          [
            tex`You kept the signed coefficient. For the new exponent, calculate $-4-1$.`,
            tex`系数的符号对了。求新指数时，计算 $-4-1$。`,
          ],
          [
            tex`Multiplying by $-2$ gives the derivative with respect to $x$. This question asks for the derivative with respect to $u$.`,
            tex`再乘 $-2$ 得到的是对 $x$ 的导数。这题只需要对 $u$ 求导。`,
          ],
          null,
          [
            tex`The exponent that moves in front is $-4$. Keep its negative sign.`,
            tex`乘到前面的是原指数 $-4$。保留它的负号。`,
          ],
        ],
      },
      {
        id: 'p1-foundation-7-check-inner-chain-factor',
        number: 11,
        skill: ['Identify the factor from the inner derivative', '辨认链式法则中的内层导数因子'],
        context: tex`Let $u=7-3x$. The derivative of $y$ with respect to $u$ is $\dfrac{\mathrm dy}{\mathrm du}=-2u^{-3}$.`,
        prompt: tex`By what factor must $\dfrac{\mathrm dy}{\mathrm du}$ be multiplied to give $\dfrac{\mathrm dy}{\mathrm dx}$?`,
        answer: {
          type: 'choice',
          options: [tex`$3$`, tex`$-3$`, tex`$-\dfrac13$`, tex`$7-3x$`],
          correct: 1,
        },
        marks: 1,
        seconds: 35,
        solution: [
          tex`The chain rule gives $\dfrac{\mathrm dy}{\mathrm dx}=\dfrac{\mathrm dy}{\mathrm du}\dfrac{\mathrm du}{\mathrm dx}$. Since $u=7-3x$, the required factor is $\dfrac{\mathrm du}{\mathrm dx}=-3$.`,
          tex`链式法则给出 $\dfrac{\mathrm dy}{\mathrm dx}=\dfrac{\mathrm dy}{\mathrm du}\dfrac{\mathrm du}{\mathrm dx}$。由 $u=7-3x$ 可知所需因子为 $\dfrac{\mathrm du}{\mathrm dx}=-3$。`,
        ],
        retry: [
          tex`Differentiate the inner expression $u$ with respect to $x$.`,
          tex`把内层表达式 $u$ 对 $x$ 求导。`,
        ],
        optionRetry: [
          [
            tex`The constant term differentiates to zero. Keep the sign of the coefficient of $x$.`,
            tex`常数项的导数为零。保留 $x$ 的系数原有的符号。`,
          ],
          null,
          [
            tex`The reciprocal gives $\dfrac{\mathrm dx}{\mathrm du}$. The chain rule here needs $\dfrac{\mathrm du}{\mathrm dx}$.`,
            tex`取倒数得到的是 $\dfrac{\mathrm dx}{\mathrm du}$。这里需要的是 $\dfrac{\mathrm du}{\mathrm dx}$。`,
          ],
          [
            tex`That is the inner expression itself. The multiplying factor comes from differentiating it.`,
            tex`这是内层表达式本身。所需的因子来自对内层表达式求导。`,
          ],
        ],
      },
      {
        id: 'p1-foundation-7-check-differentiate-linear-power',
        number: 12,
        skill: ['Apply the chain rule independently', '独立用链式法则求导'],
        context: tex`Let $y=(2-4x)^{-5}$, where $x\ne\dfrac12$.`,
        prompt: tex`Find $\dfrac{\mathrm dy}{\mathrm dx}$.`,
        answer: { type: 'expression', expected: '20/(2-4x)^6' },
        marks: 2,
        seconds: 55,
        solution: [
          tex`Differentiating the outer power gives $-5(2-4x)^{-6}$. Multiply by the inner derivative $-4$ to get $\dfrac{\mathrm dy}{\mathrm dx}=20(2-4x)^{-6}=\dfrac{20}{(2-4x)^6}$.`,
          tex`对外层幂求导得到 $-5(2-4x)^{-6}$。再乘内层导数 $-4$，得到 $\dfrac{\mathrm dy}{\mathrm dx}=20(2-4x)^{-6}=\dfrac{20}{(2-4x)^6}$。`,
        ],
        retry: [
          tex`Keep both negative signs when multiplying the old exponent by the inner derivative. Then check the new exponent.`,
          tex`用原指数乘内层导数时，保留两个负号。再检查新指数。`,
        ],
      },
    ],
  },
  {
    chapter: 8,
    title: ['Stationary points and signs of gradients', '驻点与导数符号'],
    questions: [
      {
        id: 'p1-foundation-8-check-stationary-from-values',
        number: 6,
        skill: ['Identify a stationary point from function and derivative values', '根据函数值与导数值辨认驻点'],
        context: tex`A differentiable function $f$ satisfies $f(-1)=0$, $f'(-1)=3$, $f(2)=5$ and $f'(2)=0$.`,
        prompt: tex`Which point must be a stationary point of $y=f(x)$?`,
        answer: {
          type: 'choice',
          options: [tex`$(-1,0)$`, tex`$(2,0)$`, tex`$(5,2)$`, tex`$(2,5)$`],
          correct: 3,
        },
        marks: 1,
        seconds: 35,
        solution: [
          tex`The condition for a stationary point is $f'(x)=0$, which is given at $x=2$. The height comes from $f(2)=5$, so the point is $(2,5)$.`,
          tex`驻点满足 $f'(x)=0$，题目给出了 $x=2$ 时的这一条件。纵坐标为 $f(2)=5$，所以驻点是 $(2,5)$。`,
        ],
        retry: [
          tex`First find a given input where the derivative is zero. Use the function value at that input for the height.`,
          tex`先找导数值为零的已知横坐标，再用对应的函数值作纵坐标。`,
        ],
        optionRetry: [
          [
            tex`At $x=-1$ the curve crosses the $x$-axis with gradient $3$. A stationary point requires a zero gradient.`,
            tex`在 $x=-1$ 处，曲线经过横轴，斜率为 $3$。驻点处的斜率应为零。`,
          ],
          [
            tex`The zero at $x=2$ is the gradient. Read the height from $f(2)$.`,
            tex`当 $x=2$ 时，为零的是斜率。纵坐标要看 $f(2)$。`,
          ],
          [
            tex`Write the input first and the corresponding function value second.`,
            tex`坐标中先写输入值，再写对应的函数值。`,
          ],
          null,
        ],
      },
      {
        id: 'p1-foundation-8-check-negative-gradient-range',
        number: 7,
        skill: ['Identify the negative gradient range', '判断导数严格小于零的范围'],
        context: tex`The derivative is $g'(x)=9-3x$. Use $g'(x)<0$ to identify the decreasing range.`,
        prompt: tex`For which values of $x$ is $g$ decreasing by this criterion?`,
        answer: {
          type: 'choice',
          options: [tex`$x<3$`, tex`$x>3$`, tex`$x\ge3$`, tex`$x\le3$`],
          correct: 1,
        },
        marks: 1,
        seconds: 40,
        solution: [
          tex`The line $y=9-3x$ crosses the $x$-axis at $x=3$ and slopes downwards. It is below the axis to the right of $3$, so the required range is $x>3$. The gradient at $3$ is zero.`,
          tex`直线 $y=9-3x$ 与横轴交于 $x=3$，斜率为负。直线在 $3$ 的右侧位于横轴下方，因此所求范围为 $x>3$。在 $x=3$ 时导数为零。`,
        ],
        retry: [
          tex`Find where $g'(x)$ is zero, then check which side gives a strictly negative value.`,
          tex`先找 $g'(x)$ 为零的位置，再检查哪一侧的值严格小于零。`,
        ],
        optionRetry: [
          [
            tex`Test a value on the left of $3$, such as $x=2$. Check the sign of $9-3x$ there.`,
            tex`取 $3$ 左边的一个值，例如 $x=2$，检查此时 $9-3x$ 的符号。`,
          ],
          null,
          [
            tex`Check the value of $g'(3)$. The question asks for a strictly negative gradient.`,
            tex`算出 $g'(3)$，并检查它是否符合导数严格小于零的要求。`,
          ],
          [
            tex`Check the side of the boundary using $x=2$. At $x=3$ the gradient is zero.`,
            tex`代入 $x=2$ 检查取值方向。在 $x=3$ 时导数为零。`,
          ],
        ],
      },
      {
        id: 'p1-foundation-8-check-increasing-from-gradient',
        number: 8,
        skill: ['Find an increasing range independently', '独立求递增范围'],
        context: tex`The gradient function of $h$ is $h'(x)=6x+15$. Use $h'(x)>0$ to identify the increasing range.`,
        prompt: tex`Find the set of values of $x$ for which $h$ is increasing by this criterion.`,
        answer: { type: 'range', boundary: -5 / 2, direction: 'greater' },
        marks: 2,
        seconds: 45,
        solution: [
          tex`Solving $6x+15=0$ gives $x=-\dfrac52$. The line $y=6x+15$ slopes upwards and lies above the $x$-axis to the right of this crossing. Thus $x>-\dfrac52$.`,
          tex`令 $6x+15=0$ 得 $x=-\dfrac52$。直线 $y=6x+15$ 斜率为正，在交点右侧位于横轴上方。因此 $x>-\dfrac52$。`,
        ],
        retry: [
          tex`Find the intercept of the gradient line on the $x$-axis. Select the side where the line lies strictly above the axis.`,
          tex`先求导数图像与横轴的交点，再选直线严格位于横轴上方的那一侧。`,
        ],
      },
    ],
  },
  {
    chapter: 9,
    title: ['Cross-sections and volumes of revolution', '截面积与旋转体体积'],
    questions: [
      {
        id: 'p1-foundation-9-check-washer-slice-direction',
        number: 16,
        skill: ['Choose the direction and thickness of a washer slice', '辨认垫片切片的方向和厚度'],
        context: tex`A region is rotated about the $y$-axis. The volume is to be found by the washer method.`,
        prompt: tex`Which slice direction and thickness should be used?`,
        answer: {
          type: 'choice',
          options: [
            tex`Vertical, with thickness $\mathrm dx$`,
            tex`Horizontal, with thickness $\mathrm dx$`,
            tex`Horizontal, with thickness $\mathrm dy$`,
            tex`Vertical, with thickness $\mathrm dy$`,
          ],
          correct: 2,
        },
        marks: 1,
        seconds: 35,
        solution: [
          tex`A washer is perpendicular to the vertical $y$-axis. The slice is horizontal and its thickness is measured along the $y$-axis, so it is $\mathrm dy$.`,
          tex`垫片截面垂直于竖直的 $y$ 轴。切片是水平的，沿 $y$ 轴量它的厚度，所以厚度为 $\mathrm dy$。`,
        ],
        retry: [
          tex`Draw the $y$-axis. A washer slice is perpendicular to the axis of rotation.`,
          tex`先画出 $y$ 轴。垫片切片垂直于旋转轴。`,
        ],
        optionRetry: [
          [
            tex`A vertical strip runs parallel to the $y$-axis. A washer comes from a slice perpendicular to the axis.`,
            tex`竖直切片平行于 $y$ 轴。垫片需要用垂直于旋转轴的切片。`,
          ],
          [
            tex`The direction is correct. To move from one horizontal slice to the next, change the height $y$.`,
            tex`切片方向正确。从一条水平切片移到下一条时，变的是高度 $y$。`,
          ],
          null,
          [
            tex`The variable should measure a change along the axis. Check whether a vertical slice is perpendicular to the $y$-axis.`,
            tex`积分变量应沿轴变化。再检查竖直切片是否垂直于 $y$ 轴。`,
          ],
        ],
      },
      {
        id: 'p1-foundation-9-check-washer-cross-section',
        number: 17,
        skill: ['Select the cross-sectional area of a washer', '辨认垫片的截面积表达式'],
        context: tex`A washer has outer radius $x+3$ and inner radius $2$, where $x\ge0$.`,
        prompt: tex`Which expression gives its cross-sectional area?`,
        answer: {
          type: 'choice',
          options: [
            tex`$\pi\big((x+3)^2-2^2\big)$`,
            tex`$\pi\big((x+3)^2+2^2\big)$`,
            tex`$\pi(x+3-2)^2$`,
            tex`$\pi(x+3)^2$`,
          ],
          correct: 0,
        },
        marks: 1,
        seconds: 40,
        solution: [
          tex`The outer disc has area $\pi(x+3)^2$. The hole has area $\pi\cdot2^2$. Subtract the hole to get $\pi\big((x+3)^2-2^2\big)$.`,
          tex`外圆面积为 $\pi(x+3)^2$，中间空缺的圆面积为 $\pi\cdot2^2$。减去空缺部分得 $\pi\big((x+3)^2-2^2\big)$。`,
        ],
        retry: [
          tex`Find the area of each disc first. Decide what to do with the inner disc's area.`,
          tex`先分别写出两个圆的面积，再判断该如何处理内圆面积。`,
        ],
        optionRetry: [
          null,
          [
            tex`The inner disc is a hole. Its area needs to be removed from the outer disc.`,
            tex`内圆对应中间的空缺部分。应从外圆面积中去掉它。`,
          ],
          [
            tex`The difference of the radii gives the ring's width. For the area, first square the two radii separately.`,
            tex`两个半径的差给出圆环的宽度。求面积要先分别平方两个半径。`,
          ],
          [
            tex`This is the area of the full outer disc. Account for the hole of radius $2$.`,
            tex`这是整个外圆的面积。还要考虑半径为 $2$ 的空缺部分。`,
          ],
        ],
      },
      {
        id: 'p1-foundation-9-check-integrate-cross-sections',
        number: 18,
        skill: ['Find a volume from the given cross-sectional areas', '由已知的截面积独立计算体积'],
        context: tex`A solid extends from $y=2$ to $y=4$. The area of its horizontal cross-section at height $y$ is $\pi(2y+1)$.`,
        prompt: tex`Find the exact volume of the solid.`,
        answer: { type: 'exact', expected: '14*pi' },
        marks: 2,
        seconds: 55,
        solution: [
          tex`$\displaystyle V=\pi\int_2^4(2y+1)\,\mathrm dy=\pi[y^2+y]_2^4.$
Substituting the bounds gives $V=\pi\big((16+4)-(4+2)\big)=14\pi$ cubic units.`,
          tex`$\displaystyle V=\pi\int_2^4(2y+1)\,\mathrm dy=\pi[y^2+y]_2^4.$
代入上下限得 $V=\pi\big((16+4)-(4+2)\big)=14\pi$ 立方单位。`,
        ],
        retry: [
          tex`The given expression is already an area. Integrate with respect to $y$ and subtract the value at $2$ from the value at $4$.`,
          tex`题中已给出截面积。对 $y$ 积分，再用上限 $4$ 处的值减去下限 $2$ 处的值。`,
        ],
      },
    ],
  },
]
