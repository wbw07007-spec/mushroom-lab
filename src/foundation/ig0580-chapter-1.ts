import type { FoundationChapter } from './types.ts'

const tex = String.raw

export const ig0580Chapter1: FoundationChapter = {
  number: 1,
  title: ['Number', '数与运算'],
  sections: [
    {
      id: 'number-sense-and-arithmetic',
      title: ['Number sense and arithmetic', '数感与运算'],
      notePage: 1,
      questions: [
        {
          id: 'ig0580-foundation-1-identify-prime',
          number: 1,
          skill: ['Identify a prime number', '识别质数'],
          prompt: 'Which of these numbers is a prime number?',
          answer: { type: 'choice', options: ['$1$', '$49$', '$53$', '$57$'], correct: 2 },
          marks: 1,
          seconds: 35,
          solution: [
            tex`A prime number has exactly two positive factors.
A factor pair for a composite number includes a factor no greater than its square root. Since $\sqrt{53}<8$, check the primes $2,3,5$ and $7$.
None divides $53$, so $53$ is prime.`,
            tex`质数恰有两个正因数。
合数的一对因数中至少有一个不大于它的平方根。因为 $\sqrt{53}<8$，检查质数 $2,3,5$ 和 $7$。
它们都不能整除 $53$，所以 $53$ 是质数。`,
          ],
          retry: ['Check the number of positive factors. Test small prime divisors for each number greater than one.',
            '检查正因数的个数。对大于一的数，先试除较小的质数。'],
          optionRetry: [
            ['One has a single positive factor. A prime has exactly two.', '一只有一个正因数。质数恰有两个正因数。'],
            [tex`Check the square of $7$ to find a factor of $49$.`, tex`计算 $7$ 的平方，找出 $49$ 的一个因数。`],
            null,
            [tex`The digits of $57$ add to $12$. Use the divisibility test for $3$.`,
              tex`$57$ 的各位数字和为 $12$。用 $3$ 的整除判定检查。`],
          ],
        },
        {
          id: 'ig0580-foundation-1-hcf-from-prime-factors',
          number: 2,
          skill: ['Read the highest common factor from prime factors', '由质因数分解求最大公因数'],
          context: tex`The prime factorisations of $84$ and $126$ are $2^2\times3\times7$ and $2\times3^2\times7$.`,
          prompt: tex`Find the highest common factor of $84$ and $126$.`,
          answer: { type: 'choice', options: ['$252$', '$42$', '$6$', '$84$'], correct: 1 },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Take the smaller exponent of each common prime.
$\mathrm{HCF}=2^1\times3^1\times7^1=42$.`,
            tex`每个共有质因数取较小的指数。
$\mathrm{HCF}=2^1\times3^1\times7^1=42$。`,
          ],
          retry: ['Use only prime factors available in both factorisations, taking the lower power of each.',
            '只用两边都有的质因数，每个质因数取较小的指数。'],
          optionRetry: [
            ['The higher powers give the lowest common multiple. For a common factor, use powers that fit inside both factorizations.',
              '各质因数取较大指数可求最小公倍数。求公因数时，指数不能超过任一分解式里的相应指数。'],
            null,
            [tex`Both factorisations also include $7$. Include every common prime.`,
              tex`两个质因数分解里还有 $7$。所有共有的质因数都要计入。`],
            [tex`The factorisation of $126$ contains a single factor of $2$. Check whether $2^2$ can fit in their common factor.`,
              tex`$126$ 的质因数分解中只有一个 $2$。检查公因数是否可以含有 $2^2$。`],
          ],
        },
        {
          id: 'ig0580-foundation-1-fraction-division-before-addition',
          number: 3,
          skill: ['Use the order of operations with fractions', '按运算顺序计算分数式'],
          prompt: tex`Work out $-\dfrac34+\dfrac56\div\dfrac59$. Give your answer exactly.`,
          answer: { type: 'exact', expected: '3/4' },
          marks: 2,
          seconds: 65,
          solution: [
            tex`Do the division first: $\dfrac56\div\dfrac59=\dfrac56\times\dfrac95=\dfrac32$.
Then $-\dfrac34+\dfrac32=-\dfrac34+\dfrac64=\dfrac34$.`,
            tex`先做除法：$\dfrac56\div\dfrac59=\dfrac56\times\dfrac95=\dfrac32$。
再计算 $-\dfrac34+\dfrac32=-\dfrac34+\dfrac64=\dfrac34$。`,
          ],
          retry: ['Carry out the division before the addition. Multiply by the reciprocal of the divisor.',
            '先做除法，再做加法。除以一个分数等于乘以它的倒数。'],
        },
      ],
    },
    {
      id: 'decimals-and-standard-form',
      title: ['Decimals and standard form', '小数与标准形式'],
      notePage: 2,
      questions: [
        {
          id: 'ig0580-foundation-1-convert-recurring-decimal',
          number: 4,
          skill: ['Convert a recurring decimal to a fraction', '将循环小数化为分数'],
          prompt: tex`Which fraction is equal to $0.2\overline{3}$?`,
          answer: {
            type: 'choice',
            options: [tex`$\dfrac{23}{100}$`, tex`$\dfrac{23}{99}$`, tex`$\dfrac{2}{9}$`, tex`$\dfrac{7}{30}$`],
            correct: 3,
          },
          marks: 2,
          seconds: 65,
          solution: [
            tex`Let $x=0.2333\ldots$. Then $10x=2.333\ldots$ and $100x=23.333\ldots$.
Subtract to eliminate the repeated part: $90x=21$.
$x=\dfrac{21}{90}=\dfrac{7}{30}$.`,
            tex`设 $x=0.2333\ldots$，则 $10x=2.333\ldots$，$100x=23.333\ldots$。
两式相减，消去循环部分，得到 $90x=21$。
$x=\dfrac{21}{90}=\dfrac{7}{30}$。`,
          ],
          retry: ['Multiply the decimal by two powers of ten so the repeated tails line up. Then subtract.',
            '把小数分别乘以两个十的整数次幂，使循环尾部对齐，再相减。'],
          optionRetry: [
            [tex`This gives the terminating decimal $0.23$. The bar over $3$ means that the threes continue indefinitely.`,
              tex`这个分数是有限小数 $0.23$。$3$ 上方的横线表示 $3$ 会无限重复。`],
            [tex`This fraction gives $0.\overline{23}$. Keep the first digit $2$ outside the recurring part.`,
              tex`这个分数对应 $0.\overline{23}$。题给小数的首位 $2$ 在循环节之外。`],
            [tex`The fraction $\dfrac29$ gives a repeating $2$. In the given decimal, only the $3$ repeats.`,
              tex`$\dfrac29$ 中重复出现的是 $2$。题目给出的小数里重复的是 $3$。`],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-1-recognise-standard-form',
          number: 5,
          skill: ['Recognise a small decimal in standard form', '识别小数的标准形式'],
          prompt: tex`Which option gives $0.000063$ in standard form?`,
          answer: {
            type: 'choice',
            options: [tex`$6.3\times10^{-5}$`, tex`$63\times10^{-6}$`, tex`$6.3\times10^{5}$`, tex`$6.3\times10^{-6}$`],
            correct: 0,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Moving the decimal point five places to the right gives $6.3$.
To recover the original number, use the factor $10^{-5}$. The standard form is $6.3\times10^{-5}$.`,
            tex`小数点向右移五位得到 $6.3$。
再乘 $10^{-5}$ 还原原数，所以标准形式为 $6.3\times10^{-5}$。`,
          ],
          retry: [tex`Find a coefficient $A$ with $1\le A<10$. Work out what power of ten turns $A$ back into the given decimal.`,
            tex`先找出满足 $1\le A<10$ 的系数 $A$。再求还原为原小数所需的十的幂。`],
          optionRetry: [
            null,
            [tex`The numerical value is correct. For standard form, the coefficient must satisfy $1\le A<10$.`,
              tex`这个式子的数值正确。标准形式的系数还须满足 $1\le A<10$。`],
            [tex`$10^5$ would make $6.3$ larger. Use a power that makes $6.3$ smaller.`,
              tex`乘 $10^5$ 会让 $6.3$ 变大。这里需要使 $6.3$ 变小的十的幂。`],
            [tex`Multiplying by $10^{-6}$ moves the point six places to the left. Count the places from $6.3$ to the stated decimal.`,
              tex`乘 $10^{-6}$ 会将小数点向左移六位。数一数从 $6.3$ 到题给小数实际需要移动几位。`],
          ],
        },
        {
          id: 'ig0580-foundation-1-exponent-after-standard-form-addition',
          number: 6,
          skill: ['Find the exponent after adding values in standard form', '求标准形式加法结果中的指数'],
          context: tex`In standard form, $(9.4\times10^4)+(8\times10^3)=A\times10^n$, where $1\le A<10$.`,
          prompt: tex`Find the integer $n$.`,
          answer: { type: 'number', expected: 5 },
          marks: 2,
          seconds: 55,
          solution: [
            tex`Use a common power of ten: $8\times10^3=0.8\times10^4$.
The sum is $10.2\times10^4=1.02\times10^5$, so $n=5$.`,
            tex`先把十的幂化为相同的指数：$8\times10^3=0.8\times10^4$。
两数相加得 $10.2\times10^4=1.02\times10^5$，所以 $n=5$。`,
          ],
          retry: [tex`Rewrite both terms using $10^4$. After adding, check whether the coefficient is below $10$.`,
            tex`先把两项统一写成含 $10^4$ 的形式。相加后检查系数是否小于 $10$。`],
        },
      ],
    },
    {
      id: 'indices-and-surds',
      title: ['Indices and surds', '指数与根式'],
      notePage: 3,
      questions: [
        {
          id: 'ig0580-foundation-1-negative-fractional-index',
          number: 7,
          skill: ['Evaluate a negative fractional power', '求负分数指数幂的值'],
          prompt: tex`Find the exact value of $16^{-\frac34}$.`,
          answer: { type: 'choice', options: ['$-8$', tex`$\dfrac18$`, tex`$\dfrac14$`, '$8$'], correct: 1 },
          marks: 2,
          seconds: 55,
          solution: [
            tex`The fourth root of $16$ is $2$, so $16^{\frac34}=2^3=8$.
The negative index takes the reciprocal: $16^{-\frac34}=\dfrac18$.`,
            tex`$16$ 的四次方根为 $2$，因此 $16^{\frac34}=2^3=8$。
负指数表示取倒数，所以 $16^{-\frac34}=\dfrac18$。`,
          ],
          retry: ['Use the denominator of the index to choose the root. Then apply the power and the reciprocal.',
            '用指数的分母确定开几次方，再处理乘方和倒数。'],
          optionRetry: [
            ['A positive base gives a positive result here. A negative index means taking a reciprocal.',
              '这里底数为正，所得结果也为正。负指数表示取倒数。'],
            null,
            [tex`Check the numerator $3$. Cube the fourth root before taking the reciprocal.`,
              tex`检查分子 $3$。先把四次方根立方，再取倒数。`],
            [tex`$8$ is the value for a positive index of $\dfrac34$. Apply the negative sign on the index.`,
              tex`$8$ 是正指数 $\dfrac34$ 得到的值。还须处理指数前的负号。`],
          ],
        },
        {
          id: 'ig0580-foundation-1-rationalise-conjugate',
          number: 8,
          skill: ['Rationalise a denominator using its conjugate', '用共轭式将分母有理化'],
          prompt: tex`Which expression is equal to $\dfrac{18}{\sqrt7+2}$ and has no surd in the denominator?`,
          answer: {
            type: 'choice',
            options: [tex`$6(\sqrt7+2)$`, tex`$\dfrac{18(\sqrt7-2)}{11}$`, tex`$\dfrac{18(\sqrt7-2)}7$`, tex`$6(\sqrt7-2)$`],
            correct: 3,
          },
          marks: 2,
          seconds: 65,
          solution: [
            tex`Multiply the numerator and denominator by the conjugate $\sqrt7-2$.
$\dfrac{18}{\sqrt7+2}=\dfrac{18(\sqrt7-2)}{7-4}=6(\sqrt7-2)$.`,
            tex`分子和分母同乘共轭式 $\sqrt7-2$。
$\dfrac{18}{\sqrt7+2}=\dfrac{18(\sqrt7-2)}{7-4}=6(\sqrt7-2)$。`,
          ],
          retry: ['Choose the factor that makes the denominator a difference of two squares.',
            '选择能把分母化为平方差的因式。'],
          optionRetry: [
            [tex`The numerator must use the same factor as the denominator. Check the sign in the conjugate of $\sqrt7+2$.`,
              tex`分子与分母须乘同一个因式。检查 $\sqrt7+2$ 的共轭式中的符号。`],
            [tex`The denominator is the difference $7-4$. Check how the two middle terms cancel.`,
              tex`分母为平方差 $7-4$。检查展开时中间两项如何相消。`],
            [tex`The denominator includes both squared terms. Keep the term from multiplying $2$ by $-2$.`,
              tex`分母有两个平方项。保留 $2$ 乘 $-2$ 所得的项。`],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-1-combine-like-surds',
          number: 9,
          skill: ['Simplify and subtract like surds', '化简同类根式并相减'],
          prompt: tex`Find the exact value of $\sqrt{147}-\sqrt{12}$.`,
          answer: { type: 'exact', expected: '5sqrt(3)' },
          marks: 2,
          seconds: 65,
          solution: [
            tex`$\sqrt{147}=\sqrt{49\times3}=7\sqrt3$ and $\sqrt{12}=\sqrt{4\times3}=2\sqrt3$.
Subtract the coefficients of $\sqrt3$: $7\sqrt3-2\sqrt3=5\sqrt3$.`,
            tex`$\sqrt{147}=\sqrt{49\times3}=7\sqrt3$，$\sqrt{12}=\sqrt{4\times3}=2\sqrt3$。
将 $\sqrt3$ 的系数相减：$7\sqrt3-2\sqrt3=5\sqrt3$。`,
          ],
          retry: ['Find a square factor in each radicand so both terms have the same surd part.',
            '分别找出两个被开方数的平方因数，将两项化为同类根式。'],
        },
      ],
    },
    {
      id: 'rounding-and-bounds',
      title: ['Rounding and bounds', '舍入与上下界'],
      notePage: 4,
      questions: [
        {
          id: 'ig0580-foundation-1-round-significant-figures',
          number: 10,
          skill: ['Round a small decimal to significant figures', '按有效数字舍入小数'],
          prompt: tex`Which value is $0.032769$ correct to three significant figures?`,
          answer: { type: 'choice', options: ['$0.0327$', '$0.033$', '$0.0328$', '$0.03277$'], correct: 2 },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The first non-zero digit is $3$. The first three significant digits are $3$, $2$ and $7$.
The next digit is $6$, so round up to $0.0328$.`,
            tex`首个非零数字是 $3$。前三个有效数字是 $3$、$2$ 和 $7$。
下一位为 $6$，所以进一位，得到 $0.0328$。`,
          ],
          retry: ['Start counting at the first non-zero digit. Use the fourth significant digit to decide whether to round up.',
            '从首个非零数字开始计数，用第四个有效数字判断是否进位。'],
          optionRetry: [
            [tex`These are the first three significant digits before rounding. Check the following digit $6$.`,
              tex`这保留了原数的前三个有效数字。还要看下一位 $6$ 决定是否进位。`],
            ['This has two significant figures. Keep one further place before rounding.',
              '这个数有两个有效数字。先多保留一位，再进行舍入。'],
            null,
            ['This has four significant figures. Start at the first non-zero digit and count three.',
              '这个数有四个有效数字。从首个非零数字开始，只数三位。'],
          ],
        },
        {
          id: 'ig0580-foundation-1-bounds-with-exclusive-upper-endpoint',
          number: 11,
          skill: ['Choose the valid interval for a rounded measurement', '判断舍入前的正确范围及端点'],
          context: tex`A time $t$ is recorded as $6.4$ seconds correct to the nearest $0.1$ seconds.`,
          prompt: tex`Which interval represents the possible values of $t$?`,
          answer: {
            type: 'choice',
            options: [tex`$6.35\le t\le6.45$`, tex`$6.35\le t<6.45$`, tex`$6.35<t\le6.45$`, tex`$6.30\le t<6.50$`],
            correct: 1,
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`Half the rounding unit is $0.05$, giving boundary values $6.35$ and $6.45$.
$6.35$ rounds to $6.4$, and $6.45$ rounds to $6.5$. Hence $6.35\le t<6.45$.`,
            tex`计量单位的一半为 $0.05$，所以两个边界为 $6.35$ 和 $6.45$。
$6.35$ 四舍五入得到 $6.4$，而 $6.45$ 得到 $6.5$。所以 $6.35\le t<6.45$。`,
          ],
          retry: ['Move half a rounding unit to either side. Round each endpoint to test whether it belongs in the interval.',
            '向两侧各移动半个计量单位，再分别对端点舍入，判断是否包含端点。'],
          optionRetry: [
            [tex`Round $6.45$ to the nearest tenth to check the upper endpoint.`,
              tex`将 $6.45$ 四舍五入到一位小数，检查是否包含上端点。`],
            null,
            [tex`Round both $6.35$ and $6.45$ to the nearest tenth and compare with the recorded value.`,
              tex`分别将 $6.35$ 和 $6.45$ 四舍五入到一位小数，再与记录值比较。`],
            [tex`The rounding unit is $0.1$. Use half of this distance on each side of the recorded value.`,
              tex`计量单位为 $0.1$。记录值的两侧各取它的一半。`],
          ],
        },
        {
          id: 'ig0580-foundation-1-upper-bound-for-rectangle-area',
          number: 12,
          skill: ['Calculate the upper bound for the area of a rectangle', '求长方形面积的上界'],
          context: tex`The sides of a rectangle are $11\,\mathrm{cm}$ and $6\,\mathrm{cm}$, each measured to the nearest centimetre.`,
          prompt: 'Find the upper bound for its area, in square centimetres.',
          answer: { type: 'exact', expected: '299/4', unit: 'cm2' },
          marks: 2,
          seconds: 60,
          solution: [
            tex`The upper bounds for the sides are $11.5\,\mathrm{cm}$ and $6.5\,\mathrm{cm}$.
The area increases with either side length, so its upper bound is $11.5\times6.5=74.75\,\mathrm{cm}^2$.`,
            tex`两边长度的上界分别为 $11.5\,\mathrm{cm}$ 和 $6.5\,\mathrm{cm}$。
任意一边增长都会使面积变大，因此面积上界为 $11.5\times6.5=74.75\,\mathrm{cm}^2$。`,
          ],
          retry: ['Find the upper bound for each side length before multiplying.',
            '先分别求出两边长度的上界，再相乘。'],
        },
      ],
    },
    {
      id: 'ratio-and-percentages',
      title: ['Ratio and percentages', '比与百分数'],
      notePage: 5,
      questions: [
        {
          id: 'ig0580-foundation-1-simplify-ratio-with-mixed-units',
          number: 13,
          skill: ['Simplify a ratio after converting both quantities to the same unit', '统一单位后化简比'],
          prompt: tex`Write $1.8\,\mathrm m:75\,\mathrm{cm}$ in its simplest form.`,
          answer: { type: 'choice', options: ['$12:5$', '$5:12$', '$3:125$', '$24:10$'], correct: 0 },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Convert $1.8\,\mathrm m$ to $180\,\mathrm{cm}$ first.
The ratio is $180:75$. Divide both terms by $15$ to get $12:5$.`,
            tex`先将 $1.8\,\mathrm m$ 化为 $180\,\mathrm{cm}$。
比为 $180:75$。两项同时除以 $15$，得到 $12:5$。`,
          ],
          retry: ['Convert both quantities to centimetres. Then divide both terms of the ratio by a common factor.',
            '把两个量都换算成厘米，再将比的两项同时除以公因数。'],
          optionRetry: [
            null,
            [tex`Keep the quantities in their original order. The $1.8\,\mathrm m$ length is the first term.`,
              tex`保持原来的顺序。$1.8\,\mathrm m$ 对应比的第一项。`],
            ['This uses the two numbers before their units are matched. Convert metres to centimetres first.',
              '这个结果直接使用了换算前的两个数。先把米换成厘米。'],
            ['The ratio is equivalent. Both terms can still be divided by two.',
              '这个比与原比等价。它的两项还可以同时除以二。'],
          ],
        },
        {
          id: 'ig0580-foundation-1-successive-percentage-multiplier',
          number: 14,
          skill: ['Combine two successive percentage multipliers', '合并两次连续百分比变化的倍率'],
          context: tex`A price is reduced by $25\%$. The reduced price is then increased by $20\%$.`,
          prompt: 'What is the multiplier from the original price to the final price?',
          answer: { type: 'choice', options: ['$0.95$', '$1.00$', '$0.60$', '$0.90$'], correct: 3 },
          marks: 2,
          seconds: 55,
          solution: [
            tex`The reduction multiplies the price by $0.75$. The increase then multiplies the reduced price by $1.20$.
The overall multiplier is $0.75\times1.20=0.90$.`,
            tex`打折时乘以 $0.75$，再将折后价乘以 $1.20$。
总倍率为 $0.75\times1.20=0.90$。`,
          ],
          retry: ['Write the multiplier for each change and apply them in sequence.',
            '分别写出两次变化的倍率，再依次相乘。'],
          optionRetry: [
            [tex`The $20\%$ increase is calculated from the reduced price. Apply both factors in sequence.`,
              tex`$20\%$ 的涨幅以降价后的金额为基础。依次乘两个倍率。`],
            ['After a reduction, work out the new price on which the increase is calculated.',
              '降价后，先确认涨幅是按哪个金额计算的。'],
            [tex`A $20\%$ increase uses $1.20$. Check the direction of the second change.`,
              tex`增加 $20\%$ 要乘 $1.20$。请核对第二次变化的方向。`],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-1-find-original-price-after-discount',
          number: 15,
          skill: ['Find the original amount from a discounted price', '由折后价倒推原价'],
          context: tex`A shop sells a jacket for $68$ pounds after reducing its price by $15\%$.`,
          prompt: 'Find the original price. Enter the number of pounds.',
          answer: { type: 'number', expected: 80 },
          marks: 2,
          seconds: 55,
          solution: [
            tex`The discounted price is $85\%$ of the original price.
If the original price is $p$ pounds, then $0.85p=68$.
$p=\dfrac{68}{0.85}=80$, so the original price is $80$ pounds.`,
            tex`折后价等于原价的 $85\%$。
设原价为 $p$ 英镑，则 $0.85p=68$。
$p=\dfrac{68}{0.85}=80$，所以原价是 $80$ 英镑。`,
          ],
          retry: ['Find the fraction of the original price still being paid. Divide the sale price by that multiplier.',
            '先求折后价占原价的比例，再用折后价除以这个倍率。'],
        },
      ],
    },
    {
      id: 'number-types-and-order',
      title: ['Number types and order', '数的类型与大小'],
      notePage: 1,
      questions: [
        {
          id: 'ig0580-foundation-1-identify-irrational-number',
          number: 16,
          skill: ['Recognise an irrational number', '识别无理数'],
          prompt: 'Which of these numbers is irrational?',
          answer: { type: 'choice', options: ['$-7$',tex`$\sqrt{49}$`,tex`$\sqrt{45}$`,tex`$0.\overline{27}$`],correct: 2 },
          marks: 1, seconds: 45,
          solution: [
            tex`$\sqrt{45}=3\sqrt{5}$. Since $5$ is not a square number, this is irrational.`,
            tex`$\sqrt{45}=3\sqrt{5}$。$5$ 不是完全平方数，所以这个数是无理数。`,
          ],
          retry: ['Look for a square root that cannot be reduced to a rational number.', '找出不能化成有理数的平方根。'],
          optionRetry: [
            ['$-7$ is an integer and can be written as a fraction.', '负整数也能写成分数。'],
            ['$49$ is a square number. Evaluate its square root first.', '$49$ 是完全平方数，先算它的平方根。'],
            null,
            ['A recurring decimal can be expressed as a fraction.', '循环小数可以化成分数。'],
          ],
        },
        {
          id: 'ig0580-foundation-1-order-negative-fractions',
          number: 17,
          skill: ['Compare negative numbers', '比较负数大小'],
          prompt: 'Which inequality is correct?',
          answer: { type: 'choice', options: [tex`$-\dfrac{5}{8}<-0.63$`,tex`$-\dfrac{5}{8}>-0.63$`,tex`$-\dfrac{5}{8}=-0.63$`,'$-0.63>0$'],correct: 1 },
          marks: 1, seconds: 45,
          solution: [
            tex`$-\dfrac{5}{8}=-0.625>-0.630$. The number closer to zero is greater.`,
            tex`$-\dfrac{5}{8}=-0.625>-0.630$。两个负数中，离零较近的较大。`,
          ],
          retry: ['Convert to decimals and compare them at the same precision.', '先化成小数，再按相同位数比较。'],
          optionRetry: [
            ['For two negative numbers, the one with larger magnitude is smaller.', '两个负数中，绝对值较大的数反而较小。'],
            null,
            ['Use the exact decimal $-0.625$ instead of rounding to two decimal places.', '用准确的小数值 $-0.625$，不要先四舍五入到两位小数。'],
            ['Any negative number lies below zero.', '负数小于零。'],
          ],
        },
        {
          id: 'ig0580-foundation-1-signed-order-of-operations',
          number: 18,
          skill: ['Apply the order of operations', '按运算顺序计算'],
          prompt: 'Work out $8-3(2-6)^2$.',
          answer: { type: 'exact', expected: '-40' },
          marks: 2, seconds: 80,
          solution: [
            tex`$\begin{aligned}8-3(2-6)^2&=8-3(-4)^2\\&=8-3\times16\\&=-40.\end{aligned}$`,
            tex`$\begin{aligned}8-3(2-6)^2&=8-3(-4)^2\\&=8-3\times16\\&=-40.\end{aligned}$ 先算括号及平方，再处理乘减。`,
          ],
          retry: ['Square the entire value in the brackets before multiplying by 3.', '对括号里的整个数平方，再乘以 3。'],
        },
      ],
    },
    {
      id: 'standard-form-calculations',
      title: ['Standard form calculations', '标准形式运算'],
      notePage: 2,
      questions: [
        {
          id: 'ig0580-foundation-1-normalise-standard-form-product',
          number: 19,
          skill: ['Normalise a product in standard form', '将乘积写成标准形式'],
          prompt: tex`Which is $(4\times10^{-6})(7\times10^9)$ in standard form?`,
          answer: { type: 'choice', options: [tex`$28\times10^3$`,tex`$2.8\times10^3$`,tex`$2.8\times10^{15}$`,tex`$2.8\times10^4$`],correct: 3 },
          marks: 1, seconds: 45,
          solution: [
            tex`$(4\times7)\times10^{-6+9}=28\times10^3=2.8\times10^4$.`,
            tex`$(4\times7)\times10^{-6+9}=28\times10^3=2.8\times10^4$。最后把系数调至 $1$ 到 $10$ 之间且不含 $10$。`,
          ],
          retry: ['Multiply the coefficients, add the signed indices, then normalise.', '系数相乘，带符号指数相加，再调整成标准形式。'],
          optionRetry: [
            ['The value matches. A standard-form coefficient must be less than 10.', '数值相等。标准形式的系数必须小于 10。'],
            ['Reducing 28 to 2.8 requires increasing the index by one.', '把 28 改成 2.8 时，指数要增加一。'],
            ['Add the signed indices. One index is negative.', '相加时保留两个指数的正负号。'],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-1-align-standard-form-sum',
          number: 20,
          skill: ['Align powers of ten before adding', '统一十的指数后相加'],
          prompt: tex`Which is $3.02\times10^5+8\times10^3$ in standard form?`,
          answer: { type: 'choice', options: [tex`$3.10\times10^5$`,tex`$11.02\times10^5$`,tex`$3.82\times10^5$`,tex`$3.10\times10^8$`],correct: 0 },
          marks: 1, seconds: 45,
          solution: [
            tex`$8\times10^3=0.08\times10^5$, so the sum is $(3.02+0.08)\times10^5=3.10\times10^5$.`,
            tex`$8\times10^3=0.08\times10^5$，所以和为 $(3.02+0.08)\times10^5=3.10\times10^5$。`,
          ],
          retry: ['Rewrite the second number as a multiple of $10^5$.', '先把第二个数改写为 $10^5$ 的倍数。'],
          optionRetry: [
            null,
            ['The powers of ten must match before the coefficients are added.', '把指数统一后才能相加系数。'],
            ['$10^3$ is one hundredth of $10^5$.', '$10^3$ 是 $10^5$ 的百分之一。'],
            ['Indices add when multiplying powers, not when adding the original numbers.', '指数相加用于幂的乘法。这里是两数相加。'],
          ],
        },
        {
          id: 'ig0580-foundation-1-standard-form-quotient-coefficient',
          number: 21,
          skill: ['Find the coefficient in standard form', '求标准形式的系数'],
          prompt: tex`$\dfrac{6.4\times10^8}{8\times10^{-3}}=A\times10^{10}$. Find $A$.`,
          answer: { type: 'exact', expected: '8' },
          marks: 2, seconds: 80,
          solution: [
            tex`$\dfrac{6.4\times10^8}{8\times10^{-3}}=0.8\times10^{8-(-3)}=0.8\times10^{11}=8\times10^{10}$. Hence $A=8$.`,
            tex`$\dfrac{6.4\times10^8}{8\times10^{-3}}=0.8\times10^{8-(-3)}=0.8\times10^{11}=8\times10^{10}$。所以 $A=8$。`,
          ],
          retry: ['Divide the coefficients and subtract the signed denominator index.', '将系数相除，分子指数减去带符号的分母指数。'],
        },
      ],
    },
    {
      id: 'estimation-and-calculator',
      title: ['Estimation and calculator accuracy', '估算与计算器精度'],
      notePage: 4,
      questions: [
        {
          id: 'ig0580-foundation-1-choose-one-sf-estimate',
          number: 22,
          skill: ['Round before estimating', '先取近似值再估算'],
          prompt: tex`By rounding each number to one significant figure, choose an estimate for $\dfrac{39.8\times0.602}{2.01}$.`,
          answer: { type: 'choice', options: ['$1.2$','$24$','$12$','$120$'],correct: 2 },
          marks: 1, seconds: 45,
          solution: [
            tex`$\dfrac{39.8\times0.602}{2.01}\approx\dfrac{40\times0.6}{2}=12$.`,
            tex`$\dfrac{39.8\times0.602}{2.01}\approx\dfrac{40\times0.6}{2}=12$。`,
          ],
          retry: ['Use the first nonzero digit to identify one significant figure.', '从首个非零数字开始数有效数字。'],
          optionRetry: [
            ['$0.602$ rounds to $0.6$ to one significant figure.', '$0.602$ 保留一位有效数字为 $0.6$。'],
            ['Divide by the rounded denominator after multiplying the numerator.', '分子相乘后还要除以约数。'],
            null,
            ['$0.602$ is less than $1$, even after rounding.', '$0.602$ 取近似值后依然小于 $1$。'],
          ],
        },
        {
          id: 'ig0580-foundation-1-calculator-round-final-step',
          number: 23,
          skill: ['Keep intermediate precision', '保留中间结果的精度'],
          prompt: tex`A calculator shows $\sqrt{20}\approx4.472135955$. Which value should you use next to find $12\sqrt{20}$ correct to three significant figures?`,
          answer: { type: 'choice', options: ['$4.47$','$4.5$','4','The unrounded value'],correct: 3 },
          marks: 1, seconds: 45,
          solution: [
            tex`Use $\sqrt{20}$ or the value retained by the calculator. $12\sqrt{20}\approx53.6656$, which rounds to $53.7$.`,
            tex`使用 $\sqrt{20}$ 或计算器保存的原值。$12\sqrt{20}\approx53.6656$，最终取 $53.7$。`,
          ],
          retry: ['Keep full precision until the final answer.', '保留中间精度，在最后一步取近似值。'],
          optionRetry: [
            ['Multiplying 12 by 4.47 gives 53.64, which rounds to 53.6. Keep more figures before multiplying.', '12 乘 4.47 得 53.64，舍入后为 53.6。相乘之前要保留更多位数。'],
            ['Rounding the square root to two figures loses more precision.', '开方后只保留两位有效数字会丢掉更多精度。'],
            ['A whole-number value would shift the final product significantly.', '中途取整数会使最后的乘积产生较大偏差。'],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-1-lower-bound-of-ratio',
          number: 24,
          skill: ['Choose bounds in a quotient', '确定商的上下界取法'],
          prompt: 'A distance is $72$ km, correct to the nearest kilometre. The time is $2.4$ h, correct to the nearest tenth of an hour. Find the lower bound for the average speed. Enter the exact number of kilometres per hour.',
          answer: { type: 'exact', expected: '1430/49' },
          marks: 3, seconds: 115,
          solution: [
            tex`The lower distance bound is $71.5$, and the upper time bound is $2.45$.
$\dfrac{71.5}{2.45}=\dfrac{1430}{49}$. The time is strictly below $2.45$ h, so the speed exceeds the lower bound of $\dfrac{1430}{49}\,\mathrm{km}\,\mathrm{h}^{-1}$.`,
            tex`距离下界为 $71.5$，时间上界为 $2.45$。
$\dfrac{71.5}{2.45}=\dfrac{1430}{49}$。实际用时严格小于 $2.45$ 小时，所以速率大于下界 $\dfrac{1430}{49}\,\mathrm{km}\,\mathrm{h}^{-1}$。`,
          ],
          retry: ['For a positive quotient, select the lowest numerator and the highest denominator.', '正数相除时，要让商尽可能小，分子取下界、分母取上界。'],
        },
      ],
    },
    {
      id: 'rates-time-and-money',
      title: ['Rates, time and money', '率、时间与货币'],
      notePage: 5,
      questions: [
        {
          id: 'ig0580-foundation-1-convert-time-after-midnight',
          number: 25,
          skill: ['Calculate a time across midnight', '计算跨午夜的时刻'],
          prompt: 'A lab timer starts at $22{:}55$. It rings $2$ hours and $35$ minutes later. At what time does it ring?',
          answer: { type: 'choice', options: ['$00{:}90$','$01{:}30$','$00{:}30$','$01{:}20$'],correct: 1 },
          marks: 1, seconds: 45,
          solution: [
            '$22{:}55+2$ hours gives $00{:}55$ the next day. Add $35$ minutes to get $01{:}30$.',
            '$22{:}55$ 加 $2$ 小时到次日 $00{:}55$。再加 $35$ 分钟，得到 $01{:}30$。',
          ],
          retry: ['Carry one hour for every 60 minutes.', '每满 60 分钟就进 1 小时。'],
          optionRetry: [
            ['A clock does not show 90 in the minutes position.', '分钟栏不会显示 90。'],
            null,
            ['Crossing the hour after midnight changes the hour to 01.', '跨过午夜后再满 60 分钟，小时变为 01。'],
            ['55 minutes plus 35 minutes gives 90, leaving 30 minutes after the carry.', '55 分加 35 分共 90 分，进位后余 30 分。'],
          ],
        },
        {
          id: 'ig0580-foundation-1-exchange-currency-direction',
          number: 26,
          skill: ['Choose the currency conversion operation', '判断换算货币时该乘还是除'],
          prompt: 'The exchange rate is €1 = 1.6 units. Which calculation converts 72 units to euros?',
          answer: { type: 'choice', options: [tex`$72\times1.6$`,'$72-1.6$',tex`$\dfrac{1.6}{72}$`,tex`$\dfrac{72}{1.6}$`],correct: 3 },
          marks: 1, seconds: 45,
          solution: [
            tex`Each euro accounts for $1.6$ units. $\dfrac{72}{1.6}=45$, so the amount is €45.`,
            tex`每欧元对应 $1.6$ 单位货币。$\dfrac{72}{1.6}=45$，所以是 45 欧元。`,
          ],
          retry: ['Ask how many groups of 1.6 fit in 72.', '要找 72 中包含多少组 1.6。'],
          optionRetry: [
            ['Multiplying by 1.6 converts euros into units.', '乘以 1.6 是把欧元换成该货币。'],
            ['The exchange rate is a factor between amounts.', '汇率是两种货币之间的换算倍数。'],
            ['Put the quantity being split in the numerator.', '被分成若干组的数放在分子。'],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-1-average-speed-including-stop',
          number: 27,
          skill: ['Find average speed including a stop', '求含停留时间的平均速率'],
          prompt: 'A cyclist travels $30$ km in $1$ hour, stops for $30$ minutes, then travels $18$ km in $30$ minutes. Find the average speed for the whole journey. Enter the number of kilometres per hour.',
          answer: { type: 'exact', expected: '24' },
          marks: 2, seconds: 80,
          solution: [
            tex`$\text{Total distance}=30+18=48\,\mathrm{km}$.
$\text{Total time}=1+0.5+0.5=2\,\mathrm h$.
$\text{Average speed}=\dfrac{48}{2}=24\,\mathrm{km}\,\mathrm h^{-1}$.`,
            tex`$d=30+18=48\,\mathrm{km}$。
$t=1+0.5+0.5=2\,\mathrm h$。
$v_{\mathrm{avg}}=\dfrac{48}{2}=24\,\mathrm{km}\,\mathrm h^{-1}$。`,
          ],
          retry: ['Include the stop when calculating the total elapsed time.', '求总用时时要包括停留时间。'],
        },
      ],
    },
    {
      id: 'finance-and-exponential-change',
      title: ['Finance and exponential change', '利息与指数变化'],
      notePage: 6,
      questions: [
        {
          id: 'ig0580-foundation-1-simple-interest-base',
          number: 28,
          skill: ['Choose the base for simple interest', '判断单利的计算基数'],
          prompt: tex`An account starts with £640 and pays $5\%$ simple interest each year. What is the interest earned in the second year?`,
          answer: { type: 'choice', options: ['£$33.60$','£$64$','£$32$','£$672$'],correct: 2 },
          marks: 1, seconds: 45,
          solution: [
            tex`Simple interest uses the original amount each year. $640\times0.05=32$, so the second-year interest is £32.`,
            tex`单利每年都按本金计算。$640\times0.05=32$，所以第二年的利息是 32 英镑。`,
          ],
          retry: ['Is this one year of interest, or all interest earned so far?', '区分第二年当年的利息和截至第二年的总利息。'],
          optionRetry: [
            ['This uses interest on the first year’s interest. Recheck the type of interest.', '这个答案把第一年的利息也计入了本金。先确认是单利还是复利。'],
            ['This is the total interest from both years.', '这是两年的利息总和。'],
            null,
            ['This includes the initial amount. The question asks for interest.', '这个数包含本金。题目问的是利息。'],
          ],
        },
        {
          id: 'ig0580-foundation-1-choose-depreciation-multiplier',
          number: 29,
          skill: ['Select a repeated decay multiplier', '选出连续折旧的倍率'],
          prompt: tex`Equipment loses $12\%$ of its value each year. Which expression gives its value after 3 years, starting from £900?`,
          answer: { type: 'choice', options: ['$900(0.88)^3$','$900(0.12)^3$','$900(1.12)^3$',tex`$900(1-3\times0.12)$`],correct: 0 },
          marks: 1, seconds: 45,
          solution: [
            tex`Each year $88\%$ of the previous value remains. The three successive multipliers give $900(0.88)^3$.`,
            tex`每年保留前一年价值的 $88\%$，连乘三次得到 $900(0.88)^3$。`,
          ],
          retry: ['Work out the percentage that remains after a single year.', '先求一年后保留的百分比。'],
          optionRetry: [
            null,
            ['12% is the part lost each year.', '12% 是每年损失的部分。'],
            ['A multiplier above 1 describes an increase.', '倍率大于 1 表示增加。'],
            ['The amount lost is based on the changing value each year.', '每年的损失额由那一年的现值决定。'],
          ],
        },
        {
          id: 'ig0580-foundation-1-compound-growth-final-amount',
          number: 30,
          skill: ['Calculate a compound amount', '计算复利后的总额'],
          prompt: tex`£1250 is invested at $4\%$ compound interest per year. Find the value after two years. Enter the number of pounds.`,
          answer: { type: 'exact', expected: '1352' },
          marks: 2, seconds: 80,
          solution: [
            tex`$\text{Annual multiplier}=1+0.04=1.04$.
$\text{Final value}=1250(1.04)^2=1352$, so the investment is worth £1352.`,
            tex`$m=1+0.04=1.04$。
$A=1250(1.04)^2=1352$，所以总额为 1352 英镑。`,
          ],
          retry: ['Multiply by 1.04 twice, once for each year.', '每年乘一次 1.04，两年共乘两次。'],
        },
      ],
    },
    {
      id: 'sets-and-venn-diagrams',
      title: ['Sets and Venn diagrams', '集合与韦恩图'],
      notePage: 7,
      questions: [
        {
          id: 'ig0580-foundation-1-element-or-subset',
          number: 31,
          skill: ['Distinguish an element from a subset', '区分元素与子集'],
          prompt: tex`Set $A=\{2,4,8\}$. Which statement is true?`,
          answer: { type: 'choice', options: [tex`$\{4\}\in A$`,tex`$4\notin A$`,tex`$\{4\}\subseteq A$`,tex`$\{3,4\}\subseteq A$`],correct: 2 },
          marks: 1, seconds: 45,
          solution: [
            tex`$4$ is an element of $A$, so the single-element set $\{4\}$ is a subset of $A$.`,
            tex`$4$ 是 $A$ 的元素，所以只包含 $4$ 的集合 $\{4\}$ 是 $A$ 的子集。`,
          ],
          retry: ['The braces turn 4 into a set containing one element.', '加花括号后表示一个只含 4 的集合。'],
          optionRetry: [
            [tex`The number $4$ is listed in $A$. The object $\{4\}$ is a set.`, tex`$A$ 中列出的是数 $4$。$\{4\}$ 是集合。`],
            ['$4$ is explicitly listed in $A$.', '$A$ 的元素列表包含 $4$。'],
            null,
            ['A subset must contain only elements of $A$. Check $3$.', '子集中的每个元素都要在 $A$ 中。检查 $3$。'],
          ],
        },
        {
          id: 'ig0580-foundation-1-complement-intersection-from-venn',
          number: 32,
          skill: ['Identify a region in a Venn diagram', '从韦恩图辨认指定区域'],
          prompt: tex`The Venn diagram gives the number of members in each region. Find $n(A'\cap B)$.`,
          answer: { type: 'choice', options: ['6','9','4','7'],correct: 3 },
          figure: {'type':'statistics-venn','events':['A','B'],'counts':[6,9,7,4]},
          marks: 1, seconds: 45,
          solution: [
            tex`$A'\cap B$ is inside $B$ and outside $A$. The $B$-only region contains $7$ members.`,
            tex`$A'\cap B$ 位于 $B$ 内、$A$ 外。只属于 $B$ 的区域有 $7$ 个元素。`,
          ],
          retry: ['Stay inside $B$ and exclude every part of $A$.', '先限定在 $B$ 内，再排除 $A$ 的部分。'],
          optionRetry: [
            ['This counts elements in $A$ only.', '这数的是只属于 $A$ 的元素。'],
            ['The overlap is excluded because its elements belong to A.', '交叠区域属于 A，需要排除。'],
            ['The outside region is not in B.', '外部区域不属于 B。'],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-1-three-set-exactly-two',
          number: 33,
          skill: ['Count exactly two memberships', '统计恰好属于两个集合的元素'],
          prompt: tex`$n(A\cap B)=8$, $n(A\cap C)=5$, $n(B\cap C)=6$ and $n(A\cap B\cap C)=3$. How many elements belong to exactly two of the sets?`,
          answer: { type: 'exact', expected: '10' },
          marks: 3, seconds: 115,
          solution: [
            tex`The three pair-only regions have $8-3=5$, $5-3=2$ and $6-3=3$ elements.
$5+2+3=10$.`,
            tex`三个只属于指定一对集合的区域分别有 $8-3=5$、$5-3=2$ 和 $6-3=3$ 个元素。
$5+2+3=10$。`,
          ],
          retry: ['Each stated pairwise intersection includes the centre shared by all three sets.', '题目给出的每个两两交集都包含三集合共有的中央区域。'],
        },
      ],
    },
  ],
}
