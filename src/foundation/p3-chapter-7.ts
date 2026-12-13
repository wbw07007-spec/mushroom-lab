import type { FoundationChapter } from './types.ts'

const tex = String.raw

// P3 Knowledge Notes, §§7.1–7.2, PDF pages 34–35.
export const p3Chapter7: FoundationChapter = {
  number: 7,
  title: ['Further algebra', '进阶代数'],
  sections: [
    {
      id: 'rational-fractions',
      title: ['Rational fractions', '有理分式'],
      questions: [
        {
          id: 'p3-foundation-7-identify-proper-rational-fraction',
          number: 1,
          skill: ['Recognise a proper rational fraction', '辨认真分式'],
          prompt: 'Which of these rational fractions is proper as written?',
          answer: {
            type: 'choice',
            options: [
              tex`$\dfrac{3x^2+1}{x^2+2}$`,
              tex`$\dfrac{x-4}{x^2+1}$`,
              tex`$\dfrac{x^3+1}{x^2+1}$`,
              tex`$\dfrac{x^2+x+1}{x-1}$`,
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 30,
          solution: [
            tex`For a proper rational fraction, the numerator degree is strictly less than the denominator degree. Only $\dfrac{x-4}{x^2+1}$ satisfies this, with degrees $1$ and $2$.`,
            tex`真分式的分子次数严格小于分母次数。只有 $\dfrac{x-4}{x^2+1}$ 符合，分子次数为 $1$，分母次数为 $2$。`,
          ],
          retry: [
            'Find the highest power in the numerator and denominator and compare their exponents.',
            '找出分子和分母中的最高次幂，比较这两个指数。',
          ],
          optionRetry: [
            [tex`Both degrees are $2$. A proper rational fraction needs a strictly smaller degree on top.`,
              tex`分子、分母都是二次。真分式要求分子次数严格小于分母次数。`],
            null,
            [tex`The numerator has degree $3$. How does it compare with the denominator degree?`,
              tex`分子是三次。与分母次数比较一下。`],
            [tex`The denominator has degree $1$. Check whether the numerator degree is strictly smaller than $1$.`,
              tex`分母是一次。检查分子次数是否严格小于 $1$。`],
          ],
        },
        {
          id: 'p3-foundation-7-keep-domain-after-cancellation',
          number: 2,
          skill: ['Keep the original restrictions when cancelling factors', '约分后保留原定义域限制'],
          context: tex`Cancelling a common factor in $\dfrac{x^2+2x-15}{x^2-3x}$ gives $1+\dfrac{5}{x}$.`,
          prompt: tex`For which real values of $x$ is the original fraction defined?`,
          answer: {
            type: 'choice',
            options: [
              tex`All real $x$ except $0$`,
              tex`All real $x$ except $3$`,
              tex`All real $x$ except $-5$ and $0$`,
              tex`All real $x$ except $0$ and $3$`,
            ],
            correct: 3,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The original denominator is $x^2-3x=x(x-3)$, which vanishes at $x=0$ and $x=3$.
The fraction is defined for all real $x$ except those two values. The cancelled factor still restricts the original domain.`,
            tex`原分母为 $x^2-3x=x(x-3)$，在 $x=0$ 和 $x=3$ 时为零。
原分式的定义域是除这两个值之外的所有实数。约去的因式仍然限制原定义域。`,
          ],
          retry: [
            tex`Factorise the original denominator and find every zero of that denominator before cancellation.`,
            tex`先分解原分母，找出约分之前使分母为零的所有值。`,
          ],
          optionRetry: [
            [tex`The remaining factor explains $x=0$. Check which additional value makes the cancelled factor zero.`,
              tex`保留的因式说明要排除 $x=0$。再找使被约去的因式为零的值。`],
            [tex`The cancelled factor explains $x=3$. Check the other factor of the original denominator.`,
              tex`被约去的因式说明要排除 $x=3$。再检查原分母的另一个因式。`],
            [tex`At $x=-5$ the numerator vanishes. The domain restrictions come from the original denominator.`,
              tex`$x=-5$ 使分子为零。定义域的限制由原分母决定。`],
            null,
          ],
        },
        {
          id: 'p3-foundation-7-find-division-remainder',
          number: 3,
          skill: ['Find the remainder when the polynomial degrees are equal', '求同次多项式相除的余式'],
          prompt: tex`Find the remainder when $3x^2+5x-10$ is divided by $2x^2-x+4$.`,
          answer: { type: 'expression', expected: '13x/2-16' },
          marks: 2,
          seconds: 55,
          solution: [
            tex`The leading terms give the constant quotient $\dfrac{3}{2}$.
Multiplying the divisor by the quotient gives $\dfrac{3}{2}(2x^2-x+4)=3x^2-\dfrac{3}{2}x+6$.
Subtract this product from $3x^2+5x-10$ to obtain the remainder $\dfrac{13}{2}x-16$.`,
            tex`用最高次项相除，得常数商 $\dfrac{3}{2}$。
用此商乘除式，得 $\dfrac{3}{2}(2x^2-x+4)=3x^2-\dfrac{3}{2}x+6$。
用被除式 $3x^2+5x-10$ 减去这个积，所得余式为 $\dfrac{13}{2}x-16$。`,
          ],
          retry: [
            tex`Choose a quotient that cancels the $x^2$ term. Multiply the entire divisor by that quotient, then subtract.`,
            tex`先求能消去 $x^2$ 项的商。用所得商乘整个除式，再从被除式中减去。`,
          ],
        },
      ],
    },
    {
      id: 'distinct-linear-factors',
      title: ['Distinct linear factors', '不同线性因式'],
      questions: [
        {
          id: 'p3-foundation-7-distinct-linear-factors-template',
          number: 4,
          skill: ['Choose the partial-fraction form for three distinct linear factors', '选择含三个不同线性因式的部分分式形式'],
          prompt: tex`Which is the complete partial-fraction form of $\dfrac{5x^2+4}{x(2x-3)(x+4)}$, where $A$, $B$ and $C$ are constants?`,
          answer: {
            type: 'choice',
            options: [
              tex`$\dfrac{A}{x}+\dfrac{B}{2x-3}+\dfrac{C}{x+4}$`,
              tex`$\dfrac{Ax+B}{x(2x-3)}+\dfrac{C}{x+4}$`,
              tex`$\dfrac{A}{x}+\dfrac{B}{(2x-3)^2}+\dfrac{C}{x+4}$`,
              tex`$\dfrac{A}{x}+\dfrac{B}{2x-3}$`,
            ],
            correct: 0,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The degree of the numerator is less than that of the denominator, so no polynomial term is needed.
Each distinct linear factor has its own fraction with a constant numerator. Use $\dfrac{A}{x}+\dfrac{B}{2x-3}+\dfrac{C}{x+4}$.`,
            tex`分子次数低于分母次数，因此不需要多项式项。
每个不同的线性因式各对应一个分式，分子取常数。所得形式为 $\dfrac{A}{x}+\dfrac{B}{2x-3}+\dfrac{C}{x+4}$。`,
          ],
          retry: [
            'List the three linear factors. Give each one its own fraction with a constant numerator.',
            '列出三个线性因式。每个因式应各有一个分式，分子取常数。',
          ],
          optionRetry: [
            null,
            [tex`The first term still groups $x$ and $2x-3$ in one denominator. Split it into a fraction for each factor.`,
              tex`第一项仍把 $x$ 与 $2x-3$ 放在同一个分母里。应拆成两个分式，每个因式各对应一项。`],
            [tex`The factor $2x-3$ occurs only once in the original denominator. Use its first power.`,
              tex`$2x-3$ 在原分母中只出现一次，分解时保留它的一次幂。`],
            [tex`The factor $x+4$ has no term here. The original numerator is positive at $x=-4$, so this factor does not cancel.`,
              tex`这组选项漏掉了对应 $x+4$ 的项。原分子在 $x=-4$ 时为正，因此这个因式不能约去。`],
          ],
        },
        {
          id: 'p3-foundation-7-isolate-partial-fraction-coefficient',
          number: 5,
          skill: ['Choose the substitution that isolates one coefficient', '选取能单独求出指定系数的代入值'],
          context: tex`Clearing the denominators in a partial-fraction decomposition gives the identity $4x+1=A(3x+2)+B(x-5)$.`,
          prompt: tex`Which value of $x$ leaves a nonzero multiple of $B$ as the only term on the right-hand side?`,
          answer: {
            type: 'choice',
            options: [tex`$0$`, tex`$5$`, tex`$\dfrac{2}{3}$`, tex`$-\dfrac{2}{3}$`],
            correct: 3,
          },
          marks: 1,
          seconds: 35,
          solution: [
            tex`To eliminate the term in $A$, solve $3x+2=0$ to get $x=-\dfrac{2}{3}$.
At this value, $x-5=-\dfrac{17}{3}\ne 0$, so only the term in $B$ remains.
The equation is a polynomial identity after clearing the denominators, so the substitution is valid here.`,
            tex`要消去含 $A$ 的项，解 $3x+2=0$，得 $x=-\dfrac{2}{3}$。
此时 $x-5=-\dfrac{17}{3}\ne 0$，所以右边只剩含 $B$ 的项。
清除分母后得到的是多项式恒等式，因此可以在这里代入这个值。`,
          ],
          retry: [
            tex`Make the factor multiplying $A$ equal to zero while keeping the factor multiplying $B$ nonzero.`,
            tex`让与 $A$ 相乘的因式等于零，同时保证与 $B$ 相乘的因式不为零。`,
          ],
          optionRetry: [
            [tex`At $x=0$, both $3x+2$ and $x-5$ are nonzero. Both coefficients remain.`,
              tex`代入 $x=0$ 时，$3x+2$ 和 $x-5$ 都不为零，两个系数仍然出现。`],
            [tex`At $x=5$, the term in $B$ disappears. Choose the zero of the factor in the $A$ term instead.`,
              tex`代入 $x=5$ 会消去含 $B$ 的项。应找含 $A$ 的项里那个因式的零点。`],
            [tex`At $x=\dfrac{2}{3}$, $3x+2=4$. Check the sign of the solution to $3x+2=0$.`,
              tex`代入 $x=\dfrac{2}{3}$ 时，$3x+2=4$。请核对方程 $3x+2=0$ 的解的符号。`],
            null,
          ],
        },
        {
          id: 'p3-foundation-7-find-coefficient-nonmonic-factor',
          number: 6,
          skill: ['Find the coefficient for a nonmonic linear factor', '求首项系数不为一的线性因式所对应的部分分式系数'],
          context: tex`The partial-fraction decomposition of $\dfrac{6x^2-5x+8}{(2x-1)(x+3)(x-4)}$ is $\dfrac{A}{2x-1}+\dfrac{B}{x+3}+\dfrac{C}{x-4}$.`,
          prompt: tex`Find the exact value of $A$.`,
          answer: { type: 'exact', expected: '-4/7' },
          marks: 2,
          seconds: 65,
          solution: [
            tex`Clearing the denominators gives $6x^2-5x+8=A(x+3)(x-4)+B(2x-1)(x-4)+C(2x-1)(x+3)$.
Substitute $x=\dfrac{1}{2}$ in this identity so that the terms in $B$ and $C$ vanish.
This gives $7=A\left(\dfrac{7}{2}\right)\left(-\dfrac{7}{2}\right)=-\dfrac{49}{4}A$.
Dividing by $-\dfrac{49}{4}$ gives $A=-\dfrac{4}{7}$.`,
            tex`清除分母得到 $6x^2-5x+8=A(x+3)(x-4)+B(2x-1)(x-4)+C(2x-1)(x+3)$。
在这个恒等式中代入 $x=\dfrac{1}{2}$，消去含 $B$ 和 $C$ 的项。
得到 $7=A\left(\dfrac{7}{2}\right)\left(-\dfrac{7}{2}\right)=-\dfrac{49}{4}A$。
两边除以 $-\dfrac{49}{4}$，得 $A=-\dfrac{4}{7}$。`,
          ],
          retry: [
            tex`Clear the denominators before substituting the root of $2x-1$. Keep the sign of each of the two factors multiplying $A$.`,
            tex`先清除分母，再代入 $2x-1$ 的零点。保留与 $A$ 相乘的两个因式各自的符号。`,
          ],
        },
      ],
    },
  ],
}
