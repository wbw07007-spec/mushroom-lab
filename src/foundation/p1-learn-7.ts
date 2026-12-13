import type { P1LearningGroup } from './p1-learning-types.ts'
import type { QuestionTranslation } from './types.ts'

const tex = String.raw

export const groups: readonly P1LearningGroup[] = [
  {
    title: ['Gradients and the power rule', '斜率与幂函数求导'],
    lessons: [
      {
        id: 'secant-gradient',
        title: ['From a secant to a tangent', '从割线到切线'],
        objective: ['Find the gradient of a chord and see how it approaches a tangent gradient.', '求出弦的斜率，观察它怎样趋近于切线斜率。'],
        rule: [
          tex`For two points on $y=f(x)$ with horizontal separation $h\ne0$, the secant gradient is $\dfrac{f(x+h)-f(x)}{h}$. As $h\to0$, its limit, if finite, is the tangent gradient $f'(x)$.`,
          tex`在 $y=f(x)$ 上取两点，横坐标之差为 $h\ne0$，割线斜率为 $\dfrac{f(x+h)-f(x)}{h}$。当 $h\to0$ 时，若该比值有有限极限，这个极限就是切线斜率 $f'(x)$。`,
        ],
        notePage: 20,
        example: {
          prompt: [
            tex`On $f(x)=x^2-1$, keep $P$ at $x=1$. What happens to the gradient of $PQ$ as $Q$ moves from $x=3$ towards $P$ along the curve?`,
            tex`在曲线 $f(x)=x^2-1$ 上固定横坐标为 $x=1$ 的点 $P$。点 $Q$ 从 $x=3$ 处沿曲线趋近 $P$ 时，割线 $PQ$ 的斜率怎样变化？`,
          ],
          steps: [
            { math: tex`P=(1,0),\quad Q=(3,8)`, reason: ['Find both heights on the curve.', '把两个横坐标代入函数，求出两点的纵坐标。'] },
            { math: tex`m_{PQ}=\dfrac{8-0}{3-1}=4`, reason: ['Subtract in the same order in both differences.', '纵坐标之差与横坐标之差采用相同的相减顺序。'] },
            { math: tex`m_{PQ}=\dfrac{(1+h)^2-1-0}{h}`, reason: [tex`Now put $Q$ at $x=1+h$, where $0<h\le2$.`, tex`让 $Q$ 移到 $x=1+h$ 处，其中 $0<h\le2$。`] },
            { math: tex`m_{PQ}=\dfrac{2h+h^2}{h}=2+h`, reason: [tex`Cancel $h$ while the points are distinct.`, tex`两点尚未重合，分子分母可约去 $h$。`] },
            { math: tex`\lim_{h\to0^+}(2+h)=2`, reason: [tex`The secant gradient falls from $4$ towards the tangent gradient $2$.`, tex`割线斜率从 $4$ 逐渐减小，趋近切线斜率 $2$。`] },
          ],
        },
        practice: ['p1-foundation-7-secant-gradient', 'p1-foundation-7-secant-approaches-tangent', 'p1-foundation-7-tangent-gradient'],
      },
      {
        id: 'gradient-function',
        title: ['The gradient function', '求导函数'],
        objective: ['Differentiate a polynomial term by term.', '对多项式逐项求导。'],
        rule: [
          tex`A term $ax^n$ with positive integer $n$ gives $anx^{n-1}$. The derivative of a constant is zero.`,
          tex`当 $n$ 为正整数时，$ax^n$ 的导数是 $anx^{n-1}$。常数的导数为零。`,
        ],
        notePage: 20,
        example: {
          prompt: [tex`Find the gradient function of $f(x)=4x^3-7x+9$.`, tex`求 $f(x)=4x^3-7x+9$ 的导函数。`],
          steps: [
            { math: tex`f'(x)=4\cdot3x^{3-1}-7+0`, reason: [tex`Multiply by the exponent and reduce it by one. The linear term contributes $-7$.`, tex`用系数乘以指数，再将指数减一。一次项的导数为 $-7$。`] },
            { math: tex`f'(x)=12x^2-7`, reason: [tex`The constant $9$ changes no gradient.`, tex`常数项 $9$ 不影响斜率，求导后为零。`] },
          ],
        },
        practice: ['p1-foundation-7-constant-derivative', 'p1-foundation-7-polynomial-derivative'],
      },
      {
        id: 'negative-powers',
        title: ['Roots and reciprocals', '根式与负指数求导'],
        objective: ['Rewrite roots and reciprocals as powers before differentiating.', '先把根式与分式改写成幂，再求导。'],
        rule: [
          tex`For $x>0$, write $\sqrt{x}=x^{\frac12}$ and $\dfrac{1}{x^n}=x^{-n}$. Subtract one from the exponent even when it is negative.`,
          tex`当 $x>0$ 时，写成 $\sqrt{x}=x^{\frac12}$ 和 $\dfrac{1}{x^n}=x^{-n}$。求导时即使指数为负，也要减一。`,
        ],
        notePage: 20,
        example: {
          prompt: [tex`Differentiate $y=6\sqrt{x}+\dfrac{5}{x^2}$ for $x>0$.`, tex`已知 $x>0$，对 $y=6\sqrt{x}+\dfrac{5}{x^2}$ 求导。`],
          steps: [
            { math: tex`y=6x^{\frac12}+5x^{-2}`, reason: ['Write both terms as powers of the same variable.', '把两项都写成同一变量的幂。'] },
            { math: tex`\dfrac{dy}{dx}=3x^{-\frac12}-10x^{-3}`, reason: [tex`The new exponents are $\tfrac12-1=-\tfrac12$ and $-2-1=-3$.`, tex`新指数分别是 $\tfrac12-1=-\tfrac12$ 和 $-2-1=-3$。`] },
            { math: tex`\dfrac{dy}{dx}=\dfrac{3}{\sqrt{x}}-\dfrac{10}{x^3}`, reason: ['Move each negative power into the denominator.', '把负指数幂改写到分母中。'] },
          ],
        },
        practice: [
          'p1-foundation-7-negative-power-derivative',
          {
            id: 'p1-learn-7-reciprocal-derivative',
            number: 2,
            skill: ['Differentiate a reciprocal power', '对分母为幂的式子求导'],
            context: tex`Let $y=-\dfrac{7}{x^4}$ for $x\ne0$.`,
            prompt: tex`Find $\dfrac{dy}{dx}$.`,
            answer: { type: 'expression', expected: '28/x^5' },
            marks: 1,
            seconds: 45,
            solution: [tex`Write $y=-7x^{-4}$. Then $\dfrac{dy}{dx}=(-7)(-4)x^{-5}=\dfrac{28}{x^5}$.`, tex`改写为 $y=-7x^{-4}$，得 $\dfrac{dy}{dx}=(-7)(-4)x^{-5}=\dfrac{28}{x^5}$。`],
            retry: [tex`Bring $x^4$ up as a negative power. Check the sign of the product of the coefficient and exponent.`, tex`把分母的 $x^4$ 写成负指数幂，再检查系数与指数相乘后的符号。`],
          },
        ],
      },
    ],
  },
  {
    title: ['The chain rule', '链式法则'],
    lessons: [
      {
        id: 'chain-rule',
        title: ['A power of a linear expression', '一次式的幂求导'],
        objective: ['Combine the inner and outer derivatives.', '将内层和外层的导数相乘。'],
        rule: [
          tex`Let $u$ stand for the bracket. Use $\dfrac{dy}{dx}=\dfrac{dy}{du}\dfrac{du}{dx}$, then replace $u$ with the original expression.`,
          tex`用 $u$ 表示括号内的式子。应用 $\dfrac{dy}{dx}=\dfrac{dy}{du}\dfrac{du}{dx}$，再将 $u$ 换回原式。`,
        ],
        notePage: 20,
        example: {
          prompt: [tex`Find the derivative of $y=(2x-3)^{-4}$ for $x\ne\dfrac32$.`, tex`已知 $x\ne\dfrac32$，求 $y=(2x-3)^{-4}$ 的导数。`],
          steps: [
            { math: tex`u=2x-3,\quad \dfrac{du}{dx}=2`, reason: ['Differentiate the inner linear expression.', '先对内层的一次式求导。'] },
            { math: tex`y=u^{-4},\quad \dfrac{dy}{du}=-4u^{-5}`, reason: [tex`Differentiate the outer power with respect to $u$.`, tex`对外层的幂关于 $u$ 求导。`] },
            { math: tex`\dfrac{dy}{dx}=(-4u^{-5})\cdot2`, reason: ['Multiply the two derivatives.', '把两个导数相乘。'] },
            { math: tex`\dfrac{dy}{dx}=-8(2x-3)^{-5}`, reason: [tex`Substitute $u=2x-3$ to express the result in $x$.`, tex`代回 $u=2x-3$，用 $x$ 表示结果。`] },
          ],
        },
        practice: [
          'p1-foundation-7-inner-linear-derivative', 'p1-foundation-7-outer-negative-power-derivative',
          'p1-foundation-7-chain-rule-multiply-derivatives', 'p1-foundation-7-chain-rule-negative-power',
        ],
      },
      {
        id: 'signed-chain-rule',
        title: ['Signs in the chain rule', '链式法则中的符号'],
        objective: ['Keep the sign of each factor in a chain-rule derivative.', '求导时保留每个乘数的符号。'],
        rule: [
          tex`For $y=c(ax+b)^n$, the coefficient in front of $(ax+b)^{n-1}$ is $c\cdot n\cdot a$. Keep the bracket intact.`,
          tex`对 $y=c(ax+b)^n$ 求导后，$(ax+b)^{n-1}$ 前的系数为 $c\cdot n\cdot a$。括号内的式子保持不变。`,
        ],
        notePage: 20,
        example: {
          prompt: [tex`Differentiate $y=-3(1-2x)^{-4}$ for $x\ne\dfrac12$.`, tex`已知 $x\ne\dfrac12$，对 $y=-3(1-2x)^{-4}$ 求导。`],
          steps: [
            { math: tex`u=1-2x,\quad \dfrac{du}{dx}=-2`, reason: ['Keep the minus sign on the inner gradient.', '保留内层导数的负号。'] },
            { math: tex`\dfrac{dy}{du}=(-3)(-4)u^{-5}=12u^{-5}`, reason: ['The original coefficient and exponent are both negative.', '原系数和指数均为负数，相乘得正数。'] },
            { math: tex`\dfrac{dy}{dx}=-24(1-2x)^{-5}`, reason: [tex`The final coefficient is $12(-2)=-24$.`, tex`再乘以内层导数，最终系数为 $12(-2)=-24$。`] },
          ],
        },
        practice: ['p1-foundation-7-chain-rule-signed-coefficient', 'p1-foundation-7-chain-rule-scaled-negative-power', 'p1-foundation-7-chain-rule-negative-multiplier'],
      },
    ],
  },
  {
    title: ['Tangents, normals and second derivatives', '切线、法线与二阶导数'],
    lessons: [
      {
        id: 'tangent-equation',
        title: ['Equation of a tangent', '切线方程'],
        objective: ['Write the tangent equation at a given point.', '写出指定点处的切线方程。'],
        rule: [
          tex`At $x=a$, use $f(a)$ for the height and $f'(a)$ for the gradient. The tangent is $y-f(a)=f'(a)(x-a)$.`,
          tex`在 $x=a$ 处，用 $f(a)$ 求纵坐标，用 $f'(a)$ 求斜率。切线方程为 $y-f(a)=f'(a)(x-a)$。`,
        ],
        notePage: 21,
        example: {
          prompt: [tex`Find the tangent to $y=x^2-2x+1$ at $x=2$.`, tex`求曲线 $y=x^2-2x+1$ 在 $x=2$ 处的切线方程。`],
          steps: [
            { math: tex`y=2^2-2(2)+1=1`, reason: [tex`The point of contact is $(2,1)$.`, tex`将横坐标代入曲线方程，得到切点 $(2,1)$。`] },
            { math: tex`\dfrac{dy}{dx}=2x-2`, reason: ['Differentiate to find the gradient function.', '对曲线方程求导，得到导函数。'] },
            { math: tex`m=2(2)-2=2`, reason: [tex`Evaluate the gradient at $x=2$.`, tex`把 $x=2$ 代入导函数，得到切线斜率。`] },
            { math: tex`y-1=2(x-2)\ \Rightarrow\ y=2x-3`, reason: ['Use the point and gradient in the point-slope equation.', '把切点和斜率代入点斜式，整理得切线方程。'] },
          ],
        },
        practice: ['p1-foundation-7-tangent-point-slope-form', 'p1-foundation-7-tangent-equation'],
      },
      {
        id: 'normal-equation',
        title: ['Equation of a normal', '法线方程'],
        objective: ['Write the line perpendicular to the tangent through the point of contact.', '写出经过切点且与切线垂直的直线方程。'],
        rule: [
          tex`For tangent gradient $m\ne0$, the normal gradient is $-\dfrac1m$. If the tangent at $x=a$ is horizontal, the normal is $x=a$.`,
          tex`当切线斜率 $m\ne0$ 时，法线斜率是 $-\dfrac1m$。若 $x=a$ 处的切线水平，法线方程就是 $x=a$。`,
        ],
        notePage: 21,
        example: {
          prompt: [tex`The tangent to $y=x^2-2x+1$ at $(2,1)$ has gradient $2$. Find the normal there.`, tex`曲线 $y=x^2-2x+1$ 在 $(2,1)$ 处的切线斜率为 $2$。求该点处的法线方程。`],
          steps: [
            { math: tex`m_{\mathrm N}=-\dfrac12`, reason: ['Take the negative reciprocal of the tangent gradient.', '对切线斜率取负倒数。'] },
            { math: tex`y-1=-\dfrac12(x-2)`, reason: [tex`The normal passes through the same point $(2,1)$.`, tex`法线也经过切点 $(2,1)$，代入点斜式。`] },
            { math: tex`y=-\dfrac12x+2`, reason: ['Expand the bracket and collect the constants.', '展开括号，合并常数项。'] },
          ],
        },
        practice: ['p1-foundation-7-normal-gradient', 'p1-foundation-7-normal-to-horizontal-tangent', 'p1-foundation-7-normal-equation'],
      },
      {
        id: 'second-derivative',
        title: ['Second derivative', '二阶导数'],
        objective: ['Find the rate of change of the gradient.', '求斜率的变化率。'],
        rule: [
          tex`Differentiate the first derivative once to obtain $f''(x)$. Squaring $f'(x)$ gives a different operation.`,
          tex`对一阶导函数再求一次导数得到 $f''(x)$。注意区分二阶导数与一阶导数的平方。`,
        ],
        notePage: 21,
        example: {
          prompt: [tex`Find $f''(x)$ for $f(x)=2x^3-5x^2+4x$.`, tex`已知 $f(x)=2x^3-5x^2+4x$，求 $f''(x)$。`],
          steps: [
            { math: tex`f'(x)=6x^2-10x+4`, reason: ['Differentiate the original polynomial term by term.', '对原多项式逐项求导。'] },
            { math: tex`f''(x)=12x-10`, reason: [tex`Differentiate the gradient function. The constant $4$ now contributes zero.`, tex`再对导函数求导，这一次常数项 $4$ 的导数为零。`] },
          ],
        },
        practice: ['p1-foundation-7-second-derivative-operation', 'p1-foundation-7-second-derivative-from-negative-power', 'p1-foundation-7-second-derivative'],
      },
    ],
  },
]

