import type { P1LearningGroup } from './p1-learning-types.ts'
import type { QuestionTranslation } from './types.ts'

const tex = String.raw

export const groups: readonly P1LearningGroup[] = [
  {
    title: ['6.1–6.2 · Binomial expansion', '6.1–6.2 · 二项式展开'],
    lessons: [
      {
        id: 'series-binomial-terms',
        title: ['Build the first three terms', '写出二项展开式的前三项'],
        objective: ['Use the general term to expand up to the term in $x^2$.', '利用通项将二项式展开到二次项。'],
        rule: [tex`For $(a+b)^n$, $T_{r+1}=\binom nr a^{n-r}b^r$ with $r=0,1,\ldots,n$. The number of ways to choose $b$ is $\binom nr=\dfrac{n!}{r!(n-r)!}$.`,
          tex`在 $(a+b)^n$ 中，$T_{r+1}=\binom nr a^{n-r}b^r$，其中 $r=0,1,\ldots,n$。选取 $r$ 个 $b$ 的方法数为 $\binom nr=\dfrac{n!}{r!(n-r)!}$。`],
        notePage: 17,
        example: {
          prompt: ['Expand $(1-3x)^4$ up to and including the term in $x^2$.', '将 $(1-3x)^4$ 展开到含 $x^2$ 的项。'],
          steps: [
            { math: tex`T_1=\binom40 1^4=1`, reason: ['The first term uses $r=0$. All four factors contribute $1$.', '第一项对应 $r=0$，四个因式都取 $1$。'] },
            { math: tex`T_2=\binom41 1^3(-3x)=-12x`, reason: ['Choose the term $-3x$ once. There are four choices.', '取一次 $-3x$，共有四种选法。'] },
            { math: tex`T_3=\binom42 1^2(-3x)^2=6(9x^2)`, reason: [tex`Choose two of the four factors in $\dfrac{4\times3}{2\times1}=6$ ways. Square the entire signed term.`,
              tex`从四个因式中选两个，有 $\dfrac{4\times3}{2\times1}=6$ 种选法。将带负号的整项平方。`] },
            { math: tex`1-12x+54x^2`, reason: ['Write the three requested terms in ascending powers of $x$.', '按 $x$ 的升幂写出要求的三项。'] },
          ],
        },
        practice: ['p1-foundation-6-binomial-coefficient', 'p1-foundation-6-binomial-signed-coefficient',
          'p1-foundation-6-binomial-first-three-terms'],
      },
      {
        id: 'series-constant-term',
        title: ['Find the constant term', '求二项展开式的常数项'],
        objective: ['Identify which index makes the power of $x$ zero.', '找出使 $x$ 的指数为零的选取次数。'],
        rule: ['Combine the powers of $x$ in the general term. Set the total exponent to zero and check that $r$ is an integer from $0$ to $n$.',
          '合并通项中 $x$ 的幂次。令总指数为零，再检查 $r$ 是否为从 $0$ 到 $n$ 的整数。'],
        notePage: 17,
        example: {
          prompt: [tex`Find the constant term in $\left(x^3+\dfrac2x\right)^4$, where $x\ne0$.`, tex`求 $\left(x^3+\dfrac2x\right)^4$ 的常数项，其中 $x\ne0$。`],
          steps: [
            { math: tex`T_{r+1}=\binom4r(x^3)^{4-r}\left(\dfrac2x\right)^r`, reason: ['Choose the second term $r$ times and the first term $4-r$ times.', '第二项取 $r$ 次，第一项取 $4-r$ 次。'] },
            { math: tex`x^{3(4-r)}x^{-r}=x^{12-4r}`, reason: ['The $x$ in the denominator contributes a negative exponent.', '分母中的 $x$ 提供负指数。'] },
            { math: tex`12-4r=0\implies r=3`, reason: ['The power of $x$ must be zero for a constant term.', '常数项中 $x$ 的指数必须为零。'] },
            { math: tex`T_4=\binom43 2^3=32`, reason: ['Keep the numerical factor raised to the same power.', '计算系数时，第二项中的数字也要取相同的幂。'] },
          ],
        },
        practice: [
          'p1-foundation-6-binomial-constant-index',
          {
            id: 'p1-learn-6-constant-term', number: 2,
            skill: ['Calculate the constant term', '算出常数项'],
            prompt: tex`Find the constant term in $\left(x-\dfrac{2}{x^2}\right)^9$, where $x\ne0$.`,
            answer: { type: 'number', expected: -672 }, marks: 2, seconds: 85,
            solution: [tex`$T_{r+1}=\binom9r(-2)^r x^{9-3r}$.
For the constant term, $9-3r=0\implies r=3$.
$T_4=\binom93(-2)^3=84(-8)=-672$.`,
              tex`$T_{r+1}=\binom9r(-2)^r x^{9-3r}$。
常数项满足 $9-3r=0\implies r=3$。
$T_4=\binom93(-2)^3=84(-8)=-672$。`],
            retry: ['Add the exponents $9-r$ and $-2r$. When computing the coefficient, keep the minus sign inside the power.',
              '先把指数 $9-r$ 与 $-2r$ 相加。计算系数时记得将负号一起乘方。'],
          },
        ],
      },
    ],
  },
  {
    title: ['6.3–6.6 · Terms and sums', '6.3–6.6 · 数列的项与和'],
    lessons: [
      {
        id: 'series-ap-term',
        title: ['Find a term of an arithmetic progression', '求等差数列的指定项'],
        objective: ['Count the equal steps between the first term and the required term.', '数清从首项到所求项一共加了几次公差。'],
        rule: ['In an arithmetic progression (AP), $u_n=a+(n-1)d$. Starting from $a$, add the common difference $d$ exactly $n-1$ times.',
          '等差数列（AP）的通项为 $u_n=a+(n-1)d$。从首项 $a$ 出发，共加 $n-1$ 次公差 $d$。'],
        notePage: 18,
        example: {
          prompt: [tex`Find the eighth term of the AP $11,8,5,\ldots$.`, tex`求等差数列 $11,8,5,\ldots$ 的第八项。`],
          steps: [
            { math: 'd=8-11=-3', reason: ['Subtract the earlier term from the following one.', '用后一项减前一项，保留公差的符号。'] },
            { math: tex`u_8=11+(8-1)(-3)`, reason: ['Seven equal steps connect the first and eighth terms.', '从第一项走到第八项，中间相隔七个公差。'] },
            { math: 'u_8=11-21=-10', reason: ['The common difference is negative, so the terms decrease.', '公差为负，数列逐项减小。'] },
          ],
        },
        practice: [
          'p1-foundation-6-ap-find-term',
          {
            id: 'p1-learn-6-ap-term', number: 2,
            skill: ['Find a term using a fractional common difference', '公差为分数时求指定项'],
            prompt: tex`Find the thirteenth term of the AP with first term $-7$ and common difference $\dfrac32$.`,
            answer: { type: 'number', expected: 11 }, marks: 1, seconds: 45,
            solution: [tex`$u_{13}=-7+12\times\dfrac32=-7+18=11$. There are twelve equal steps.`,
              tex`从第一项到第十三项相隔十二个公差。$u_{13}=-7+12\times\dfrac32=-7+18=11$。`],
            retry: ['The first term already counts as term one. How many steps take you to term thirteen?', '首项的项号已经是 1。从第一项到第十三项相差几步？'],
          },
        ],
      },
      {
        id: 'series-ap-sum',
        title: ['Sum an arithmetic progression', '求等差数列的前若干项和'],
        objective: ['Use the first and last terms to find the sum of an AP.', '由首项和末项求等差数列的和。'],
        rule: [tex`The mean of the first $n$ terms is $\dfrac{a+u_n}{2}$. Multiply by $n$ to get $S_n=\dfrac{n(a+u_n)}2$.`,
          tex`前 $n$ 项的平均数为 $\dfrac{a+u_n}{2}$。乘以项数 $n$ 得 $S_n=\dfrac{n(a+u_n)}2$。`],
        notePage: 18,
        example: {
          prompt: [tex`Find the sum of the first nine terms of $-5,-1,3,\ldots$ in arithmetic progression.`,
            tex`求等差数列 $-5,-1,3,\ldots$ 的前九项和。`],
          steps: [
            { math: 'u_9=-5+8(4)=27', reason: ['The common difference is $4$. Use it eight times to get the last term.', '公差为 $4$，从首项起加八次公差得到末项。'] },
            { math: tex`\dfrac{a+u_9}{2}=\dfrac{-5+27}{2}=11`, reason: ['Terms equally far from the two ends have the same pair sum.', '从两端向中间配对，每一对的和都相等。'] },
            { math: tex`S_9=9\times11=99`, reason: ['Multiply the mean by the number of terms, including the middle one.', '用平均数乘以项数。居中的一项也要算在内。'] },
          ],
        },
        practice: [
          {
            id: 'p1-learn-6-ap-sum-setup', number: 1,
            skill: ['Choose the AP sum calculation', '选择等差数列的求和算式'],
            prompt: 'An AP has $u_1=6$ and $u_{20}=63$. Which expression gives $S_{20}$?',
            answer: {
              type: 'choice', correct: 2,
              options: [tex`$\dfrac{6+63}{2}$`, tex`$\dfrac{19(6+63)}{2}$`, tex`$\dfrac{20(6+63)}{2}$`, tex`$\dfrac{20(63-6)}{2}$`],
            },
            optionRetry: [
              ['This gives the mean. How many terms contribute to the sum?', '这个算式给出平均数。求和时一共要算多少项？'],
              ['There are $19$ gaps between the two endpoints. Count the terms themselves.', '首末两项之间有 $19$ 个间隔。求和时要数的是项数。'],
              null,
              ['You have subtracted the first term from the last. To find their mean, what should you do before dividing by two?', '这里用了首末两项的差。求它们的平均数时，除以二之前要做什么运算？'],
            ],
            marks: 1, seconds: 40,
            solution: [tex`The first and last terms add to $69$. The twenty terms form ten such pairs.
$S_{20}=\dfrac{20(6+63)}2=690$.`,
              tex`首末两项之和为 $69$，二十项可以配成十对，每对的和都相等。
$S_{20}=\dfrac{20(6+63)}2=690$。`],
            retry: ['Which expression multiplies the mean of the two endpoints by the number of terms?', '先求首项与末项的平均数，再乘以项数。哪个算式符合这个过程？'],
          },
          'p1-foundation-6-ap-sum-endpoints',
        ],
      },
      {
        id: 'series-gp-term',
        title: ['Use a signed common ratio', '用带符号的公比求指定项'],
        objective: ['Predict the sign of a geometric term before calculating it.', '根据公比的符号和指数的奇偶性判断所求项的正负。'],
        rule: [tex`In a geometric progression (GP), $u_n=ar^{n-1}$. Find $r$ by dividing a term by the preceding nonzero term. A negative ratio reverses the sign at each step.`,
          tex`等比数列（GP）的通项为 $u_n=ar^{n-1}$。用后一项除以前一非零项得到公比 $r$。公比为负时，每乘一次就改变一次符号。`],
        notePage: 18,
        example: {
          prompt: [tex`Find the fifth term of the GP $-2,6,-18,\ldots$.`, tex`求等比数列 $-2,6,-18,\ldots$ 的第五项。`],
          steps: [
            { math: tex`r=\dfrac6{-2}=-3`, reason: ['Divide consecutive terms in the order later over earlier.', '求公比时用后一项除以前一项。'] },
            { math: 'u_5=(-2)(-3)^4', reason: ['Starting from term one, multiply by the ratio four times.', '从首项到第五项共乘四次公比。'] },
            { math: 'u_5=(-2)(81)=-162', reason: ['An even power makes the ratio factor positive. The first term is still negative.', '负公比的偶次幂为正，首项仍为负，所以第五项为负。'] },
          ],
        },
        practice: [
          'p1-foundation-6-gp-negative-ratio', 'p1-foundation-6-gp-signed-term',
          {
            id: 'p1-learn-6-gp-term', number: 3,
            skill: ['Calculate a term with a negative ratio', '计算负公比等比数列的指定项'],
            prompt: tex`Find the fourth term of the GP with first term $-81$ and common ratio $-\dfrac13$.`,
            answer: { type: 'number', expected: 3 }, marks: 1, seconds: 45,
            solution: [tex`The ratio is used three times. $u_4=-81\left(-\dfrac13\right)^3=(-81)\left(-\dfrac1{27}\right)=3$.`,
              tex`公比共乘三次。$u_4=-81\left(-\dfrac13\right)^3=(-81)\left(-\dfrac1{27}\right)=3$。`],
            retry: ['Count the sign changes from the first term to the fourth. Keep the negative ratio in brackets.', '从第一项到第四项，符号改变几次？将负公比放在括号内再乘方。'],
          },
        ],
      },
      {
        id: 'series-gp-finite',
        title: ['Sum a finite geometric progression', '求等比数列的有限项和'],
        objective: ['Use the correct finite sum formula for the common ratio.', '根据公比选择适用的有限项求和公式。'],
        rule: [tex`For $r\ne1$, use $S_n=\dfrac{a(1-r^n)}{1-r}$. For $r=1$ all terms equal $a$, so $S_n=na$.`,
          tex`当 $r\ne1$ 时，$S_n=\dfrac{a(1-r^n)}{1-r}$。当 $r=1$ 时，每一项都等于 $a$，所以 $S_n=na$。`],
        notePage: 18,
        example: {
          prompt: ['Find $S_4$ for the GP with $a=5$ and $r=-3$.', '等比数列的首项 $a=5$，公比 $r=-3$。求 $S_4$。'],
          steps: [
            { math: tex`S_4=\dfrac{5(1-(-3)^4)}{1-(-3)}`, reason: [tex`Here $r\ne1$. The exponent in the sum formula equals the number of terms.`, tex`这里 $r\ne1$，求和公式中的指数等于项数。`] },
            { math: tex`S_4=\dfrac{5(1-81)}{4}=-100`, reason: ['The fourth power is positive. Subtracting a negative ratio gives a positive denominator.', '负数的四次幂为正。分母中减去负数等于加上正数。'] },
            { math: '5-15+45-135=-100', reason: ['Check by adding the four signed terms.', '把四项带符号相加，核对结果。'] },
          ],
        },
        practice: ['p1-foundation-6-gp-unit-ratio-finite-sum', 'p1-foundation-6-gp-finite-sum'],
      },
      {
        id: 'series-gp-infinity',
        title: ['Check convergence before summing', '先判收敛，再求无穷和'],
        objective: ['Decide whether a geometric series has a sum to infinity.', '判断无穷等比级数是否收敛。'],
        rule: [tex`With $a\ne0$, the sum to infinity exists exactly when $|r|<1$. Then $S_\infty=\dfrac{a}{1-r}$.`,
          tex`当 $a\ne0$ 时，无穷等比级数收敛的充要条件是 $|r|<1$。此时 $S_\infty=\dfrac{a}{1-r}$。`],
        notePage: 18,
        example: {
          prompt: [tex`Find the sum to infinity of $20-5+\dfrac54-\cdots$, a geometric series.`,
            tex`求无穷等比级数 $20-5+\dfrac54-\cdots$ 的和。`],
          steps: [
            { math: tex`r=\dfrac{-5}{20}=-\dfrac14`, reason: ['Divide the signed second term by the first.', '第二项连同负号一起除以首项。'] },
            { math: tex`|r|=\dfrac14<1`, reason: ['The terms shrink in magnitude, so this geometric series converges.', '公比的绝对值小于一，各项绝对值越来越小，这个等比级数收敛。'] },
            { math: tex`S_\infty=\dfrac{20}{1-(-\frac14)}=\dfrac{20}{\frac54}=16`, reason: ['Keep the sign of the ratio in the denominator.', '代入求和公式，分母中的公比保留负号。'] },
          ],
        },
        practice: ['p1-foundation-6-gp-convergence', 'p1-foundation-6-gp-infinite-sum'],
      },
    ],
  },
  {
    title: ['Progression tests and missing terms', '数列判别与缺项推算'],
    lessons: [
      {
        id: 'series-classify',
        title: ['Compare differences and ratios', '比较相邻项的差与比'],
        objective: ['Decide whether a list of terms forms an AP, a GP or both.', '判断一列数是等差数列、等比数列，还是两者都满足。'],
        rule: ['Compare consecutive differences for an AP. Where the ratios are defined, compare consecutive ratios for a GP. Test both conditions.',
          '判断等差数列时比较相邻两项的差。比值有定义时，比较相邻两项的比来判断等比数列。两个条件都要检查。'],
        notePage: 18,
        example: {
          prompt: ['Classify $3,-6,12,-24$ as an AP, a GP, both or neither.', '判断 $3,-6,12,-24$ 是等差数列、等比数列、两者都是还是两者都不是。'],
          steps: [
            { math: '-6-3=-9,\\quad 12-(-6)=18', reason: ['The first two differences disagree, which rules out an AP.', '前两个差不相等，可以排除等差数列。'] },
            { math: tex`\dfrac{-6}{3}=\dfrac{12}{-6}=\dfrac{-24}{12}=-2`, reason: ['All three ratios agree. These terms form a GP with common ratio $-2$.', '三个比值都相等，所以这些数构成公比为 $-2$ 的等比数列。'] },
          ],
        },
        practice: ['p1-foundation-6-classify-progression', 'p1-foundation-6-constant-progression', 'p1-foundation-6-recognise-common-difference'],
      },
      {
        id: 'series-middle-term',
        title: ['Find a missing middle term', '求等差中项与等比中项'],
        objective: ['Choose the correct relation for three consecutive terms.', '根据数列的类型选出连续三项之间的关系。'],
        rule: [tex`For consecutive terms $a,b,c$ of an AP, $2b=a+c$. In a GP with defined ratios, $\dfrac ba=\dfrac cb$ gives $b^2=ac$. Check both signs.`,
          tex`若 $a,b,c$ 是等差数列的连续三项，则 $2b=a+c$。若为等比数列且比值有定义，由 $\dfrac ba=\dfrac cb$ 得 $b^2=ac$。开方时检查正负两种可能。`],
        notePage: 18,
        example: {
          prompt: ['The terms $2,b,32$ are consecutive in a GP. Find all possible values of $b$.', '已知 $2,b,32$ 依次为等比数列的连续三项。求 $b$ 的所有可能值。'],
          steps: [
            { math: tex`\dfrac b2=\dfrac{32}{b}`, reason: ['Both ratios must be equal. The nonzero third term rules out $b=0$.', '相邻两项的比相等。第三项非零，所以 $b$ 不能为零。'] },
            { math: tex`b^2=2\times32=64`, reason: ['Multiply both sides by $2b$.', '等式两边同乘 $2b$。'] },
            { math: tex`b=\pm8`, reason: ['The two choices give common ratios $4$ and $-4$. Both lead to $32$.', '两个取值对应的公比分别为 $4$ 与 $-4$，都能得到第三项 $32$。'] },
          ],
        },
        practice: ['p1-foundation-6-ap-arithmetic-mean', 'p1-foundation-6-gp-geometric-middle-term'],
      },
      {
        id: 'series-ap-gaps',
        title: ['Count gaps between AP terms', '由等差数列的项号差求公差'],
        objective: ['Use the gap between two indices to relate their term values.', '利用项号之差建立两个项值之间的关系。'],
        rule: ['For an AP, $u_m-u_n=(m-n)d$. Subtract the indices in the same order as the terms. Each index must be a positive integer.',
          '等差数列满足 $u_m-u_n=(m-n)d$。项值相减与项号相减的顺序要一致，项号必须是正整数。'],
        notePage: 19,
        example: {
          prompt: ['In an AP, $u_2=17$ and $u_6=5$. Find the index of the term equal to $-10$.', '在等差数列中，$u_2=17$，$u_6=5$。求项值为 $-10$ 的项号。'],
          steps: [
            { math: 'u_6-u_2=(6-2)d=5-17', reason: ['The unknown first term cancels when the two terms are subtracted.', '将两项相减，消去未知的首项。'] },
            { math: tex`4d=-12\implies d=-3`, reason: ['Divide the change in value by the four gaps.', '第六项与第二项相隔四个公差，把项值之差除以四。'] },
            { math: tex`-10-5=(n-6)(-3)`, reason: ['Compare the required term with the known sixth term.', '把所求项与已知的第六项比较。'] },
            { math: tex`n-6=5\implies n=11`, reason: ['Moving forward five terms from the sixth reaches the eleventh. This is a valid index.', '从第六项往后五项就是第十一项，项号是正整数。'] },
          ],
        },
        practice: ['p1-foundation-6-ap-find-index', 'p1-foundation-6-ap-nonadjacent-difference'],
      },
      {
        id: 'series-gp-first-term',
        title: ['Recover the first term of a GP', '由等比数列的已知项反求首项'],
        objective: ['Reverse repeated multiplication to find the first term.', '利用已知项和公比倒推首项。'],
        rule: [tex`If $r\ne0$, rearrange $u_n=ar^{n-1}$ to get $a=\dfrac{u_n}{r^{n-1}}$. Raise the entire signed ratio to the power $n-1$.`,
          tex`当 $r\ne0$ 时，由 $u_n=ar^{n-1}$ 得 $a=\dfrac{u_n}{r^{n-1}}$。将带符号的公比整体取 $n-1$ 次幂。`],
        notePage: 19,
        example: {
          prompt: ['A GP has $u_3=12$ and $u_4=-8$. Find its first term.', '等比数列中，$u_3=12$，$u_4=-8$。求首项。'],
          steps: [
            { math: tex`r=\dfrac{u_4}{u_3}=\dfrac{-8}{12}=-\dfrac23`, reason: ['Divide the fourth term by the third to recover the ratio.', '第四项除以第三项得到公比。'] },
            { math: tex`a\left(-\dfrac23\right)^2=12`, reason: ['The third term includes two factors of the ratio.', '从首项到第三项，公比共乘了两次。'] },
            { math: tex`a=12\div\dfrac49=27`, reason: ['Divide by the square of the ratio.', '等式两边除以公比的平方。'] },
            { math: tex`27\left(-\dfrac23\right)^3=-8`, reason: ['Check the first term against the given fourth term.', '用求得的首项验算第四项。'] },
          ],
        },
        practice: ['p1-foundation-6-gp-first-term-setup', 'p1-foundation-6-gp-recover-first-term'],
      },
    ],
  },
]

