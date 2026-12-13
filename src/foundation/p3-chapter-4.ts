import type { FoundationChapter } from './types.ts'

const tex = String.raw

// P3 Knowledge Notes, §4.1, PDF page 20.
export const p3Chapter4: FoundationChapter = {
  number: 4,
  title: ['Differentiation', '微分'],
  sections: [
    {
      id: 'product-and-chain-rule',
      title: ['Product and chain rule', '乘法法则与链式法则'],
      questions: [
        {
          id: 'p3-foundation-4-product-rule-two-terms',
          number: 1,
          skill: ['Include both terms of the product rule', '写全乘法法则的两项'],
          context: tex`Let $y=(2x-1)e^x$.`,
          prompt: tex`Which expression is equal to $\dfrac{\mathrm{d}y}{\mathrm{d}x}$?`,
          answer: {
            type: 'choice',
            options: [
              tex`$2e^x$`,
              tex`$2e^x+(2x-1)e^x$`,
              tex`$(2x-1)e^x$`,
              tex`$e^x+(2x-1)e^x$`,
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`For $u=2x-1$ and $v=e^x$, the derivatives are $u'=2$ and $v'=e^x$.
The product rule gives $y'=u'v+uv'=2e^x+(2x-1)e^x$.`,
            tex`取 $u=2x-1$、$v=e^x$，则 $u'=2$、$v'=e^x$。
由乘法法则，$y'=u'v+uv'=2e^x+(2x-1)e^x$。`,
          ],
          retry: [
            tex`Write $u'v$ and $uv'$ separately. In each term, differentiate one factor and keep the other factor.`,
            tex`分别写出 $u'v$ 和 $uv'$。每一项中只对一个因子求导，另一个因子保留原式。`,
          ],
          optionRetry: [
            [tex`This is $u'v$. Include the term obtained by differentiating $v$ and retaining $u$.`,
              tex`这一项是 $u'v$。还要保留 $u$，对 $v$ 求导，写出另一项。`],
            null,
            [tex`This is $uv'$. Include the contribution from differentiating $2x-1$.`,
              tex`这一项是 $uv'$。还要写出对 $2x-1$ 求导得到的那一项。`],
            [tex`The derivative of $2x-1$ is $2$. Check the coefficient in $u'v$.`,
              tex`$2x-1$ 的导数是 $2$。再核对 $u'v$ 的系数。`],
          ],
        },
        {
          id: 'p3-foundation-4-chain-factor-in-product',
          number: 2,
          skill: ['Apply the chain rule to one factor in a product', '对乘积中的一个因子应用链式法则'],
          context: tex`Let $y=(3-x)\sin(2x)$. In the product rule, one term comes from differentiating $\sin(2x)$ while keeping $3-x$.`,
          prompt: 'Which expression gives that term?',
          answer: {
            type: 'choice',
            options: [
              tex`$(3-x)\cos(2x)$`,
              tex`$-2(3-x)\cos(2x)$`,
              tex`$2\cos(2x)$`,
              tex`$2(3-x)\cos(2x)$`,
            ],
            correct: 3,
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`The chain rule gives $\dfrac{\mathrm{d}}{\mathrm{d}x}\sin(2x)=2\cos(2x)$.
Multiply by the unchanged factor $3-x$ to get $2(3-x)\cos(2x)$.`,
            tex`由链式法则，$\dfrac{\mathrm{d}}{\mathrm{d}x}\sin(2x)=2\cos(2x)$。
乘上保留的因子 $3-x$，得到 $2(3-x)\cos(2x)$。`,
          ],
          retry: [
            tex`Differentiate the outer sine and multiply by the derivative of $2x$. Retain the other factor.`,
            tex`对外层正弦求导，再乘以内层 $2x$ 的导数。另一个因子保留原式。`,
          ],
          optionRetry: [
            [tex`The derivative of the inner expression $2x$ supplies a factor of $2$.`,
              tex`内层 $2x$ 的导数提供因数 $2$。`],
            [tex`Differentiating sine gives positive cosine, and the inner derivative is $2$.`,
              tex`正弦求导得到正的余弦，内层导数也是正数 $2$。`],
            [tex`This is the derivative of $\sin(2x)$. Keep the factor $3-x$ in this term.`,
              tex`这是 $\sin(2x)$ 的导数。本项还需要保留因子 $3-x$。`],
            null,
          ],
        },
        {
          id: 'p3-foundation-4-product-rule-gradient',
          number: 3,
          skill: ['Find a gradient using the product and chain rules', '用乘法法则和链式法则求指定点的梯度'],
          context: tex`The curve has equation $y=(x+3)e^{-3(x+1)}$.`,
          prompt: tex`Find the gradient of the curve at $x=-1$.`,
          answer: { type: 'exact', expected: '-5' },
          marks: 2,
          seconds: 60,
          solution: [
            tex`By the chain rule, $\dfrac{\mathrm{d}}{\mathrm{d}x}e^{-3(x+1)}=-3e^{-3(x+1)}$.
The product rule gives $y'=e^{-3(x+1)}-3(x+3)e^{-3(x+1)}$.
At $x=-1$, $e^{-3(x+1)}=1$ and $x+3=2$, so $y'=1-3(2)=-5$.`,
            tex`由链式法则，$\dfrac{\mathrm{d}}{\mathrm{d}x}e^{-3(x+1)}=-3e^{-3(x+1)}$。
由乘法法则，$y'=e^{-3(x+1)}-3(x+3)e^{-3(x+1)}$。
当 $x=-1$ 时，$e^{-3(x+1)}=1$，$x+3=2$，所以 $y'=1-3(2)=-5$。`,
          ],
          retry: [
            tex`Differentiate the product before substituting $x=-1$. Check the sign of the derivative of the exponent.`,
            tex`先对乘积求导，再代入 $x=-1$。检查指数求导后的正负号。`,
          ],
        },
      ],
    },
    {
      // P3 Knowledge Notes, §4.6, PDF page 25.
      id: 'implicit-differentiation',
      title: ['Implicit differentiation', '隐函数求导'],
      questions: [
        {
          id: 'p3-foundation-4-implicit-chain-rule',
          number: 4,
          skill: ['Differentiate a power of a dependent variable', '对因变量的幂求导'],
          context: tex`Let $y$ be a differentiable function of $x$.`,
          prompt: tex`Differentiate $4y^3$ with respect to $x$.`,
          answer: {
            type: 'choice',
            options: [
              tex`$12y^2$`,
              tex`$12y^2\dfrac{\mathrm{d}y}{\mathrm{d}x}$`,
              tex`$4y^2\dfrac{\mathrm{d}y}{\mathrm{d}x}$`,
              tex`$12y^3\dfrac{\mathrm{d}y}{\mathrm{d}x}$`,
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 30,
          solution: [
            tex`Differentiating $4y^3$ with respect to $y$ gives $12y^2$.
Since $y$ depends on $x$, the chain rule gives $\dfrac{\mathrm{d}}{\mathrm{d}x}(4y^3)=12y^2\dfrac{\mathrm{d}y}{\mathrm{d}x}$.`,
            tex`先对 $y$ 求导，得到 $12y^2$。
因为 $y$ 是 $x$ 的函数，由链式法则得 $\dfrac{\mathrm{d}}{\mathrm{d}x}(4y^3)=12y^2\dfrac{\mathrm{d}y}{\mathrm{d}x}$。`,
          ],
          retry: [
            tex`Apply the power rule to the outer function and the chain rule to the inner function $y$.`,
            tex`外层用幂函数求导法则，内层 $y$ 随 $x$ 变化，用链式法则相乘。`,
          ],
          optionRetry: [
            [tex`This is the derivative with respect to $y$. Include the rate at which $y$ changes with $x$.`,
              tex`这是对 $y$ 求导的结果。还要乘上 $y$ 对 $x$ 的变化率。`],
            null,
            [tex`The power rule brings down the exponent $3$ as a factor as well as reducing the power.`,
              tex`幂函数求导时，指数 $3$ 除了降一次，还要乘到系数里。`],
            [tex`The factor $3$ is present. Remember to reduce the exponent by one.`,
              tex`已乘上因数 $3$。记得把指数减一。`],
          ],
        },
        {
          id: 'p3-foundation-4-implicit-product-rule',
          number: 5,
          skill: ['Differentiate a product involving both variables', '对同时含两个变量的乘积求导'],
          context: tex`Let $y$ depend on $x$ and use $y'=\dfrac{\mathrm{d}y}{\mathrm{d}x}$.`,
          prompt: tex`Differentiate $xy^2$ with respect to $x$.`,
          answer: {
            type: 'choice',
            options: [
              tex`$2xyy'$`,
              tex`$2yy'$`,
              tex`$y^2+2xy$`,
              tex`$y^2+2xyy'$`,
            ],
            correct: 3,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The product rule gives $\dfrac{\mathrm{d}}{\mathrm{d}x}(xy^2)=1\cdot y^2+x\dfrac{\mathrm{d}}{\mathrm{d}x}(y^2)$.
By the chain rule, $\dfrac{\mathrm{d}}{\mathrm{d}x}(y^2)=2yy'$, so the derivative is $y^2+2xyy'$.`,
            tex`由乘法法则，$\dfrac{\mathrm{d}}{\mathrm{d}x}(xy^2)=1\cdot y^2+x\dfrac{\mathrm{d}}{\mathrm{d}x}(y^2)$。
由链式法则，$\dfrac{\mathrm{d}}{\mathrm{d}x}(y^2)=2yy'$，所以导数为 $y^2+2xyy'$。`,
          ],
          retry: [
            tex`Write two product-rule terms. Differentiate one factor at a time and keep the other factor.`,
            tex`用乘法法则写出两项。每项只对一个因子求导，另一个因子保留原式。`,
          ],
          optionRetry: [
            [tex`This term comes from differentiating $y^2$. Add the term from differentiating $x$.`,
              tex`这一项来自对 $y^2$ 求导。还要加上对 $x$ 求导所得的一项。`],
            [tex`Multiplying the derivatives of the two factors does not give the derivative of their product. Form the two product-rule terms.`,
              tex`先分别形成乘法法则的两项，每项只对其中一个因子求导。`],
            [tex`The two product-rule terms are present. Include $y'$ when differentiating $y^2$ with respect to $x$.`,
              tex`已经写出乘法法则的两项。对 $x$ 求 $y^2$ 的导数时，记得乘上 $y'$。`],
            null,
          ],
        },
        {
          id: 'p3-foundation-4-implicit-gradient-at-point',
          number: 6,
          skill: ['Find the gradient at a point on an implicit curve', '求隐式曲线在指定点的梯度'],
          context: tex`The curve $2x^2-xy+3y^2=9$ passes through $(2,1)$.`,
          prompt: tex`Find the gradient of the curve at $(2,1)$.`,
          answer: { type: 'exact', expected: '-7/4' },
          marks: 3,
          seconds: 80,
          solution: [
            tex`Write $y'=\dfrac{\mathrm{d}y}{\mathrm{d}x}$. Differentiate with respect to $x$ to obtain $4x-(y+xy')+6yy'=0$.
Collect the terms in $y'$ to get $(6y-x)y'=y-4x$.
At $(2,1)$, the equation becomes $(6-2)y'=1-8$.
Therefore $y'=-\dfrac{7}{4}$.`,
            tex`记 $y'=\dfrac{\mathrm{d}y}{\mathrm{d}x}$。两边对 $x$ 求导，得 $4x-(y+xy')+6yy'=0$。
合并含 $y'$ 的项，得 $(6y-x)y'=y-4x$。
代入 $(2,1)$，得 $(6-2)y'=1-8$。
因此 $y'=-\dfrac{7}{4}$。`,
          ],
          retry: [
            tex`Differentiate before substituting the coordinates. The minus sign in front of $xy$ applies to both product-rule terms.`,
            tex`先求导，再代入坐标。$xy$ 前的负号要作用于乘法法则得到的两项。`,
          ],
        },
      ],
    },
  ],
}