export const translations: Readonly<Record<string, QuestionTranslation>> = {
  'p1-foundation-7-secant-gradient': {
    prompt: '求经过 $A(-1,4)$ 和 $B(3,-2)$ 的割线斜率。',
  },
  'p1-foundation-7-secant-approaches-tangent': {
    context: '点 $P$ 和 $Q$ 在同一条光滑曲线上，点 $P$ 固定。',
    prompt: '怎样移动才能使割线 $PQ$ 的斜率趋近于 $P$ 处的切线斜率？',
    options: ['使 $Q$ 沿曲线靠近 $P$。', '使 $Q$ 沿曲线远离 $P$。', '将 $P$ 移到 $Q$ 处并固定 $Q$。', '竖直移动 $Q$，直到它与 $P$ 等高。'],
  },
  'p1-foundation-7-tangent-gradient': {
    context: tex`曲线的导函数为 $f'(x)=6x^2-5$。`,
    prompt: '求 $x=-1$ 处的切线斜率。',
  },
  'p1-foundation-7-constant-derivative': {
    context: '已知函数 $g(x)=5x^3-7$。',
    prompt: tex`常数项 $-7$ 对 $g^{\prime}(x)$ 的贡献是多少？`,
  },
  'p1-foundation-7-polynomial-derivative': { prompt: '求 $f(x)=2x^4-3x^2+5$ 的导函数。' },
  'p1-foundation-7-negative-power-derivative': {
    context: tex`设 $y=6x^{-3}$，其中 $x\ne 0$。`,
    prompt: tex`求 $\dfrac{dy}{dx}$。`,
  },
  'p1-learn-7-reciprocal-derivative': {
    context: tex`设 $y=-\dfrac{7}{x^4}$，其中 $x\ne0$。`,
    prompt: tex`求 $\dfrac{dy}{dx}$。`,
  },
  'p1-foundation-7-inner-linear-derivative': {
    context: '对于 $y=(7-2x)^{-4}$，令 $u=7-2x$。',
    prompt: tex`求 $\dfrac{\mathrm du}{\mathrm dx}$。`,
  },
  'p1-foundation-7-outer-negative-power-derivative': {
    context: tex`已知 $u=2x+5$，$y=u^{-3}$，其中 $u\ne0$。`,
    prompt: tex`求 $\dfrac{\mathrm{d}y}{\mathrm{d}u}$。`,
  },
  'p1-foundation-7-chain-rule-multiply-derivatives': {
    context: tex`某复合函数满足 $u=5x-3$ 且 $\dfrac{\mathrm dy}{\mathrm du}=-3u^{-4}$。`,
    prompt: tex`以下哪一项给出 $\dfrac{\mathrm dy}{\mathrm dx}$？`,
  },
  'p1-foundation-7-chain-rule-negative-power': {
    context: tex`设 $y=(4x+1)^{-2}$，其中 $x\ne-\dfrac{1}{4}$。`,
    prompt: tex`求 $\dfrac{dy}{dx}$。`,
  },
  'p1-foundation-7-chain-rule-signed-coefficient': {
    context: tex`设 $y=(6-5x)^{-2}$，其中 $x\ne\dfrac{6}{5}$。导数可写成 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=k(6-5x)^{-3}$。`,
    prompt: '求 $k$ 的值。',
  },
  'p1-foundation-7-chain-rule-scaled-negative-power': {
    context: tex`设 $y=3(4-2x)^{-3}$，其中 $x\ne2$。`,
    prompt: tex`求 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$。`,
  },
  'p1-foundation-7-chain-rule-negative-multiplier': {
    context: tex`设 $y=-2(5-3x)^{-2}$，其中 $x\ne\dfrac{5}{3}$。`,
    prompt: tex`求 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$。`,
  },
  'p1-foundation-7-tangent-point-slope-form': {
    context: '在点 $(-3,2)$ 处，切线斜率为 $-2$。',
    prompt: '以下哪个方程表示这条切线？',
  },
  'p1-foundation-7-tangent-equation': {
    context: '曲线在 $P(-1,4)$ 处的斜率为 $3$。',
    prompt: '求 $P$ 处的切线方程。',
  },
  'p1-foundation-7-normal-gradient': {
    context: '曲线在 $P(-2,5)$ 处的切线斜率为 $-4$。',
    prompt: '求 $P$ 处的法线斜率。',
  },
  'p1-foundation-7-normal-to-horizontal-tangent': {
    context: '某曲线在 $P(4,-2)$ 处的切线水平。',
    prompt: '以下哪个方程表示曲线在 $P$ 处的法线？',
  },
  'p1-foundation-7-normal-equation': {
    context: tex`曲线在 $P(2,-1)$ 处的法线斜率为 $-\dfrac12$。`,
    prompt: '求 $P$ 处的法线方程。',
  },
  'p1-foundation-7-second-derivative-operation': {
    context: tex`已知函数 $h$ 的导函数 $h^{\prime}(x)$。`,
    prompt: tex`怎样得到 $h^{\prime\prime}(x)$？`,
    options: [tex`对 $h^{\prime}(x)$ 求一次导数。`, tex`将 $h^{\prime}(x)$ 平方。`, tex`对 $h^{\prime}(x)$ 求两次导数。`, '对 $h(x)$ 求一次导数。'],
  },
  'p1-foundation-7-second-derivative-from-negative-power': {
    context: tex`当 $x\ne0$ 时，一阶导函数为 $k^{\prime}(x)=-3x^{-2}+6$。`,
    prompt: tex`以下哪一项是 $k^{\prime\prime}(x)$？`,
  },
  'p1-foundation-7-second-derivative': {
    context: tex`已知一阶导数 $\dfrac{dy}{dx}=9x^2-4x+2$。`,
    prompt: tex`求 $\dfrac{d^2y}{dx^2}$。`,
  },
}
