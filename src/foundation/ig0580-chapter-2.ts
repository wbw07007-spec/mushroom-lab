import type { FoundationChapter } from './types.ts'
import { ig0580Chapter2GraphSections } from './ig0580-chapter-2-graphs.ts'

const tex = String.raw

export const ig0580Chapter2: FoundationChapter = {
  number: 2,
  title: ['Algebra and graphs', '代数与图像'],
  sections: [
    {
      id: 'substitution-and-manipulation',
      title: ['Substitution and algebraic manipulation', '代入与代数化简'],
      notePage: 1,
      questions: [
        {
          id: 'ig0580-foundation-2-substitute-negative-value',
          number: 1,
          skill: ['Substitute a negative number into a polynomial', '将负数代入多项式'],
          prompt: tex`Find the value of $2a^2-5a+1$ when $a=-2$.`,
          answer: { type: 'choice', options: ['$19$', '$3$', '$-1$', '$-17$'], correct: 0 },
          marks: 1,
          seconds: 35,
          solution: [
            tex`Put the negative value in brackets wherever it replaces $a$.
$2(-2)^2-5(-2)+1=8+10+1=19$.`,
            tex`用负数替换 $a$ 时先加括号。
$2(-2)^2-5(-2)+1=8+10+1=19$。`,
          ],
          retry: ['Write the two substituted terms with brackets and check their signs separately.',
            '把代入的两项分别用括号写出，再逐项检查符号。'],
          optionRetry: [
            null,
            [tex`The linear term contributes $10$. Evaluate $(-2)^2$ before multiplying it by $2$.`,
              tex`一次项为 $10$。先算 $(-2)^2$，再乘 $2$。`],
            [tex`The square contributes $8$. Check the sign of the product $-5(-2)$.`,
              tex`平方项为 $8$。检查乘积 $-5(-2)$ 的符号。`],
            [tex`Test both signs. Squaring $-2$ gives a positive number, and multiplying two negatives gives a positive number.`,
              tex`检查两项的符号。$-2$ 的平方为正，两个负数相乘也为正。`],
          ],
        },
        {
          id: 'ig0580-foundation-2-expand-negative-multiplier',
          number: 2,
          skill: ['Distribute a negative multiplier across a bracket', '把负系数乘到括号内的每一项'],
          prompt: tex`Expand and simplify $7-2(3x-4)$.`,
          answer: {
            type: 'choice',
            options: [tex`$-1-6x$`, tex`$15-2x$`, tex`$15-6x$`, tex`$15+6x$`],
            correct: 2,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Multiply both bracket terms by $-2$ to obtain $7-6x+8$.
Combine the constants to give $15-6x$.`,
            tex`把括号内的两项都乘以 $-2$，得到 $7-6x+8$。
合并常数项，得 $15-6x$。`,
          ],
          retry: [tex`Calculate $(-2)(3x)$ and $(-2)(-4)$ separately.`,
            tex`分别计算 $(-2)(3x)$ 和 $(-2)(-4)$。`],
          optionRetry: [
            [tex`The $x$ term is right. Check whether $(-2)(-4)$ is positive or negative.`,
              tex`$x$ 项正确。请检查 $(-2)(-4)$ 是正还是负。`],
            [tex`The constant is right. The coefficient inside the bracket is $3$, so keep it when multiplying by $-2$.`,
              tex`常数项正确。括号内 $x$ 的系数是 $3$，乘以 $-2$ 时要保留它。`],
            null,
            [tex`The product $(-2)(-4)$ gives the correct constant contribution. Now apply the same multiplier to $3x$.`,
              tex`常数项已经正确。再将同一个系数 $-2$ 乘以 $3x$。`],
          ],
        },
        {
          id: 'ig0580-foundation-2-collect-after-subtraction',
          number: 3,
          skill: ['Collect like terms after removing a subtraction bracket', '去掉减号后的括号并合并同类项'],
          context: tex`The expression $5x^2-3x+7-(2x^2+4x-1)$ is written as $ax^2+bx+c$.`,
          prompt: tex`Find $b$ and $c$.`,
          answer: {
            type: 'ordered',
            expected: ['-7', '8'],
            labels: [['Coefficient of x, b', 'x 的系数 b'], ['Constant term, c', '常数项 c']],
          },
          marks: 2,
          seconds: 55,
          solution: [
            tex`Subtracting the bracket gives $5x^2-3x+7-2x^2-4x+1$.
Collect the $x^2$ terms, the $x$ terms and the constants. The result is $3x^2-7x+8$, so $b=-7$ and $c=8$.`,
            tex`去掉减号后的括号，得 $5x^2-3x+7-2x^2-4x+1$。
分别合并 $x^2$ 项、$x$ 项和常数项，得 $3x^2-7x+8$，所以 $b=-7$、$c=8$。`,
          ],
          retry: ['Change the sign of each term in the bracket before combining terms with the same power.',
            '先把括号内每一项的符号变一次，再合并次数相同的项。'],
        },
      ],
    },
    {
      id: 'completed-squares-and-quadratics',
      title: ['Completing the square and solving quadratics', '配方与解二次方程'],
      notePage: 2,
      questions: [
        {
          id: 'ig0580-foundation-2-recognise-completed-square',
          number: 4,
          skill: ['Match a quadratic to its completed square form', '为二次式选择正确的配方形式'],
          prompt: tex`Which expression is equal to $x^2-8x+13$ for every real $x$?`,
          answer: {
            type: 'choice',
            options: [tex`$(x-4)^2+3$`, tex`$(x+4)^2-3$`,
              tex`$(x-8)^2-51$`, tex`$(x-4)^2-3$`],
            correct: 3,
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`Half of $-8$ is $-4$, and $(x-4)^2=x^2-8x+16$.
Subtract $3$ from the square to make its constant term $13$.`,
            tex`$-8$ 的一半是 $-4$，且 $(x-4)^2=x^2-8x+16$。
在平方项外减去 $3$，就把常数项变为 $13$。`,
          ],
          retry: ['Expand your chosen square and check the linear and constant terms.',
            '展开所选的平方项，检查一次项和常数项。'],
          optionRetry: [
            [tex`The square gives the right $x$ term. Check whether $16$ needs to increase or decrease to give $13$.`,
              tex`平方项给出正确的一次项。想一想 $16$ 要怎样变成 $13$。`],
            [tex`The constant is right. The sign inside the bracket controls the sign of the $x$ term.`,
              tex`常数项正确。括号内的符号决定展开后 $x$ 项的符号。`],
            [tex`This gives the constant $13$. In $(x+h)^2$ the coefficient of $x$ is $2h$.`,
              tex`这能得到常数 $13$。在 $(x+h)^2$ 中，$x$ 的系数为 $2h$。`],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-2-check-discriminant',
          number: 5,
          skill: ['Use the discriminant to check for real solutions', '用判别式判断有没有实数解'],
          prompt: tex`Which statement about the real solutions of $2x^2+4x+3=0$ is correct?`,
          answer: {
            type: 'choice',
            options: [tex`$b^2-4ac=8$, so there are two distinct real solutions.`,
              tex`$b^2-4ac=0$, so there is one repeated real solution.`,
              tex`$b^2-4ac=-8$, so there are no real solutions.`,
              tex`$b^2-4ac=40$, so there are two distinct real solutions.`],
            correct: 2,
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`Use $a=2$, $b=4$ and $c=3$ to obtain $b^2-4ac=4^2-4(2)(3)=16-24=-8$.
The square root in the quadratic formula is therefore not real.`,
            tex`代入 $a=2$、$b=4$ 和 $c=3$，得 $b^2-4ac=4^2-4(2)(3)=16-24=-8$。
所以二次方程求根公式中的平方根不是实数。`,
          ],
          retry: [tex`Compute $b^2$ and $4ac$ first. Subtract in that order.`,
            tex`先分别计算 $b^2$ 和 $4ac$，再用前者减去后者。`],
          optionRetry: [
            [tex`Check the order of subtraction. Start with $b^2$, then subtract $4ac$.`,
              tex`检查相减的顺序。先算 $b^2$，再减去 $4ac$。`],
            [tex`Compute both terms accurately. Are $4^2$ and $4(2)(3)$ equal?`,
              tex`分别算出两项。$4^2$ 和 $4(2)(3)$ 相等吗？`],
            null,
            [tex`The expression has a minus sign before $4ac$. Use that sign when substituting the coefficients.`,
              tex`$4ac$ 前面是减号。把系数代入时要保留减号。`],
          ],
        },
        {
          id: 'ig0580-foundation-2-solve-nonmonic-quadratic',
          number: 6,
          skill: ['Solve a non-monic quadratic by factorising', '用因式分解解二次项系数不为一的方程'],
          prompt: tex`Solve $3x^2+5x-2=0$.`,
          answer: { type: 'set', expected: ['-2', '1/3'] },
          marks: 3,
          seconds: 70,
          solution: [
            tex`To produce $5x$, split the middle term into $6x-x$.
$3x^2+6x-x-2=(3x-1)(x+2)$.
Set each factor equal to zero to obtain $x=\dfrac{1}{3}$ or $x=-2$.`,
            tex`把中间项 $5x$ 拆成 $6x-x$。
$3x^2+6x-x-2=(3x-1)(x+2)$。
分别令两个因式等于零，得到 $x=\dfrac{1}{3}$ 或 $x=-2$。`,
          ],
          retry: ['Split the middle term, then factorise. A product is zero when at least one factor is zero.',
            '先拆分中间项，再分解因式。乘积等于零时，至少有一个因式等于零。'],
        },
      ],
    },
    {
      id: 'algebraic-fractions',
      title: ['Algebraic fractions and fractional equations', '代数分式与分式方程'],
      notePage: 3,
      questions: [
        {
          id: 'ig0580-foundation-2-retain-restriction-after-cancelling',
          number: 7,
          skill: ['Retain the original restriction after cancelling a factor', '约分后保留原式的限制条件'],
          prompt: tex`Which option gives $\dfrac{x^2-16}{x-4}$ in simplest form with the same domain?`,
          answer: {
            type: 'choice',
            options: [tex`$x-4$, with $x\ne4$`, tex`$x+4$, with $x\ne4$`,
              tex`$x+4$, with $x\ne-4$`, tex`$x+4$, with all real $x$ allowed`],
            correct: 1,
          },
          marks: 2,
          seconds: 50,
          solution: [
            tex`Factorise the numerator: $x^2-16=(x-4)(x+4)$.
The original denominator is zero at $x=4$. For $x\ne4$, cancelling $x-4$ gives $x+4$.`,
            tex`分解分子：$x^2-16=(x-4)(x+4)$。
原分母在 $x=4$ 时为零。仅在 $x\ne4$ 时，约去 $x-4$ 后得到 $x+4$。`,
          ],
          retry: ['Factorise the difference of two squares. Check the denominator before cancelling.',
            '先用平方差公式分解分子。约分前检查原分母何时为零。'],
          optionRetry: [
            [tex`The restriction is correct. Identify which factor is left after cancelling $x-4$.`,
              tex`限制条件正确。约去 $x-4$ 后，还剩哪个因式？`],
            null,
            [tex`$x=-4$ makes the numerator zero. The excluded value makes the original denominator zero.`,
              tex`$x=-4$ 使分子为零。应排除的是使原分母为零的值。`],
            [tex`Cancellation simplifies the formula. Check what happens if $x=4$ is used in the original fraction.`,
              tex`约分简化了式子。把 $x=4$ 代回原分式，检查它是否有定义。`],
          ],
        },
        {
          id: 'ig0580-foundation-2-numerator-after-subtracting-fractions',
          number: 8,
          skill: ['Find the numerator after using a common denominator', '通分后正确计算分子'],
          context: tex`The expression $\dfrac{2}{x-1}-\dfrac{1}{x+2}$ is written with denominator $(x-1)(x+2)$.`,
          prompt: 'What is its numerator in simplest form?',
          answer: {
            type: 'choice',
            options: [tex`$3x+3$`, tex`$x+3$`, '$1$', tex`$x+5$`],
            correct: 3,
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`The first numerator becomes $2(x+2)$ and the second becomes $x-1$.
Subtract to obtain $2(x+2)-(x-1)=2x+4-x+1=x+5$.`,
            tex`通分后，第一个分子为 $2(x+2)$，第二个分子为 $x-1$。
相减得 $2(x+2)-(x-1)=2x+4-x+1=x+5$。`,
          ],
          retry: ['Multiply each numerator by its missing denominator factor. Keep the second numerator in brackets when subtracting.',
            '每个分子都乘上各自缺少的分母因式。相减时把第二个分子写在括号内。'],
          optionRetry: [
            [tex`This is the sum $2(x+2)+(x-1)$. Check the operation between the two fractions.`,
              tex`这是 $2(x+2)+(x-1)$ 的结果。检查原分式之间的运算符号。`],
            [tex`The linear term is correct. Subtracting $x-1$ changes the signs of both terms.`,
              tex`一次项正确。减去 $x-1$ 时，两项都要变号。`],
            ['This subtracts the original numerators directly. Use the numerators after the two fractions have the same denominator.',
              '这里直接相减了原分子。应先通分，再用通分后的分子相减。'],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-2-clear-two-linear-denominators',
          number: 9,
          skill: ['Solve a fractional equation with two linear denominators', '解含两个一次分母的分式方程'],
          prompt: tex`Solve $\dfrac{3}{x-1}=\dfrac{5}{x+3}$.`,
          answer: { type: 'exact', expected: '7' },
          marks: 3,
          seconds: 70,
          solution: [
            tex`The original denominators require $x\ne1$ and $x\ne-3$.
Multiply both sides by $(x-1)(x+3)$ to give $3(x+3)=5(x-1)$.
Then $3x+9=5x-5$, so $2x=14$ and $x=7$. The value is allowed.`,
            tex`由原分母可知 $x\ne1$ 且 $x\ne-3$。
方程两边同乘 $(x-1)(x+3)$，得 $3(x+3)=5(x-1)$。
展开得 $3x+9=5x-5$，所以 $2x=14$，得 $x=7$。此值符合限制条件。`,
          ],
          retry: ['Exclude the zeros of the denominators. Then multiply both sides by the product of the denominators.',
            '先排除使分母为零的值，再用两个分母的乘积乘方程两边。'],
        },
      ],
    },
    {
      id: 'equations-and-formulae',
      title: ['Equations, modelling and rearranging formulae', '列方程与变换公式主项'],
      notePage: 4,
      questions: [
        {
          id: 'ig0580-foundation-2-model-fixed-and-per-entry-cost',
          number: 10,
          skill: ['Form a linear equation from a fixed and variable cost', '根据固定费用和单项费用列一次方程'],
          context: tex`An organiser charges a fixed fee of £7 and £4 for each entry. The total charge for $n$ entries is £31.`,
          prompt: 'Which equation represents the total charge?',
          answer: {
            type: 'choice',
            options: [tex`$7n+4=31$`, tex`$4(n+7)=31$`, tex`$4n+7=31$`, tex`$4n-7=31$`],
            correct: 2,
          },
          marks: 1,
          seconds: 35,
          solution: [
            tex`The cost of the entries is $4n$ pounds. Add the fixed fee once.
Equate the charge to $31$ to get $4n+7=31$.`,
            tex`报名费为 $4n$ 英镑，固定费用只加一次。
总费用为 $31$ 英镑，所以 $4n+7=31$。`,
          ],
          retry: ['Find the charge for the entries, then add the fixed fee once.',
            '先求所有报名项的费用，再加一次固定费用。'],
          optionRetry: [
            [tex`The per-entry fee is £4. Multiply $n$ by that fee.`,
              tex`每个报名项收 £4。应该用这项费用乘 $n$。`],
            [tex`The fixed fee of £7 is a separate addition. Expanding $4(n+7)$ would make it £28.`,
              tex`固定的 £7 要单独相加。展开 $4(n+7)$ 会把这项费用算成 £28。`],
            null,
            ['A fixed charge increases the total. Check the operation used to combine the two charges.',
              '固定收费会增加总费用。检查两部分费用之间的运算符号。'],
          ],
        },
        {
          id: 'ig0580-foundation-2-rearrange-a-product-formula',
          number: 11,
          skill: ['Make a variable inside a bracket the subject', '把括号内的变量变成公式主项'],
          prompt: tex`Make $h$ the subject of $A=k(h+3)$, where $k\ne0$.`,
          answer: {
            type: 'choice',
            options: [tex`$h=\dfrac{A}{k}+3$`, tex`$h=\dfrac{A}{k}-3$`,
              tex`$h=\dfrac{A-3}{k}$`, tex`$h=\dfrac{k}{A}-3$`],
            correct: 1,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Divide by $k$ to obtain $h+3=\dfrac{A}{k}$.
Then subtract $3$ to get $h=\dfrac{A}{k}-3$.`,
            tex`两边同除以 $k$，得 $h+3=\dfrac{A}{k}$。
再两边同减去 $3$，得 $h=\dfrac{A}{k}-3$。`,
          ],
          retry: [tex`Undo the multiplication by $k$ before undoing the addition within the bracket.`,
            tex`先消去括号外乘以 $k$ 的运算，再消去括号内的加法。`],
          optionRetry: [
            [tex`After dividing by $k$, the left side is $h+3$. Find the operation that removes $+3$.`,
              tex`同除以 $k$ 后，左边是 $h+3$。想一想怎样消去 $+3$。`],
            null,
            [tex`The $3$ is inside the bracket multiplied by $k$. Divide the whole equation by $k$ first.`,
              tex`$3$ 位于整体乘以 $k$ 的括号内。先将等式两边同除以 $k$。`],
            [tex`Dividing $A$ by $k$ gives $\dfrac{A}{k}$. Check the order of the numerator and denominator.`,
              tex`用 $A$ 除以 $k$ 得 $\dfrac{A}{k}$。检查分子和分母的顺序。`],
          ],
        },
        {
          id: 'ig0580-foundation-2-rearrange-a-rational-formula',
          number: 12,
          skill: ['Collect the repeated subject before isolating it', '先合并含目标变量的项，再变换公式主项'],
          context: tex`The variables satisfy $x=\dfrac{3t+5}{t-2}$, with $t\ne2$ and $x\ne3$.`,
          prompt: tex`Make $t$ the subject. Enter the expression for $t$ in terms of $x$.`,
          answer: { type: 'expression', expected: '(2x+5)/(x-3)' },
          marks: 3,
          seconds: 75,
          solution: [
            tex`Multiply by $t-2$ to obtain $xt-2x=3t+5$.
Put the terms containing $t$ together and factorise: $(x-3)t=2x+5$.
Since $x\ne3$, divide to obtain $t=\dfrac{2x+5}{x-3}$.`,
            tex`两边同乘 $t-2$，得 $xt-2x=3t+5$。
将含 $t$ 的项移到同一边，提取公因式，得 $(x-3)t=2x+5$。
因为 $x\ne3$，所以两边同除以 $x-3$，得 $t=\dfrac{2x+5}{x-3}$。`,
          ],
          retry: [tex`Clear the denominator, expand the bracket and collect every term containing $t$ on one side.`,
            tex`先去分母并展开括号，再把所有含 $t$ 的项移到同一边。`],
        },
      ],
    },
    {
      id: 'linear-inequalities',
      title: ['Linear inequalities and number-line endpoints', '一次不等式与数轴端点'],
      notePage: 6,
      questions: [
        {
          id: 'ig0580-foundation-2-interpret-open-and-closed-endpoints',
          number: 13,
          skill: ['Interpret an open endpoint and a closed endpoint', '判断空心端点和实心端点是否取到'],
          context: tex`A number line shows an open circle at $-3$ and a filled circle at $2$. Only the segment between them is marked.`,
          prompt: tex`Which inequality describes the marked values of $x$?`,
          answer: {
            type: 'choice',
            options: [tex`$-3\le x\le 2$`, tex`$-3\le x<2$`, tex`$-3<x<2$`, tex`$-3<x\le2$`],
            correct: 3,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The open circle excludes $-3$, so $x>-3$. The filled circle includes $2$, so $x\le2$.
Combining both conditions gives $-3<x\le2$.`,
            tex`空心圆不包含 $-3$，所以 $x>-3$。实心圆包含 $2$，所以 $x\le2$。
合起来是 $-3<x\le2$。`,
          ],
          retry: ['Read each endpoint separately before writing the range.',
            '先分别判断两个端点是否取到，再写出范围。'],
          optionRetry: [
            [tex`The right endpoint is included. Check whether the open circle includes $-3$.`,
              tex`右端点应取到。检查空心圆是否包含 $-3$。`],
            [tex`The signs reverse both endpoint decisions. The left circle is open and the right circle is filled.`,
              tex`这个选项把两个端点的取舍都写反了。左端是空心圆，右端是实心圆。`],
            [tex`The open left endpoint is excluded. A filled circle has a different meaning at $2$.`,
              tex`空心的左端点不取。$2$ 处的实心圆表示另一种情形。`],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-2-reverse-a-linear-inequality',
          number: 14,
          skill: ['Reverse the inequality when dividing by a negative', '除以负数时改变不等号方向'],
          prompt: tex`Solve $11-4x\ge23$.`,
          answer: {
            type: 'choice',
            options: [tex`$x\le-3$`, tex`$x\ge-3$`, tex`$x\le3$`, tex`$x<-3$`],
            correct: 0,
          },
          solutionFigure: {
            type: 'coordinate-grid',
            xBounds: [-6, 2],
            yBounds: [-2, 6],
            points: [{ x: -3, y: 3, label: 'A' }],
            segments: [[[-6, 6], [2, -2]], [[-6, 3], [2, 3]]],
            guides: [[[-3, 3], [-3, 0]]],
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`Find the boundary first: $11-4x=23$ gives $x=-3$.
Subtract $11$ and divide by $4$ to compare $-x$ with $3$. On the sketch, $y=-x$ is above $y=3$ to the left of $A$.
The original inequality allows equality at $A$, so the solution is $x\le-3$. Algebraically, dividing $-4x\ge12$ by $-4$ reverses the inequality.`,
            tex`先求分界点：由 $11-4x=23$ 得 $x=-3$。
两边同减 $11$ 再同除以 $4$，比较 $-x$ 和 $3$。图中 $y=-x$ 在交点 $A$ 左侧高于 $y=3$。
原式允许在 $A$ 处取等号，故解集为 $x\le-3$。按代数方法，两边同除以 $-4$ 时，$-4x\ge12$ 的不等号反向。`,
          ],
          retry: [tex`Isolate $-4x$. Before dividing, check the sign of the divisor and whether the original inequality allows equality.`,
            tex`先把 $-4x$ 单独放在一边。相除前检查除数的符号，并看原不等式是否允许取等号。`],
          optionRetry: [
            null,
            ['The cutoff is correct. Dividing by a negative reverses the direction of comparison.',
              '分界点正确。两边同除以负数时，不等号要反向。'],
            [tex`The direction is correct. Calculate $12\div(-4)$ to check the boundary.`,
              tex`不等号方向正确。计算 $12\div(-4)$ 来核对分界点。`],
            [tex`Check $x=-3$ in the original inequality. The left side equals $23$, and the given condition allows equality.`,
              tex`把 $x=-3$ 代回原式，左边等于 $23$，原不等式允许取等号。`],
          ],
        },
        {
          id: 'ig0580-foundation-2-solve-double-inequality',
          number: 15,
          skill: ['Keep both endpoint conditions when solving a double inequality', '解双重不等式时保留两个端点条件'],
          prompt: tex`Solve $-7<2-3x\le8$.`,
          answer: { type: 'intervals', expected: [{ min: -2, max: 3, includeMin: true, includeMax: false }] },
          solutionFigure: {
            type: 'coordinate-grid',
            xBounds: [-4, 4],
            yBounds: [-4, 4],
            points: [{ x: -2, y: 2, label: 'A' }, { x: 3, y: -3, label: 'B' }],
            segments: [[[-4, 4], [4, -4]], [[-4, 2], [4, 2]]],
            guides: [[[-4, -3], [4, -3]], [[-2, 2], [-2, 0]], [[3, -3], [3, 0]]],
          },
          marks: 3,
          seconds: 65,
          solution: [
            tex`Solve the boundary equations: $2-3x=-7$ gives $x=3$, and $2-3x=8$ gives $x=-2$.
Subtract $2$ and divide by $3$ throughout to get $-3<-x\le2$. On the sketch, the line $y=-x$ lies between the two levels for $x$ between $-2$ and $3$.
Include $x=-2$ at $A$, where the original expression equals $8$. Exclude $x=3$ at $B$, where it equals $-7$. The solution is $-2\le x<3$.`,
            tex`先解分界方程：$2-3x=-7$ 得 $x=3$，$2-3x=8$ 得 $x=-2$。
三部分同减 $2$ 再同除以 $3$，得 $-3<-x\le2$。如图，$x$ 位于 $-2$ 与 $3$ 之间时，直线 $y=-x$ 在两条水平线之间。
当 $x=-2$ 时原式等于 $8$，故取交点 $A$。当 $x=3$ 时原式等于 $-7$，故不取交点 $B$。所以 $-2\le x<3$。`,
          ],
          retry: ['Solve the equality at each boundary. Try a value between the boundaries, then decide which endpoint is included.',
            '先用相等求两个分界点。取一个位于两者之间的值检查，再判断哪个端点可以取到。'],
        },
      ],
    },
    {
      id: 'factorisation-strategies',
      title: ['Factorisation and completing the square', '因式分解和配方'],
      notePage: 1,
      questions: [
        {
          id: 'ig0580-foundation-2-factorise-cubic-fully',
          number: 16,
          skill: ['Factorise a cubic fully', '完全分解三次式'],
          prompt: 'Which is the fully factorised form of $2x^3-18x$?',
          answer: { type: 'choice', correct: 3, options: ['$2x(x^2-9)$', '$2x(x-9)(x+9)$', '$x(x-3)(x+3)$', '$2x(x-3)(x+3)$'] },
          marks: 1, seconds: 45,
          solution: [
            '$2x^3-18x=2x(x^2-9)=2x(x-3)(x+3)$.',
            '$2x^3-18x=2x(x^2-9)=2x(x-3)(x+3)$。',
          ],
          retry: ['Extract the common factor first.', '先提取公因式。'],
          optionRetry: [
            ['The remaining bracket is a difference of two squares.', '括号内还可用平方差分解。'],
            ['Use the square root of 9.', '平方差分解时要用 9 的平方根。'],
            ['Check the coefficient of the cubic term.', '核对三次项系数。'],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-2-factorise-by-grouping',
          number: 17,
          skill: ['Recognise a common bracket', '提取公因式括号'],
          prompt: 'Which is the fully factorised form of $ax+ay+4x+4y$?',
          answer: { type: 'choice', correct: 1, options: ['$a(x+y)+4(x+y)$', '$(a+4)(x+y)$', '$(a+4)(x+4y)$', '$(a+8)(x+y)$'] },
          marks: 1, seconds: 45,
          solution: [
            '$ax+ay+4x+4y=a(x+y)+4(x+y)=(a+4)(x+y)$.',
            '$ax+ay+4x+4y=a(x+y)+4(x+y)=(a+4)(x+y)$。',
          ],
          retry: ['Group terms to obtain the same bracket twice.', '分组使两组出现相同的括号。'],
          optionRetry: [
            ['The repeated bracket can still be taken out.', '还有共同的括号可以提出。'],
            null,
            ['Expand to check the coefficient of ay.', '展开检查 ay 的系数。'],
            ['Only one 4 is extracted from the second group.', '第二组只提出一个 4。'],
          ],
        },
        {
          id: 'ig0580-foundation-2-complete-square-solve',
          number: 18,
          skill: ['Solve from a completed square', '由配方形式解二次方程'],
          prompt: 'Solve $(x+4)^2=7$. Give both roots exactly.',
          answer: {"type":"set","expected":["-4+sqrt(7)","-4-sqrt(7)"]},
          marks: 2, seconds: 80,
          solution: [
            tex`$x+4=\pm\sqrt7$, so $x=-4\pm\sqrt7$.`,
            tex`$x+4=\pm\sqrt7$，所以 $x=-4\pm\sqrt7$。`,
          ],
          retry: ['Take both square roots, then isolate x.', '先保留平方根的正负两支，再移项。'],
        },
      ],
    },
    {
      id: 'algebraic-indices',
      title: ['Algebraic indices', '代数指数'],
      notePage: 1,
      questions: [
        {
          id: 'ig0580-foundation-2-use-fractional-algebraic-index',
          number: 19,
          skill: ['Interpret a fractional index', '解释分数指数'],
          prompt: tex`For $x>0$, which is equivalent to $x^{\frac34}$?`,
          answer: { type: 'choice', correct: 1, options: [tex`$\sqrt[3]{x^4}$`, tex`$\sqrt[4]{x^3}$`, tex`$\dfrac{3x}{4}$`, tex`$\dfrac{1}{\sqrt[4]{x^3}}$`] },
          marks: 1, seconds: 45,
          solution: [
            tex`$x^{\frac34}=(\sqrt[4]{x})^3=\sqrt[4]{x^3}$.`,
            tex`$x^{\frac34}=(\sqrt[4]{x})^3=\sqrt[4]{x^3}$。`,
          ],
          retry: ['The denominator gives the order of the root.', '指数的分母给出开方次数。'],
          optionRetry: [
            ['The 4 tells you which root to take.', '4 表示开四次方根。'],
            null,
            ['A fractional exponent specifies a root and a power.', '分数指数表示开方和乘方。'],
            ['Use a reciprocal for a negative exponent.', '指数为负时才取倒数。'],
          ],
        },
        {
          id: 'ig0580-foundation-2-divide-powers-with-same-base',
          number: 20,
          skill: ['Use a signed exponent', '处理同底幂相除的负指数'],
          prompt: tex`Simplify $\dfrac{x^6}{x^9}$ for $x\ne0$.`,
          answer: { type: 'choice', correct: 0, options: [tex`$\dfrac1{x^3}$`, '$x^3$', '$x^{15}$', tex`$\dfrac1{x^{15}}$`] },
          marks: 1, seconds: 45,
          solution: [
            tex`$\dfrac{x^6}{x^9}=x^{6-9}=x^{-3}=\dfrac1{x^3}$.`,
            tex`$\dfrac{x^6}{x^9}=x^{6-9}=x^{-3}=\dfrac1{x^3}$。`,
          ],
          retry: ['Subtract the denominator exponent from the numerator exponent.', '分子指数减去分母指数。'],
          optionRetry: [
            null,
            ['The numerator exponent is smaller.', '分子的指数较小。'],
            ['Adding exponents applies to multiplication.', '同底幂相乘才相加指数。'],
            ['The exponent is found from a difference.', '新指数由两个指数相减得到。'],
          ],
        },
        {
          id: 'ig0580-foundation-2-solve-equation-with-common-base',
          number: 21,
          skill: ['Solve by matching bases', '统一底数后解指数方程'],
          prompt: 'Solve $8^{x-1}=4^{x+2}$.',
          answer: {"type":"exact","expected":"7"},
          marks: 2, seconds: 80,
          solution: [
            tex`$8^{x-1}=2^{3(x-1)}$ and $4^{x+2}=2^{2(x+2)}$.
$3(x-1)=2(x+2)\implies3x-3=2x+4\implies x=7$.`,
            tex`$8^{x-1}=2^{3(x-1)}$，$4^{x+2}=2^{2(x+2)}$。
$3(x-1)=2(x+2)\implies3x-3=2x+4\implies x=7$。`,
          ],
          retry: ['Write both bases as powers of 2.', '把两个底数都化为 2 的幂。'],
        },
      ],
    },
    {
      id: 'simultaneous-equations',
      title: ['Simultaneous equations', '联立方程'],
      notePage: 5,
      questions: [
        {
          id: 'ig0580-foundation-2-choose-elimination-step',
          number: 22,
          skill: ['Choose an elimination step', '选择消元步骤'],
          prompt: 'The equations are $2x+3y=12$ and $5x-3y=9$. Which equation follows by adding them?',
          answer: { type: 'choice', correct: 2, options: ['$7x=3$', '$3x=21$', '$7x=21$', '$7x+6y=21$'] },
          marks: 1, seconds: 45,
          solution: [
            tex`$(2x+5x)+(3y-3y)=12+9\implies7x=21$.`,
            tex`$(2x+5x)+(3y-3y)=12+9\implies7x=21$。`,
          ],
          retry: ['Add the two equations on both sides.', '等号左右两侧分别相加。'],
          optionRetry: [
            ['Add the right-hand sides.', '右侧要相加。'],
            ['Add the two coefficients of x.', '把 x 的两个系数相加。'],
            null,
            ['The two y-terms have opposite signs.', '两个 y 项的符号相反。'],
          ],
        },
        {
          id: 'ig0580-foundation-2-pair-nonlinear-simultaneous-solutions',
          number: 23,
          skill: ['Pair solutions after substitution', '代入后配对方程的解'],
          prompt: 'The equations $y=x+2$ and $x^2+y=14$ give $x=-4$ or $x=3$. Which list gives both solution pairs $(x,y)$?',
          answer: { type: 'choice', correct: 3, options: ['$(3,-2)$ and $(-4,5)$', '$(-4,6)$ and $(3,-1)$', '$(-4,0)$ and $(3,0)$', '$(-4,-2)$ and $(3,5)$'] },
          marks: 1, seconds: 45,
          solution: [
            '$y=x+2$ gives $-4+2=-2$ and $3+2=5$. The pairs are $(-4,-2)$ and $(3,5)$.',
            '由 $y=x+2$ 得 $-4+2=-2$ 和 $3+2=5$。所以解为 $(-4,-2)$ 和 $(3,5)$。',
          ],
          retry: ['Substitute each x-value into the linear equation.', '将两个 x 值分别代回一次方程。'],
          optionRetry: [
            ['Keep each y-value with its corresponding x-value.', '保留每个 y 与对应 x 的配对。'],
            ['Use x plus 2 to calculate y.', '用 x 加 2 得到 y。'],
            ['A y-value is needed for each root.', '每个根还需算出对应的 y。'],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-2-solve-two-linear-equations',
          number: 24,
          skill: ['Solve a pair of linear equations', '求一对二元一次方程的解'],
          prompt: 'Solve $3x+2y=11$ and $2x-y=5$ simultaneously. Enter $(x,y)$.',
          answer: {"type":"point","expected":[3,1]},
          marks: 3, seconds: 115,
          solution: [
            tex`Double the second equation: $4x-2y=10$.
Add the first: $7x=21$, so $x=3$.
$2(3)-y=5\implies y=1$. The solution is $(3,1)$.`,
            '第二式乘 $2$，得 $4x-2y=10$。\n与第一式相加得 $7x=21$，所以 $x=3$。\n由 $2(3)-y=5$ 得 $y=1$，解为 $(3,1)$。',
          ],
          retry: ['Double the second equation to cancel the y-terms when adding.', '第二式乘 2，使相加时 y 项相消。'],
        },
      ],
    },
    {
      id: 'quadratic-formula-and-modelling',
      title: ['Quadratic formula and modelling', '求根公式与建模'],
      notePage: 2,
      questions: [
        {
          id: 'ig0580-foundation-2-quadratic-formula-signs',
          number: 25,
          skill: ['Use the signed coefficients in the quadratic formula', '把带符号系数代入求根公式'],
          prompt: 'Which expression gives both roots of $3x^2+2x-2=0$?',
          answer: { type: 'choice', correct: 2, options: [tex`$\dfrac{2\pm\sqrt{28}}6$`, tex`$-2\pm\dfrac{\sqrt{28}}6$`, tex`$\dfrac{-2\pm\sqrt{28}}6$`, tex`$\dfrac{-2\pm\sqrt{20}}6$`] },
          marks: 1, seconds: 45,
          solution: [
            tex`$b^2-4ac=2^2-4(3)(-2)=28$. Hence $x=\dfrac{-2\pm\sqrt{28}}6$.`,
            tex`$b^2-4ac=2^2-4(3)(-2)=28$，所以 $x=\dfrac{-2\pm\sqrt{28}}6$。`,
          ],
          retry: ['Substitute a, b and c with their signs.', '代入 a、b、c 时保留符号。'],
          optionRetry: [
            ['The first numerator term is the negative of b.', '分子的第一项是 b 的相反数。'],
            ['The denominator divides both terms of the numerator.', '分母要除整个分子。'],
            null,
            ['The discriminant adds 24 because c is negative.', 'c 为负数，算判别式时要加上 24。'],
          ],
        },
        {
          id: 'ig0580-foundation-2-reject-negative-width',
          number: 26,
          skill: ['Choose the physically valid root', '根据长度条件舍根'],
          prompt: 'A rectangle has width $x$ cm and length $(x+5)$ cm. Its area is $36$ square centimetres. Which value of $x$ describes the rectangle?',
          answer: { type: 'choice', correct: 3, options: ['$-9$', '$9$', '$-4$', '$4$'] },
          marks: 1, seconds: 45,
          solution: [
            tex`$x(x+5)=36\implies(x+9)(x-4)=0$. The roots are $-9$ and $4$. A width is positive, so $x=4$.`,
            tex`$x(x+5)=36\implies(x+9)(x-4)=0$，得 $-9$ 和 $4$。宽必须为正，所以 $x=4$。`,
          ],
          retry: ['Solve the equation and check which root is a positive width.', '解方程，再检查哪个根满足宽为正。'],
          optionRetry: [
            ['A negative root cannot be the width.', '宽不能为负。'],
            ['9 cm is the length when the width is 4 cm.', '宽为 4 cm 时，9 cm 是长。'],
            ['Check the sign of the root from the factor x − 4.', '检查由因式 x − 4 得到的根的符号。'],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-2-find-both-roots-with-formula',
          number: 27,
          skill: ['Calculate two quadratic roots', '用求根公式计算两个根'],
          prompt: 'Use the quadratic formula to solve $2x^2+x-3=0$. Enter both roots exactly.',
          answer: {"type":"set","expected":["-3/2","1"]},
          marks: 3, seconds: 115,
          solution: [
            tex`$b^2-4ac=1^2-4(2)(-3)=25$.
$x=\dfrac{-1\pm5}{4}$, so $x=-\dfrac32$ or $x=1$.`,
            tex`$b^2-4ac=1^2-4(2)(-3)=25$。
$x=\dfrac{-1\pm5}{4}$，所以 $x=-\dfrac32$ 或 $x=1$。`,
          ],
          retry: ['Evaluate the plus and minus cases separately.', '分别计算加号和减号两种情况。'],
        },
      ],
    },
    {
      id: 'inequality-regions',
      title: ['Inequalities in two variables', '二元不等式与区域'],
      notePage: 6,
      questions: [
        {
          id: 'ig0580-foundation-2-identify-dashed-boundary',
          number: 28,
          skill: ['Read a strict boundary from a graph', '读出图中的严格不等式'],
          prompt: 'The graph shows a shaded region. Which inequality is represented by the dashed diagonal boundary and its shaded side?',
          answer: { type: 'choice', correct: 1, options: [tex`$x+y\le5$`, '$x+y<5$', '$x+y>5$', '$y-x<5$'] },
          figure: {"type":"coordinate-grid","xBounds":[-1,6],"yBounds":[-1,7],"segments":[[[1,0],[5,0]],[[1,0],[1,4]]],"guides":[[[1,4],[5,0]]],"regions":[[[1,0],[5,0],[1,4]]]},
          marks: 1, seconds: 45,
          solution: [
            'The diagonal joins $(1,4)$ and $(5,0)$, so its equation is $x+y=5$.\nThe point $(2,1)$ is inside and $2+1<5$. The dashed line is excluded, so $x+y<5$.',
            '虚线经过 $(1,4)$ 和 $(5,0)$，所以边界为 $x+y=5$。\n内部的 $(2,1)$ 满足 $2+1<5$。虚线不取，所以 $x+y<5$。',
          ],
          retry: ['Find the line equation first, then test an interior point.', '先求边界直线，再代入一个内部点。'],
          optionRetry: [
            ['A dashed boundary excludes equality.', '虚线表示不取等号。'],
            null,
            ['Choose a point inside the shaded triangle and substitute.', '选阴影三角形中的点代入。'],
            ['As x increases along the diagonal, y decreases.', '沿斜边向右移动时，纵坐标减小。'],
          ],
        },
        {
          id: 'ig0580-foundation-2-recognise-included-region-point',
          number: 29,
          skill: ['Test a boundary or interior point', '判断边界点或内部点是否属于区域'],
          prompt: tex`Which point satisfies $x\ge 1$, $y\ge 0$ and $x+y<5$?`,
          answer: { type: 'choice', correct: 2, options: ['$(1,4)$', '$(0,2)$', '$(2,0)$', '$(2,-1)$'] },
          solutionFigure: {"type":"coordinate-grid","xBounds":[-1,6],"yBounds":[-1,7],"segments":[[[1,0],[5,0]],[[1,0],[1,4]]],"guides":[[[1,4],[5,0]]],"regions":[[[1,0],[5,0],[1,4]]]},
          marks: 1, seconds: 45,
          solution: [
            tex`The equalities give the boundary lines $x=1$, $y=0$ and $x+y=5$. The shaded region includes the horizontal boundary on the side where $x+y<5$.
$(2,0)$ gives $2\ge1$, $0\ge0$ and $2<5$.`,
            tex`令不等式取等号，得三条边界 $x=1$、$y=0$、$x+y=5$。阴影包含 $x+y<5$ 一侧的水平边界。
$(2,0)$ 满足 $2\ge1$、$0\ge0$ 且 $2<5$。`,
          ],
          retry: ['A point must satisfy all three conditions at once.', '同一个点必须同时满足三个条件。'],
          optionRetry: [
            ['This point is on the excluded diagonal.', '这个点在不取的斜边上。'],
            ['Its x-coordinate lies left of the vertical boundary.', '横坐标在竖直边界左侧。'],
            null,
            ['Its y-coordinate is below the horizontal boundary.', '纵坐标在水平边界下方。'],
          ],
        },
        {
          id: 'ig0580-foundation-2-find-boundary-intersection',
          number: 30,
          skill: ['Find an intersection of boundaries', '求区域边界的交点'],
          prompt: 'A region has boundaries $x=2$, $y=1$ and $2x+y=11$. Find the point where the vertical boundary meets the sloping boundary.',
          answer: {"type":"point","expected":[2,7]},
          solutionFigure: {"type":"coordinate-grid","xBounds":[-1,7],"yBounds":[-1,10],"segments":[[[2,-1],[2,9]],[[1,9],[6,-1]],[[0,1],[6,1]]],"points":[{"x":2,"y":7,"label":"P"}]},
          marks: 2, seconds: 80,
          solution: [
            'The vertical boundary is $x=2$. Substitute into the sloping boundary: $2(2)+y=11$, so $y=7$.\nThe intersection is $(2,7)$.',
            '将竖直边界 $x=2$ 代入斜边方程，得 $2(2)+y=11$，所以 $y=7$。\n交点为 $(2,7)$。',
          ],
          retry: ['Use the equality for each of the two named boundaries.', '只联立题目指定的两条边界等式。'],
        },
      ],
    },
    {
      id: 'sequence-patterns',
      title: ['Linear and nonlinear sequences', '一次与非一次数列'],
      notePage: 7,
      questions: [
        {
          id: 'ig0580-foundation-2-choose-linear-nth-term',
          number: 31,
          skill: ['Find a linear nth-term rule', '找出等差数列的通项'],
          prompt: 'An arithmetic sequence begins $11, 7, 3, -1$. Which formula gives the nth term?',
          answer: { type: 'choice', correct: 1, options: ['$11-4n$', '$15-4n$', '$7+4n$', '$15-4(n-1)$'] },
          marks: 1, seconds: 45,
          solution: [
            'The common difference is $-4$. $T_n=11-4(n-1)=15-4n$.',
            '公差为 $-4$。$T_n=11-4(n-1)=15-4n$。',
          ],
          retry: ['Check the formula at n = 1 and n = 2.', '把 n = 1 和 n = 2 代入通项检查。'],
          optionRetry: [
            ['This uses four less than the given first term.', '这个式子的第一项比题目给的小 4。'],
            null,
            ['The terms decrease.', '这个数列递减。'],
            ['The first term should be 11.', '第一项应为 11。'],
          ],
        },
        {
          id: 'ig0580-foundation-2-second-difference-leading-coefficient',
          number: 32,
          skill: ['Read a quadratic leading coefficient from differences', '由二阶差分求二次项系数'],
          prompt: 'A quadratic sequence begins $1, 9, 21, 37, 57$. What is the coefficient of $n^2$ in its nth-term rule?',
          answer: { type: 'choice', correct: 3, options: ['$4$', '$8$', '$1$', '$2$'] },
          marks: 1, seconds: 45,
          solution: [
            'First differences: $8,12,16,20$. Second difference: $4$.\nFor $an^2+bn+c$, the second difference is $2a$, so $a=2$.',
            '一阶差分为 $8,12,16,20$，二阶差分为 $4$。\n对 $an^2+bn+c$，二阶差分是 $2a$，所以 $a=2$。',
          ],
          retry: ['The second difference is twice the quadratic coefficient.', '二阶差分是二次项系数的两倍。'],
          optionRetry: [
            ['Divide the second difference by two.', '还要将二阶差分除以二。'],
            ['8 is the first difference between the first two terms.', '8 是前两项之差。'],
            ['The starting value does not determine the quadratic coefficient.', '首项不决定二次项系数。'],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-2-find-next-cubic-sequence-term',
          number: 33,
          skill: ['Extend a cubic sequence', '续写三次数列'],
          prompt: 'A cubic sequence starts $4, 13, 34, 73, 136$. Find the next term.',
          answer: {"type":"exact","expected":"229"},
          marks: 3, seconds: 115,
          solution: [
            'First differences: $9,21,39,63$. Second differences: $12,18,24$. The third difference is $6$.\nThe next second difference is $30$, so the next first difference is $63+30=93$.\nThe next term is $136+93=229$.',
            '一阶差分为 $9,21,39,63$；二阶差分为 $12,18,24$；三阶差分恒为 $6$。\n下一个二阶差分是 $30$，所以下一个一阶差分是 $63+30=93$。\n所以下一项是 $136+93=229$。',
          ],
          retry: ['Extend the constant third difference, then work back through the differences.', '先延续恒定的三阶差分，再逐层求回原数列。'],
        },
      ],
    },
    {
      id: 'algebraic-proportion',
      title: ['Direct and inverse proportion', '正比例与反比例'],
      notePage: 7,
      questions: [
        {
          id: 'ig0580-foundation-2-choose-inverse-cube-model',
          number: 34,
          skill: ['Write an inverse cube model', '写出与立方成反比的模型'],
          prompt: '$q$ is inversely proportional to $r^3$. Which equation gives the relationship for a constant $k$?',
          answer: { type: 'choice', correct: 1, options: ['$q=kr^3$', tex`$q=\dfrac{k}{r^3}$`, tex`$q=\dfrac{r^3}{k}$`, tex`$q=\dfrac{k}{3r}$`] },
          marks: 1, seconds: 45,
          solution: [
            tex`$qr^3=k$, so $q=\dfrac{k}{r^3}$.`,
            tex`$qr^3=k$，所以 $q=\dfrac{k}{r^3}$。`,
          ],
          retry: ['The product of q and the quantity it is inversely proportional to is constant.', 'q 与所对应的反比例量相乘后为常数。'],
          optionRetry: [
            ['This grows as r cubed grows.', '这个式子随 r 的立方增大而增大。'],
            null,
            ['The cube must be in the denominator for inverse proportion.', '成反比时，立方量应在分母。'],
            ['Cubing differs from multiplying by three.', '立方表示三次方。'],
          ],
        },
        {
          id: 'ig0580-foundation-2-direct-square-scale',
          number: 35,
          skill: ['Use a scale change in direct square proportion', '用倍率判断平方正比例'],
          prompt: '$y$ is directly proportional to $x^2$. When $x$ is tripled, by what factor is $y$ multiplied?',
          answer: { type: 'choice', correct: 2, options: ['3', '6', '9', tex`$\dfrac19$`] },
          marks: 1, seconds: 45,
          solution: [
            'If $y=kx^2$, then $k(3x)^2=9kx^2$. The factor is $9$.',
            '由 $y=kx^2$，得 $k(3x)^2=9kx^2$。倍率是 $9$。',
          ],
          retry: ['Square the multiplier for x.', '把 x 的倍率平方。'],
          optionRetry: [
            ['Three is the multiplier for x.', '3 是 x 的倍率。'],
            ['Squaring the multiplier gives 3 times 3.', '倍率平方是 3 乘 3。'],
            null,
            ['Direct square proportion grows when positive x is scaled up.', '正数 x 放大时，平方正比例量增大。'],
          ],
        },
        {
          id: 'ig0580-foundation-2-use-inverse-square-root-model',
          number: 36,
          skill: ['Use inverse square-root proportion', '反平方根比例求值'],
          prompt: tex`$y$ is inversely proportional to $\sqrt{x}$. When $x=9$, $y=14$. Find $y$ when $x=36$.`,
          answer: {"type":"exact","expected":"7"},
          marks: 3, seconds: 115,
          solution: [
            tex`$y=\dfrac{k}{\sqrt{x}}$. With $x=9$, $14=\dfrac{k}{3}$, so $k=42$.
For $x=36$, $y=\dfrac{42}{6}=7$.`,
            tex`$y=\dfrac{k}{\sqrt{x}}$。代入 $x=9$ 得 $14=\dfrac{k}{3}$，所以 $k=42$。
当 $x=36$ 时，$y=\dfrac{42}{6}=7$。`,
          ],
          retry: ['Find the constant using the first pair of values.', '先用第一组数值确定比例常数。'],
        },
      ],
    },
    {
      id: 'functions-inverses-and-composition',
      title: ['Functions, inverses and composition', '函数、反函数与复合函数'],
      notePage: 9,
      questions: [
        {
          id: 'ig0580-foundation-2-find-square-range-on-restricted-domain',
          number: 37,
          skill: ['Find the range over a restricted domain', '根据受限定义域求值域'],
          prompt: tex`$f(x)=x^2+2$, with $-3\le x\le2$. What is its range?`,
          answer: { type: 'choice', correct: 1, options: [tex`$6\le f(x)\le11$`, tex`$2\le f(x)\le11$`, tex`$2\le f(x)\le6$`, tex`$-3\le f(x)\le2$`] },
          marks: 1, seconds: 45,
          solution: [
            tex`The minimum is at $x=0$, giving $f(0)=2$. The endpoint values are $f(-3)=11$ and $f(2)=6$.
The range is $2\le f(x)\le11$.`,
            tex`最小值出现在 $x=0$，即 $f(0)=2$。两端点处 $f(-3)=11$、$f(2)=6$。
值域为 $2\le f(x)\le11$。`,
          ],
          retry: ['Check the turning point and both endpoints.', '检查顶点和两个端点。'],
          optionRetry: [
            ['The vertex lies inside the domain.', '顶点在定义域内。'],
            null,
            ['Compare both endpoint values before choosing the maximum.', '比较两个端点的函数值，再确定最大值。'],
            ['These bounds specify inputs. The range describes outputs.', '这两个端点限制自变量，值域限制函数值。'],
          ],
        },
        {
          id: 'ig0580-foundation-2-follow-function-composition-order',
          number: 38,
          skill: ['Apply the inner function first', '先应用内层函数'],
          prompt: '$f(x)=2x-1$ and $g(x)=x^2+3$. Find $fg(2)$.',
          answer: { type: 'choice', correct: 1, options: ['12', '13', '7', '17'] },
          marks: 1, seconds: 45,
          solution: [
            '$g(2)=2^2+3=7$, then $f(g(2))=f(7)=2(7)-1=13$.',
            '$g(2)=2^2+3=7$，再算 $f(g(2))=f(7)=2(7)-1=13$。',
          ],
          retry: ['In $fg(2)$, apply g to 2 first.', '计算 $fg(2)$ 时，先把 2 代入 g。'],
          optionRetry: [
            ['This is the result of applying f before g.', '这个结果来自先算 f 再算 g。'],
            null,
            ['Now apply f to the output of g.', '还需把 g 的输出代入 f。'],
            ['Apply the output 7 to the entire rule 2x − 1.', '将 7 代入完整的规则 2x − 1。'],
          ],
        },
        {
          id: 'ig0580-foundation-2-invert-an-affine-function',
          number: 39,
          skill: ['Find the inverse of a linear function', '求一次函数的反函数'],
          prompt: '$f(x)=5-3x$. Find $f^{-1}(x)$. Enter the expression in $x$.',
          answer: {"type":"expression","expected":"(5-x)/3"},
          marks: 2, seconds: 80,
          solution: [
            tex`$y=5-3x\implies 3x=5-y\implies x=\dfrac{5-y}{3}$.
Write the inverse with input $x$: $f^{-1}(x)=\dfrac{5-x}{3}$.`,
            tex`$y=5-3x\implies 3x=5-y\implies x=\dfrac{5-y}{3}$。
用 $x$ 作反函数的自变量，得 $f^{-1}(x)=\dfrac{5-x}{3}$。`,
          ],
          retry: ['Set y equal to the original rule, then make x the subject.', '先设 y 等于原函数式，再把 x 表示出来。'],
        },
      ],
    },
    ...ig0580Chapter2GraphSections,
  ],
}
