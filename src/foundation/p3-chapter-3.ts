import type { FoundationChapter } from './types.ts'

const tex = String.raw

// P3 Knowledge Notes, PDF pages 12–13 and 15, sections 3.1 and 3.3.
export const p3Chapter3: FoundationChapter = {
  number: 3,
  title: ['Trigonometry', '三角函数'],
  sections: [
    {
      id: 'reciprocal-trigonometric-functions',
      title: ['Secant, cosecant and cotangent', '正割、余割与余切'],
      questions: [
        {
          id: 'p3-foundation-3-cotangent-at-zero-cosine',
          number: 1,
          skill: ['Evaluate cotangent when cosine is zero', '求余弦为零时的余切值'],
          prompt: tex`Find the value of $\cot\left(\dfrac{3\pi}{2}\right)$.`,
          answer: {
            type: 'choice',
            options: ['Undefined', tex`$-1$`, tex`$1$`, tex`$0$`],
            correct: 3,
          },
          marks: 1,
          seconds: 35,
          solution: [
            tex`Use $\cot x=\dfrac{\cos x}{\sin x}$ for $\sin x\ne0$.
At $x=\dfrac{3\pi}{2}$, $\cos x=0$ and $\sin x=-1$, so $\cot x=\dfrac{0}{-1}=0$.`,
            tex`当 $\sin x\ne0$ 时，$\cot x=\dfrac{\cos x}{\sin x}$。
当 $x=\dfrac{3\pi}{2}$ 时，$\cos x=0$ 且 $\sin x=-1$，所以 $\cot x=\dfrac{0}{-1}=0$。`,
          ],
          retry: [
            tex`Use the sine and cosine definition, then check its denominator at $\dfrac{3\pi}{2}$.`,
            tex`用正弦和余弦写出余切的定义，再检查分母在 $\dfrac{3\pi}{2}$ 处的值。`,
          ],
          optionRetry: [
            [tex`$\tan x$ is undefined here. For $\cot x=\dfrac{\cos x}{\sin x}$, the denominator is $\sin x$ and has value $-1$.`,
              tex`这里的 $\tan x$ 无定义。$\cot x=\dfrac{\cos x}{\sin x}$ 的分母是 $\sin x$，它在这里等于 $-1$。`],
            [tex`$-1$ is the sine value. Find the cosine as well and form the quotient.`,
              tex`$-1$ 是正弦值。还要找出余弦值，再计算两者的商。`],
            [tex`Use the signed sine value at $\dfrac{3\pi}{2}$. The numerator in the cotangent formula is the cosine value.`,
              tex`保留 $\dfrac{3\pi}{2}$ 处正弦值的符号。余切公式的分子是余弦值。`],
            null,
          ],
        },
        {
          id: 'p3-foundation-3-cosecant-to-sine',
          number: 2,
          skill: ['Rewrite a cosecant equation in terms of sine', '将余割方程改写为正弦方程'],
          context: tex`Suppose $\operatorname{cosec}\theta=-\dfrac{5}{2}$.`,
          prompt: tex`Which equation must $\theta$ satisfy?`,
          answer: {
            type: 'choice',
            options: [tex`$\sin\theta=\dfrac{2}{5}$`, tex`$\sin\theta=-\dfrac{2}{5}$`,
              tex`$\sin\theta=-\dfrac{5}{2}$`, tex`$\cos\theta=-\dfrac{2}{5}$`],
            correct: 1,
          },
          marks: 1,
          seconds: 35,
          solution: [
            tex`Use $\operatorname{cosec}\theta=\dfrac{1}{\sin\theta}$. Taking reciprocals gives $\sin\theta=-\dfrac{2}{5}$.`,
            tex`由 $\operatorname{cosec}\theta=\dfrac{1}{\sin\theta}$，两边取倒数，得 $\sin\theta=-\dfrac{2}{5}$。`,
          ],
          retry: [
            'Identify the function whose reciprocal is cosecant, then take the reciprocal of the signed value.',
            '先辨认余割是哪一个三角函数的倒数，再对带符号的数取倒数。',
          ],
          optionRetry: [
            [tex`Taking the reciprocal of a negative number preserves its sign.`,
              tex`负数取倒数后仍是负数。`],
            null,
            [tex`$-\dfrac{5}{2}$ is the given cosecant. The sine is its reciprocal and lies between $-1$ and $1$.`,
              tex`$-\dfrac{5}{2}$ 是题目给出的余割值。正弦是它的倒数，且在 $-1$ 与 $1$ 之间。`],
            [tex`The reciprocal of cosine is secant. Cosecant uses the sine function.`,
              tex`余弦的倒数是正割。余割用的是正弦函数。`],
          ],
        },
        {
          id: 'p3-foundation-3-solve-cosecant-signed-interval',
          number: 3,
          skill: ['Find all angles in a cosecant equation', '求指定区间内余割方程的全部解'],
          prompt: tex`Solve $\operatorname{cosec} x=-\sqrt{2}$ for $-\pi<x\le\pi$. Give your answers exactly in radians.`,
          answer: { type: 'set', expected: ['-3*pi/4', '-pi/4'], unit: 'radian' },
          marks: 2,
          seconds: 65,
          solution: [
            tex`Since $\operatorname{cosec}x=\dfrac{1}{\sin x}$ where defined, the equation gives $\sin x=-\dfrac{\sqrt{2}}{2}$.
The reference angle is $\dfrac{\pi}{4}$. The two angles with negative sine in the stated interval are $-\dfrac{\pi}{4}$ and $-\dfrac{3\pi}{4}$.
Both sine values are non-zero, so both angles satisfy the original equation.`,
            tex`在余割有定义的地方，$\operatorname{cosec}x=\dfrac{1}{\sin x}$，所以 $\sin x=-\dfrac{\sqrt{2}}{2}$。
参考角是 $\dfrac{\pi}{4}$。在给定区间内，符合该负正弦值的两个角是 $-\dfrac{\pi}{4}$ 和 $-\dfrac{3\pi}{4}$。
这两个角的正弦值都不为零，因此都满足原方程。`,
          ],
          retry: [
            tex`Take the reciprocal and find the reference angle. On the sine graph, check both parts below the axis inside $-\pi<x<0$.`,
            tex`先取倒数求参考角。观察正弦图像在 $-\pi<x<0$ 内横轴下方的两段，找出两个解。`,
          ],
        },
      ],
    },
    {
      id: 'double-angle-formulae',
      title: ['Double angles', '二倍角'],
      questions: [
        {
          id: 'p3-foundation-3-double-angle-cosine-only',
          number: 4,
          skill: ['Rewrite a cosine double angle using only cosine', '只用余弦改写余弦二倍角'],
          prompt: tex`Which expression is identically equal to $\cos(2x)$?`,
          answer: {
            type: 'choice',
            options: [
              tex`$1-2\cos^2x$`,
              tex`$2\cos x$`,
              tex`$2\cos^2x-1$`,
              tex`$\cos^2x-1$`,
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Start with $\cos(2x)=\cos^2x-\sin^2x$.
Replace $\sin^2x$ by $1-\cos^2x$ to obtain $\cos^2x-(1-\cos^2x)=2\cos^2x-1$.`,
            tex`先写出 $\cos(2x)=\cos^2x-\sin^2x$。
用 $1-\cos^2x$ 替换 $\sin^2x$，得 $\cos^2x-(1-\cos^2x)=2\cos^2x-1$。`,
          ],
          retry: [
            tex`Start with $\cos^2x-\sin^2x$. Replace $\sin^2x$ and take care of the minus sign before the bracket.`,
            tex`从 $\cos^2x-\sin^2x$ 出发，替换 $\sin^2x$ 后留意括号前的减号。`,
          ],
          optionRetry: [
            [tex`$1-2\sin^2x$ is a form of $\cos(2x)$. When using $\cos^2x$ instead, derive the formula from $\cos^2x-\sin^2x$.`,
              tex`$1-2\sin^2x$ 是 $\cos(2x)$ 的一种写法。若改用 $\cos^2x$，从 $\cos^2x-\sin^2x$ 重新推导。`],
            [tex`Doubling the angle takes place inside the cosine. Try $x=0$ to check whether multiplying $\cos x$ by $2$ gives the same value.`,
              tex`二倍角是把余弦括号里的角乘以 $2$。代入 $x=0$，比较它与 $2\cos x$ 的值。`],
            null,
            [tex`Expand $\cos^2x-(1-\cos^2x)$, then collect both terms containing $\cos^2x$.`,
              tex`去掉 $\cos^2x-(1-\cos^2x)$ 的括号，再合并两项 $\cos^2x$。`],
          ],
        },
        {
          id: 'p3-foundation-3-double-angle-transform-half-open-interval',
          number: 5,
          skill: ['Transform both endpoints for a double-angle substitution', '作二倍角代换时变换两个端点'],
          context: tex`To solve a trigonometric equation for $-\dfrac{\pi}{4}\le x<\dfrac{3\pi}{4}$, a student sets $t=2x$.`,
          prompt: tex`Find the corresponding interval for $t$.`,
          answer: {
            type: 'choice',
            options: [
              tex`$-\dfrac{\pi}{4}\le t<\dfrac{3\pi}{4}$`,
              tex`$-\dfrac{\pi}{2}< t\le\dfrac{3\pi}{2}$`,
              tex`$-\dfrac{\pi}{4}\le t<\dfrac{3\pi}{2}$`,
              tex`$-\dfrac{\pi}{2}\le t<\dfrac{3\pi}{2}$`,
            ],
            correct: 3,
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`Multiply both endpoints by $2$ to get $-\dfrac{\pi}{2}$ and $\dfrac{3\pi}{2}$.
Multiplication by a positive number preserves endpoint order and inclusion, so $-\dfrac{\pi}{2}\le t<\dfrac{3\pi}{2}$.`,
            tex`把两个端点都乘以 $2$，得 $-\dfrac{\pi}{2}$ 和 $\dfrac{3\pi}{2}$。
乘以正数时，端点的先后顺序和是否取到均保持原样，所以 $-\dfrac{\pi}{2}\le t<\dfrac{3\pi}{2}$。`,
          ],
          retry: [
            tex`Apply $t=2x$ to each endpoint. Check which original endpoint is included.`,
            tex`把两个端点分别代入 $t=2x$，再检查原区间取到了哪个端点。`,
          ],
          optionRetry: [
            [tex`This is the interval for $x$. Find the values of $2x$ at both boundaries.`,
              tex`这是 $x$ 的区间。请分别求出两个端点对应的 $2x$。`],
            [tex`The transformed boundary values are correct. The original lower endpoint is included and the upper one is excluded.`,
              tex`变换后的端点数值正确。原区间取到左端点，右端点不取。`],
            [tex`Both angles are multiplied by $2$, including the negative lower endpoint.`,
              tex`两个端点对应的角都要乘以 $2$，包括负的左端点。`],
            null,
          ],
        },
        {
          id: 'p3-foundation-3-double-angle-cosine-equation',
          number: 6,
          skill: ['Solve a double-angle equation without losing a factor branch', '化简二倍角方程并保留因式各分支的解'],
          prompt: tex`Solve $\cos(2x)=2\cos x-1$ for $-\pi\le x<\pi$. Give your answers exactly in radians.`,
          answer: { type: 'set', expected: ['-pi/2', '0', 'pi/2'], unit: 'radian' },
          marks: 3,
          seconds: 85,
          solution: [
            tex`Use $\cos(2x)=2\cos^2x-1$ to give $2\cos^2x-1=2\cos x-1$.
Collect the terms and factorise to get $2\cos x(\cos x-1)=0$.
Solve both branches. In $-\pi\le x<\pi$, $\cos x=0$ gives $x=-\dfrac{\pi}{2}$ or $x=\dfrac{\pi}{2}$, and $\cos x=1$ gives $x=0$.
The solutions are $-\dfrac{\pi}{2}$, $0$ and $\dfrac{\pi}{2}$.`,
            tex`代入 $\cos(2x)=2\cos^2x-1$，得 $2\cos^2x-1=2\cos x-1$。
移项并分解因式，得 $2\cos x(\cos x-1)=0$。
分别解两种情况。在 $-\pi\le x<\pi$ 内，$\cos x=0$ 给出 $x=-\dfrac{\pi}{2}$ 或 $x=\dfrac{\pi}{2}$，$\cos x=1$ 给出 $x=0$。
所以 $x=-\dfrac{\pi}{2}$、$0$、$\dfrac{\pi}{2}$。`,
          ],
          retry: [
            tex`Express $\cos(2x)$ in terms of $\cos x$. Factorise after collecting terms and set each factor equal to zero, since dividing by $\cos x$ could lose solutions.`,
            tex`用 $\cos x$ 表示 $\cos(2x)$。移项后分解因式，并令两个因式分别等于零。直接约掉 $\cos x$ 可能丢解。`,
          ],
        },
      ],
    },
  ],
}
