import type { FoundationChapter } from './types.ts'

const tex = String.raw

// P3 Knowledge Notes, PDF pages 7–8 and 11, sections 2.1–2.4 and 2.8.
export const p3Chapter2: FoundationChapter = {
  number: 2,
  title: ['Logarithms and exponential functions', '对数与指数函数'],
  sections: [
    {
      id: 'logarithms-and-equations',
      title: ['Logarithms and logarithmic equations', '对数与对数方程'],
      questions: [
        {
          id: 'p3-foundation-2-logarithm-reciprocal-argument',
          number: 1,
          skill: ['Read a logarithm as an exponent', '把对数读成指数'],
          prompt: tex`Find the value of $\log_3\left(\dfrac{1}{27}\right)$.`,
          answer: {
            type: 'choice',
            options: [tex`$3$`, tex`$-\dfrac{1}{3}$`, tex`$-3$`, tex`$\dfrac{1}{3}$`],
            correct: 2,
          },
          marks: 1,
          seconds: 35,
          solution: [
            tex`Let $k=\log_3\left(\dfrac{1}{27}\right)$. This means $3^k=\dfrac{1}{27}$.
Since $27=3^3$, its reciprocal is $3^{-3}$. Hence $k=-3$.`,
            tex`设 $k=\log_3\left(\dfrac{1}{27}\right)$，则 $3^k=\dfrac{1}{27}$。
由于 $27=3^3$，它的倒数是 $3^{-3}$，所以 $k=-3$。`,
          ],
          retry: [
            tex`Write $\dfrac{1}{27}$ as a power of $3$. The logarithm gives that exponent.`,
            tex`把 $\dfrac{1}{27}$ 写成 $3$ 的幂。对数值就是这个指数。`,
          ],
          optionRetry: [
            [tex`$3^3$ gives $27$. Which sign on the exponent gives the reciprocal?`,
              tex`$3^3$ 等于 $27$。指数取什么符号才能得到倒数？`],
            [tex`Test $3^{-\frac{1}{3}}$. Its denominator is a cube root of $3$. The required denominator is $3^3$.`,
              tex`检验 $3^{-\frac{1}{3}}$，它的分母是 $3$ 的立方根。题目所需的分母是 $3^3$。`],
            null,
            [tex`$3^{\frac{1}{3}}$ is a cube root and is greater than $1$. Check the sign and size of the exponent.`,
              tex`$3^{\frac{1}{3}}$ 是立方根，且大于 $1$。请检查指数的符号和大小。`],
          ],
        },
        {
          id: 'p3-foundation-2-domain-of-two-logarithms',
          number: 2,
          skill: ['Keep the original domain when combining logarithms', '合并对数时保留原定义域'],
          prompt: tex`Find the set of values of $x$ for which $\ln(x-2)+\ln(x+4)$ is defined.`,
          answer: {
            type: 'choice',
            options: [tex`$x>2$`, tex`$x<-4$ or $x>2$`, tex`$x>-4$`, tex`$x\ge 2$`],
            correct: 0,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Both original logarithms require positive arguments. Thus $x-2>0$ and $x+4>0$.
The two inequalities hold together exactly when $x>2$.`,
            tex`两个原式对数的真数都要大于零，所以 $x-2>0$ 且 $x+4>0$。
两条不等式同时成立的范围是 $x>2$。`,
          ],
          retry: [
            'Write a positivity condition for each argument and take the overlap.',
            '分别写出两个真数大于零的条件，再取两者的交集。',
          ],
          optionRetry: [
            null,
            [tex`When $x<-4$, the product of the two arguments is positive, but each original argument is negative.`,
              tex`当 $x<-4$ 时，两个真数的乘积为正，但原式的两个真数各为负。`],
            [tex`$x+4>0$ is one condition. Check that $x-2$ is positive as well.`,
              tex`$x+4>0$ 是一个条件。还要检查 $x-2$ 是否大于零。`],
            [tex`At $x=2$, the first argument is zero. A logarithm requires a strictly positive argument.`,
              tex`当 $x=2$ 时，第一个真数为零。对数的真数必须严格大于零。`],
          ],
        },
        {
          id: 'p3-foundation-2-solve-logarithm-quotient',
          number: 3,
          skill: ['Solve an equation using the logarithm quotient law', '用对数的商法则解方程'],
          prompt: tex`Solve $\log_2(2x-1)-\log_2(x-3)=2$.`,
          answer: { type: 'exact', expected: '11/2' },
          marks: 3,
          seconds: 75,
          solution: [
            tex`The original arguments require $2x-1>0$ and $x-3>0$, so $x>3$.
Use the quotient law to get $\log_2\left(\dfrac{2x-1}{x-3}\right)=2$.
Then $\dfrac{2x-1}{x-3}=2^2=4$, so $2x-1=4(x-3)$ and $2x=11$.
Thus $x=\dfrac{11}{2}$, which satisfies $x>3$.`,
            tex`原式要求 $2x-1>0$ 且 $x-3>0$，所以 $x>3$。
用商法则合并，得 $\log_2\left(\dfrac{2x-1}{x-3}\right)=2$。
因此 $\dfrac{2x-1}{x-3}=2^2=4$，所以 $2x-1=4(x-3)$，化简得 $2x=11$。
所以 $x=\dfrac{11}{2}$，满足 $x>3$。`,
          ],
          retry: [
            tex`Write the domain first. Subtracting logarithms makes a quotient of their arguments. What number has logarithm $2$ to base $2$?`,
            tex`先写定义域。两对数相减时，用前一个真数除以后一个真数。哪个数以 $2$ 为底的对数等于 $2$？`,
          ],
        },
      ],
    },
    {
      id: 'linearisation',
      title: ['Linearisation', '关系线性化'],
      questions: [
        {
          id: 'p3-foundation-2-linearisation-power-model-form',
          number: 4,
          skill: ['Write a power model in linear form', '把幂函数关系化为线性形式'],
          context: tex`For $y=Ax^n$, where $A>0$ and $x>0$, let $X=\ln x$ and $Y=\ln y$.`,
          prompt: tex`Which equation relates $Y$ to $X$?`,
          answer: {
            type: 'choice',
            options: [
              tex`$Y=nX+A$`,
              tex`$Y=nX+\ln A$`,
              tex`$Y=(\ln A)X+n$`,
              tex`$Y=X+n\ln A$`,
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`Taking logarithms gives $\ln y=\ln A+\ln(x^n)=\ln A+n\ln x$.
Substitute $Y=\ln y$ and $X=\ln x$ to obtain $Y=nX+\ln A$.`,
            tex`两边取自然对数，得 $\ln y=\ln A+\ln(x^n)=\ln A+n\ln x$。
代入 $Y=\ln y$ 和 $X=\ln x$，得 $Y=nX+\ln A$。`,
          ],
          retry: [
            tex`Use the product law on $Ax^n$ first. Then apply the power law to $x^n$.`,
            tex`先对 $Ax^n$ 使用对数的乘积法则，再对 $x^n$ 使用幂法则。`,
          ],
          optionRetry: [
            [tex`Taking the logarithm of the product gives one term from $A$ and one from $x^n$. What is the term from $A$?`,
              tex`对乘积取对数时，$A$ 和 $x^n$ 各产生一项。$A$ 对应的对数项是什么？`],
            null,
            [tex`Identify the term that contains $\ln x$. Its coefficient becomes the gradient when $X=\ln x$.`,
              tex`找出含 $\ln x$ 的一项。令 $X=\ln x$ 后，这一项的系数就是斜率。`],
            [tex`The power $n$ belongs to $x^n$ alone. Which logarithm should be multiplied by $n$?`,
              tex`指数 $n$ 只作用于 $x$。取对数后，$n$ 应该乘在哪一个对数项前？`],
          ],
        },
        {
          id: 'p3-foundation-2-linearisation-decreasing-exponential-gradient',
          number: 5,
          skill: ['Read the gradient of a linearised exponential model', '读出指数关系线性化后的斜率'],
          context: tex`The curve $y=7\left(\dfrac{1}{4}\right)^x$ is represented by a straight line when $\ln y$ is plotted against $x$.`,
          prompt: 'Find the gradient of the straight line.',
          answer: {
            type: 'choice',
            options: [tex`$\ln 4$`, tex`$\ln 7$`, tex`$-\ln 4$`, tex`$\dfrac{1}{4}$`],
            correct: 2,
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`Taking logarithms gives $\ln y=\ln 7+x\ln\left(\dfrac{1}{4}\right)$.
The coefficient of $x$ is the gradient. Since $\dfrac{1}{4}=4^{-1}$, the gradient is $-\ln 4$.`,
            tex`两边取自然对数，得 $\ln y=\ln 7+x\ln\left(\dfrac{1}{4}\right)$。
$x$ 的系数就是斜率。由于 $\dfrac{1}{4}=4^{-1}$，斜率为 $-\ln 4$。`,
          ],
          retry: [
            tex`Take logarithms and find the coefficient of $x$. Use the fact that the original base is less than $1$ to check the sign.`,
            tex`两边取对数，找出 $x$ 的系数。原指数函数的底数小于 $1$，可用这一点检查斜率的符号。`,
          ],
          optionRetry: [
            [tex`Keep the reciprocal in the base. Since $\dfrac{1}{4}=4^{-1}$, what sign does its logarithm have?`,
              tex`保留底数中的倒数。由于 $\dfrac{1}{4}=4^{-1}$，它的对数是什么符号？`],
            [tex`$\ln 7$ is the constant term. The gradient comes from the term that contains $x$.`,
              tex`$\ln 7$ 是常数项。斜率来自含 $x$ 的那一项。`],
            null,
            [tex`Take the logarithm of the base before reading the coefficient of $x$.`,
              tex`先对指数函数的底数取对数，再读出 $x$ 的系数。`],
          ],
        },
        {
          id: 'p3-foundation-2-linearisation-recover-power-exponent',
          number: 6,
          skill: ['Recover a power exponent from two points on the transformed line', '用变换后直线上的两点求幂指数'],
          context: tex`For a model $y=Ax^n$, where $A>0$ and $x>0$, the graph of $\ln y$ against $\ln x$ is a straight line. In the transformed coordinates, it passes through $(\ln 4,\ln 18)$ and $(\ln 16,\ln 9)$.`,
          prompt: tex`Find the exact value of $n$.`,
          answer: { type: 'exact', expected: '-1/2' },
          marks: 2,
          seconds: 75,
          solution: [
            tex`Taking logarithms gives $\ln y=n\ln x+\ln A$, so $n$ is the gradient of the transformed line.
Using the two points, $n=\dfrac{\ln 9-\ln 18}{\ln 16-\ln 4}=\dfrac{\ln\left(\frac{1}{2}\right)}{\ln 4}$.
Since $\ln\left(\dfrac{1}{2}\right)=-\ln 2$ and $\ln 4=2\ln 2$, $n=-\dfrac{1}{2}$.`,
            tex`两边取自然对数，得 $\ln y=n\ln x+\ln A$，故 $n$ 是变换后直线的斜率。
用给出的两点求斜率，得 $n=\dfrac{\ln 9-\ln 18}{\ln 16-\ln 4}=\dfrac{\ln\left(\frac{1}{2}\right)}{\ln 4}$。
因为 $\ln\left(\dfrac{1}{2}\right)=-\ln 2$，且 $\ln 4=2\ln 2$，所以 $n=-\dfrac{1}{2}$。`,
          ],
          retry: [
            tex`Use change in $\ln y$ divided by change in $\ln x$. Combine each difference using the logarithm quotient law.`,
            tex`用 $\ln y$ 的变化量除以 $\ln x$ 的变化量。再用对数的商法则分别化简分子和分母。`,
          ],
        },
      ],
    },
  ],
}