const classificationOptions = ['只构成等差数列。', '只构成等比数列。', '既是等差数列，也是等比数列。', '既不是等差数列，也不是等比数列。']

export const translations: Readonly<Record<string, QuestionTranslation>> = {
  'p1-foundation-6-binomial-coefficient': { prompt: tex`计算 $\dbinom{8}{2}$。` },
  'p1-foundation-6-binomial-signed-coefficient': { prompt: '哪个算式给出了 $(3-2x)^4$ 展开式中 $x^3$ 的系数？' },
  'p1-foundation-6-binomial-first-three-terms': { prompt: '将 $(2-x)^5$ 展开到含 $x^2$ 的项。' },
  'p1-foundation-6-binomial-constant-index': {
    context: tex`在 $\left(x-\frac{2}{x}\right)^{10}$ 的展开式中，$x\ne0$，第 $r+1$ 项含有 $x^{10-2r}$，其中 $r=0,1,\ldots,10$。`,
    prompt: '求与常数项对应的 $r$ 值。',
  },
  'p1-learn-6-constant-term': { prompt: tex`求 $\left(x-\dfrac{2}{x^2}\right)^9$ 的常数项，其中 $x\ne0$。` },
  'p1-foundation-6-ap-find-term': { context: '等差数列的首项为 $18$，公差为 $-4$。', prompt: '求第九项。' },
  'p1-learn-6-ap-term': { prompt: tex`求首项为 $-7$、公差为 $\dfrac32$ 的等差数列的第十三项。` },
  'p1-learn-6-ap-sum-setup': { prompt: '在等差数列中，$u_1=6$，$u_{20}=63$。哪个算式可以求出 $S_{20}$？' },
  'p1-foundation-6-ap-sum-endpoints': { context: '等差数列的首项为 $4$，第十四项为 $30$。', prompt: '求前十四项和。' },
  'p1-foundation-6-gp-negative-ratio': { context: '等比数列中，$u_3=-12$，$u_4=18$。', prompt: '求公比。' },
  'p1-foundation-6-gp-signed-term': { context: tex`等比数列的首项为 $96$，公比为 $-\dfrac12$。`, prompt: '求第六项。' },
  'p1-learn-6-gp-term': { prompt: tex`求首项为 $-81$、公比为 $-\dfrac13$ 的等比数列的第四项。` },
  'p1-foundation-6-gp-unit-ratio-finite-sum': { context: '等比数列的首项为 $-7$，公比为 $1$。', prompt: '求前十二项和。' },
  'p1-foundation-6-gp-finite-sum': { context: '等比数列的首项为 $3$，公比为 $-2$。', prompt: '求前五项和。' },
  'p1-foundation-6-gp-convergence': { context: '等比数列的首项非零，公比为 $r$。', prompt: '取哪个公比时无穷和存在？' },
  'p1-foundation-6-gp-infinite-sum': { context: tex`等比数列的首项为 $18$，公比为 $-\dfrac23$。`, prompt: '求无穷和。' },
  'p1-foundation-6-classify-progression': { prompt: '关于依次排列的四项 $24,-12,6,-3$，哪种说法正确？', options: classificationOptions },
  'p1-foundation-6-constant-progression': { prompt: '关于依次排列的四项 $5,5,5,5$，哪种说法正确？', options: classificationOptions },
  'p1-foundation-6-recognise-common-difference': { context: '各项 $14,9,4,-1$ 依次构成等差数列。', prompt: '求公差。' },
  'p1-foundation-6-ap-arithmetic-mean': { context: tex`$-8,\ b,\ 10$ 依次为等差数列的连续三项。`, prompt: '求 $b$。' },
  'p1-foundation-6-gp-geometric-middle-term': { context: tex`$4,\ b,\ 9$ 依次为等比数列的连续三项。`, prompt: '求 $b$ 的所有可能值。' },
  'p1-foundation-6-ap-find-index': { context: '等差数列的第 $n$ 项为 $u_n=7+3(n-1)$。', prompt: '求使 $u_n=40$ 成立的 $n$ 值。' },
  'p1-foundation-6-ap-nonadjacent-difference': { context: '等差数列中，$u_3=14$，$u_8=-1$。', prompt: '求公差。' },
  'p1-foundation-6-gp-first-term-setup': { context: tex`等比数列的第五项为 $81$，公比为 $-\dfrac32$。`, prompt: '哪个算式可以求出首项？' },
  'p1-foundation-6-gp-recover-first-term': { context: '等比数列的第四项为 $-54$，公比为 $-3$。', prompt: '求首项。' },
}
