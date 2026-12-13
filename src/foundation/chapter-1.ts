import type { FoundationChapter } from './types.ts'

const tex = String.raw

export const chapter1: FoundationChapter = {
  number: 1,
  title: ['Quadratics', '二次函数与方程'],
  sections: [
    {
      id: 'factorisation',
      title: ['Solving by factorisation', '用因式分解解方程'],
      questions: [
        {
          id: 'p1-foundation-1-select-middle-term-split',
          number: 24,
          skill: ['Choose the split of the middle term', '选择合适的一次项拆分'],
          prompt: tex`Which split of $7x$ can be used to factorise $6x^2+7x+2$ by grouping?`,
          answer: {
            type: 'choice',
            options: [tex`$x+6x$`, tex`$2x+6x$`, tex`$3x+4x$`, tex`$-3x-4x$`],
            correct: 2,
          },
          marks: 1,
          seconds: 35,
          solution: [
            tex`The numbers must add to $7$ and multiply to $6(2)=12$. The pair $3$ and $4$ meets both conditions, giving $6x^2+3x+4x+2=(3x+2)(2x+1)$.`,
            tex`两个数之和须为 $7$，积须为 $6(2)=12$。$3$ 与 $4$ 同时满足两条件，所以 $6x^2+3x+4x+2=(3x+2)(2x+1)$。`,
          ],
          retry: [
            'Check the sum and product of the two coefficients. The product must equal the leading coefficient times the constant term.',
            '同时检查两个系数的和与积。积应等于首项系数乘以常数项。',
          ],
          optionRetry: [
            [tex`The sum is $7$, but $1(6)=6$ does not match $6(2)$.`, tex`和是 $7$，但 $1(6)=6$ 不等于 $6(2)$。`],
            [tex`The product is $12$, but $2x+6x=8x$, so the split changes the middle term.`, tex`积是 $12$，但 $2x+6x=8x$，这一拆分改变了一次项。`],
            null,
            [tex`These coefficients multiply to $12$, but their sum is $-7$. Keep the original sign of the middle term.`, tex`两个系数的积为 $12$，和却为 $-7$。应保留原来一次项的符号。`],
          ],
        },
        {
          id: 'p1-foundation-1-monic-roots',
          number: 1,
          skill: ['Find the two constants in a factorisation', '确定两个一次因式的常数项'],
          context: tex`$x^2-3x-18=(x+p)(x+q)$ for all real $x$.`,
          prompt: tex`Find $p$ and $q$.`,
          answer: {
            type: 'choice',
            options: [
              "$\\{3,6\\}$",
              "$\\{-3,6\\}$",
              "$\\{3,-6\\}$",
              "$\\{-3,-6\\}$",
            ],
            correct: 2,
          },
          marks: 2,
          seconds: 60,
          solution: [
            tex`Expanding gives $(x+p)(x+q)=x^2+(p+q)x+pq$. Thus $p+q=-3$ and $pq=-18$. The constants are $3$ and $-6$, giving $(x+3)(x-6)$.`,
            tex`展开得 $(x+p)(x+q)=x^2+(p+q)x+pq$。比较系数，得 $p+q=-3$、$pq=-18$。两个常数是 $3$ 和 $-6$，所以因式分解为 $(x+3)(x-6)$。`,
          ],
          retry: [
            tex`Check the sum and product of the two constants inside the brackets. They must add to $-3$ and multiply to $-18$.`,
            tex`检查括号内的两个常数之和与积。它们的和应是 $-3$，积应是 $-18$。`,
          ],
          optionRetry: [
            ["The product is negative. The two constants must have opposite signs.","常数项为负，两个数必须异号。"],
            ["The product is right, but the sum is $3$. Match the coefficient $-3$.","这对数的积正确，但和为 $3$。两数之和应为 $-3$。"],
            null,
            ["Two negative numbers multiply to a positive number. Check the sign of the original constant.","两个负数的积为正。检查原常数项的符号。"],
          ],
        },
        {
          id: 'p1-foundation-1-nonmonic-roots',
          number: 2,
          skill: ['Factorise a quadratic with leading coefficient greater than one', '分解首项系数大于 1 的二次式'],
          context: tex`$3x^2-x-10=(3x+p)(x+q)$ for all real $x$, where $p$ and $q$ are integers.`,
          prompt: tex`Find $p$ and $q$.`,
          answer: {
            type: 'ordered',
            labels: [['p in the first factor', '第一个因式中的 p'], ['q in the second factor', '第二个因式中的 q']],
            expected: ['5', '-2'],
          },
          marks: 2,
          seconds: 75,
          solution: [
            tex`The numbers $5$ and $-6$ have product $3(-10)=-30$ and sum $-1$. Split the middle term and group. $\begin{aligned}3x^2-x-10&=3x^2+5x-6x-10\\&=x(3x+5)-2(3x+5)\\&=(3x+5)(x-2)\end{aligned}$ Thus $p=5$ and $q=-2$.`,
            tex`$5$ 与 $-6$ 的积是 $3(-10)=-30$，和是 $-1$。拆分一次项后分组。$\begin{aligned}3x^2-x-10&=3x^2+5x-6x-10\\&=x(3x+5)-2(3x+5)\\&=(3x+5)(x-2)\end{aligned}$ 所以 $p=5$、$q=-2$。`,
          ],
          retry: [
            tex`Expanding the two factors gives middle coefficient $p+3q$ and constant $pq$. Check both against the original expression.`,
            tex`展开两个因式，一次项系数为 $p+3q$，常数项为 $pq$。把这两项都和原式对照。`,
          ],
        },
        {
          id: 'p1-foundation-1-zero-product-roots',
          number: 16,
          skill: ['Use the zero-product rule to find two roots', '用零乘积法则求两个根'],
          prompt: tex`Solve $(2x-7)(x+4)=0$.`,
          answer: { type: 'set', expected: ['7/2', '-4'] },
          marks: 2,
          seconds: 40,
          solution: [
            tex`At least one factor must be zero. From $2x-7=0$ we get $2x=7$, so $x=\dfrac72$. From $x+4=0$ we get $x=-4$. Hence $x=\dfrac72$ or $x=-4$.`,
            tex`乘积为零，至少一个因式为零。由 $2x-7=0$ 得 $2x=7$，所以 $x=\dfrac72$。由 $x+4=0$ 得 $x=-4$。所以 $x=\dfrac72$ 或 $x=-4$。`,
          ],
          retry: [
            tex`Set each bracket equal to zero. After finding $2x$, divide by $2$ to get the first root.`,
            tex`分别令两个因式等于零。求得 $2x$ 后，两边除以 $2$，得到第一个根。`,
          ],
        },
      ],
    },
    {
      id: 'completing-the-square',
      title: ['Completing the square and quadratic graphs', '配方法与二次函数图像'],
      questions: [
        {
          id: 'p1-foundation-1-outside-constant',
          number: 3,
          skill: ['Find the compensation constant outside the square', '求平方括号外的补偿常数'],
          prompt: tex`Find $q$ given that $x^2-14x+15=(x-7)^2+q$ for all real $x$.`,
          answer: {
            type: 'choice',
            options: [
              "$34$",
              "$-34$",
              "$15$",
              "$64$",
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`$\begin{aligned}x^2-14x+15&=x^2-14x+49-49+15\\&=(x-7)^2-34\end{aligned}$ Hence $q=-34$.`,
            tex`$\begin{aligned}x^2-14x+15&=x^2-14x+49-49+15\\&=(x-7)^2-34\end{aligned}$ 补上 $49$ 组成完全平方，再减去 $49$ 保持等式成立，所以 $q=-34$。`,
          ],
          retry: [
            tex`The square already contains the constant $49$. What must be added to $49$ to get the original constant $15$?`,
            tex`展开平方已得到常数项 $49$。想一想 $49$ 加上什么数才会等于原来的 $15$。`,
          ],
          optionRetry: [
            ["Subtract the constant already in the square from the original constant. Check the order.","用原常数减去平方项中已有的常数。检查相减的顺序。"],
            null,
            ["Keeping $15$ outside does not undo the $49$ introduced inside the square.","括号外只保留 $15$，就没抵消平方项补入的 $49$。"],
            ["Adding $49$ again increases the constant. Compensate by subtracting it.","再加 $49$ 会增加常数项。应减去补入的 $49$。"],
          ],
        },
        {
          id: 'p1-foundation-1-maximum-value',
          number: 4,
          skill: ['Read the maximum from completed square form', '从配方形式读出最大值'],
          prompt: tex`Find the maximum value of $11-3(x+5)^2$ for real $x$.`,
          answer: {
            type: 'choice',
            options: [
              "$-5$",
              "$0$",
              "$11$",
              "There is no maximum.",
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Since $(x+5)^2\ge 0$, the term $-3(x+5)^2$ is at most zero. It equals zero at $x=-5$, so the maximum value is $11$.`,
            tex`因为 $(x+5)^2$ 非负，$-3(x+5)^2$ 最大为零，在 $x=-5$ 时取到。因此原式的最大值是 $11$。`,
          ],
          retry: [
            tex`The coefficient of the square is negative. Set the squared term to zero, then find the value of the whole expression.`,
            tex`平方项前的系数为负。先令平方项为零，再求整个式子的值。`,
          ],
          optionRetry: [
            ["$-5$ is the input where the maximum occurs. Substitute it to find the output.","$-5$ 是取得最大值时的输入。把它代入式子求函数值。"],
            ["The square term becomes zero. Include the constant outside the square.","平方项变为零后，还要计入括号外的常数。"],
            null,
            ["The negative square term has an upper bound of zero. Can that bound be attained?","系数为负的平方项的上界是零。想一想能否取到这个值。"],
          ],
        },
        {
          id: 'p1-foundation-1-symmetry-from-roots',
          number: 5,
          skill: ['Find the axis of symmetry from two intercepts', '由两个横截距求对称轴'],
          context: tex`The axis of symmetry of $y=(x+4)(x-10)$ has equation $x=k$.`,
          prompt: tex`Find $k$.`,
          answer: {
            type: 'choice',
            options: [
              "$7$",
              "$-4$",
              "$-3$",
              "$3$",
            ],
            correct: 3,
          },
          marks: 1,
          seconds: 50,
          solution: [
            tex`Setting $y=0$ gives $x=-4$ or $x=10$. The axis of symmetry is halfway between these intercepts, so $k=\dfrac{-4+10}{2}=3$.`,
            tex`令 $y=0$，得两个交点的横坐标为 $-4$ 和 $10$。对称轴位于两者正中间，所以 $k=\dfrac{-4+10}{2}=3$。`,
          ],
          retry: [
            tex`Use the zeros of the two factors. Their average gives the axis, and half their difference only gives a distance.`,
            tex`找出两个因式的零点。它们的平均数是对称轴的横坐标，两者差的一半只是距离。`,
          ],
          optionRetry: [
            ["Half the gap is the distance from a root to the axis. Average the roots to locate the axis.","两根间距的一半是根到轴的距离。取两根的平均值来定位。"],
            ["$-4$ is one intercept. The axis lies halfway between the two intercepts.","$-4$ 是一个横截距。对称轴位于两个横截距的正中间。"],
            ["Solve each factor equation before averaging. Check the signs of the two roots.","先令两个因式分别为零，再求平均值。检查每个根的符号。"],
            null,
          ],
        },
        {
          id: 'p1-foundation-1-two-square-branches',
          number: 6,
          skill: ['Solve a quadratic already in completed square form', '解已化为配方形式的二次方程'],
          prompt: tex`Solve $3(x+4)^2=12$.`,
          answer: { type: 'set', expected: ['-6', '-2'] },
          marks: 2,
          seconds: 60,
          solution: [
            tex`$\begin{aligned}(x+4)^2&=4\\x+4&=\pm 2\\x&=-4\pm2\end{aligned}$ Thus $x=-6$ or $x=-2$.`,
            tex`$\begin{aligned}(x+4)^2&=4\\x+4&=\pm 2\\x&=-4\pm2\end{aligned}$ 解平方方程时保留正负两种情况，得到 $x=-6$ 或 $x=-2$。`,
          ],
          retry: [
            tex`Divide by $3$ before taking square roots. Two different numbers have square $4$.`,
            tex`先除以 $3$，再开平方。想一想哪两个不同的数平方后等于 $4$。`,
          ],
        },
        {
          id: 'p1-foundation-1-inside-square-constant',
          number: 17,
          skill: ['Find the constant inside a completed square', '求配方后平方括号内的常数'],
          context: tex`$x^2-16x+23=(x+p)^2+q$ for all real $x$.`,
          prompt: tex`Find $p$.`,
          answer: {
            type: 'choice',
            options: [
              "$8$",
              "$-16$",
              "$-8$",
              "$-4$",
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 35,
          solution: [
            tex`The coefficient of $x$ in $(x+p)^2$ is $2p$. Comparing the linear terms gives $2p=-16$, so $p=-8$.`,
            tex`$(x+p)^2$ 的一次项系数是 $2p$。比较一次项得 $2p=-16$，所以 $p=-8$。`,
          ],
          retry: [
            tex`Expand $(x+p)^2$. The linear coefficient is twice $p$, and it must be negative in this question.`,
            tex`展开 $(x+p)^2$。一次项系数是 $p$ 的两倍，在本题中应为负数。`,
          ],
          optionRetry: [
            ["The magnitude is right. The linear coefficient is negative, so $p$ must be negative.","绝对值正确。一次项系数是负数，所以 $p$ 应为负数。"],
            ["The coefficient of $x$ in $(x+p)^2$ is $2p$. Divide the given coefficient by two.","$(x+p)^2$ 的一次项系数为 $2p$。应将给定系数除以 $2$。"],
            null,
            ["Expansion gives two equal cross terms. Halve the given coefficient once.","展开后有两个相同的交叉项。一次项系数只需除以 $2$ 一次。"],
          ],
        },
        {
          id: 'p1-foundation-1-nonmonic-completed-square',
          number: 18,
          followUpId: 'p1-foundation-1-complete-square-negative-leading-coefficient',
          skill: ['Complete the square when the leading coefficient is not one', '对首项系数不为 1 的二次式配方'],
          prompt: tex`Write $3x^2+30x+7$ in the form $3(x+p)^2+q$.`,
          answer: {
            type: 'ordered',
            labels: [['p inside the square', '平方括号内的 p'], ['q outside the square', '平方括号外的 q']],
            expected: ['5', '-68'],
          },
          marks: 2,
          seconds: 65,
          solution: [
            tex`$\begin{aligned}3x^2+30x+7&=3(x^2+10x)+7\\&=3\big((x+5)^2-25\big)+7\\&=3(x+5)^2-68\end{aligned}$ The compensation is multiplied by $3$, so $p=5$ and $q=-68$.`,
            tex`$\begin{aligned}3x^2+30x+7&=3(x^2+10x)+7\\&=3\big((x+5)^2-25\big)+7\\&=3(x+5)^2-68\end{aligned}$ 括号内的补偿项也要乘以 $3$，所以 $p=5$、$q=-68$。`,
          ],
          retry: [
            tex`Factor out $3$ from the quadratic and linear terms first. When moving the compensating constant out of the brackets, multiply it by $3$.`,
            tex`先从二次项和一次项提取 $3$。把补偿项从括号中移出时，也要乘以 $3$。`,
          ],
        },
        {
          id: 'p1-foundation-1-complete-square-negative-leading-coefficient',
          number: 29,
          skill: ['Complete the square with a negative leading coefficient', '对首项系数为负的二次式配方'],
          prompt: tex`Write $-4x^2+12x-1$ in the form $-4(x+p)^2+q$.`,
          answer: {
            type: 'ordered',
            labels: [['p inside the square', '平方括号内的 p'], ['q outside the square', '平方括号外的 q']],
            expected: ['-3/2', '8'],
          },
          marks: 2,
          seconds: 70,
          solution: [
            tex`Factor out $-4$ from the first two terms.
$\begin{aligned}-4x^2+12x-1&=-4(x^2-3x)-1\\&=-4\bigl((x-\tfrac{3}{2})^2-\tfrac{9}{4}\bigr)-1\\&=-4(x-\tfrac{3}{2})^2+8.\end{aligned}$
The compensating term contributes $(-4)\left(-\frac{9}{4}\right)=9$, so $p=-\frac{3}{2}$ and $q=8$.`,
            tex`从前两项中提取 $-4$。
$\begin{aligned}-4x^2+12x-1&=-4(x^2-3x)-1\\&=-4\bigl((x-\tfrac{3}{2})^2-\tfrac{9}{4}\bigr)-1\\&=-4(x-\tfrac{3}{2})^2+8.\end{aligned}$
补偿项乘以外面的系数后为 $(-4)\left(-\frac{9}{4}\right)=9$，所以 $p=-\frac{3}{2}$，$q=8$。`,
          ],
          retry: [
            tex`After factoring out $-4$, halve the coefficient of $x$ inside the brackets. When you collect the constants, multiply the compensation by $-4$.`,
            tex`提取 $-4$ 后，将括号内一次项系数减半。合并常数时，括号内的补偿项也要乘以 $-4$。`,
          ],
        },
      ],
    },
    {
      id: 'quadratic-formula',
      title: ['Quadratic formula', '二次方程求根公式'],
      questions: [
        {
          id: 'p1-foundation-1-formula-exact-roots',
          number: 7,
          skill: ['Find both exact roots of a quadratic', '求二次方程的两个精确根'],
          prompt: tex`Solve $4x^2-4x-1=0$. Give both roots in exact form.`,
          answer: { type: 'set', expected: ['(1-sqrt(2))/2', '(1+sqrt(2))/2'] },
          marks: 2,
          seconds: 90,
          solution: [
            tex`$\begin{aligned}x&=\dfrac{4\pm\sqrt{(-4)^2-4(4)(-1)}}{2(4)}\\&=\dfrac{4\pm\sqrt{32}}{8}\\&=\dfrac{1\pm\sqrt2}{2}\end{aligned}$ Enter the two exact roots separately.`,
            tex`$\begin{aligned}x&=\dfrac{4\pm\sqrt{(-4)^2-4(4)(-1)}}{2(4)}\\&=\dfrac{4\pm\sqrt{32}}{8}\\&=\dfrac{1\pm\sqrt2}{2}\end{aligned}$ 把 $\pm$ 对应的两个精确值分别填入。`,
          ],
          retry: [
            tex`$b=-4$ and $c=-1$. Keep those signs when substituting into $b^2-4ac$, and divide the entire numerator by $2a$.`,
            tex`$b=-4$、$c=-1$。代入 $b^2-4ac$ 时保留原来的符号，并把整个分子除以 $2a$。`,
          ],
        },
        {
          id: 'p1-foundation-1-formula-substitution',
          number: 19,
          skill: ['Substitute the coefficients into the quadratic formula', '把系数代入二次方程求根公式'],
          context: tex`The quadratic formula gives the roots of $5x^2+3x-4=0$ in the form $x=\dfrac{p\pm\sqrt q}{10}$, before simplifying the fraction or square root.`,
          prompt: tex`Find $p$ and $q$.`,
          answer: {
            type: 'choice',
            options: [
              "$p=3,\\ q=89$",
              "$p=-3,\\ q=-71$",
              "$p=-3,\\ q=89$",
              "$p=-3,\\ q=80$",
            ],
            correct: 2,
          },
          marks: 2,
          seconds: 50,
          solution: [
            tex`Here $a=5$, $b=3$ and $c=-4$. The quadratic formula gives $p=-b=-3$ and $q=b^2-4ac=3^2-4(5)(-4)=89$.`,
            tex`本题 $a=5$、$b=3$、$c=-4$。求根公式给出 $p=-b=-3$，以及 $q=b^2-4ac=3^2-4(5)(-4)=89$。`,
          ],
          retry: [
            tex`The first part of the numerator is $-b$. The quantity under the square root is the discriminant. Keep the sign on $c=-4$.`,
            tex`分子第一项是 $-b$，根号内是判别式。代入时保留 $c=-4$ 的负号。`,
          ],
          optionRetry: [
            ["The numerator begins with $-b$. Reverse the sign of the linear coefficient.","分子以 $-b$ 开头，应把一次项系数变号。"],
            ["Here the constant is $-4$. The term $-4ac$ subtracts a negative product.","本题常数项为 $-4$。$-4ac$ 要减去一个负的乘积。"],
            null,
            ["$80$ is the contribution from $-4ac$. The radicand also includes $b^2$.","$80$ 是 $-4ac$ 的结果。根号内还要加上 $b^2$。"],
          ],
        },
      ],
    },
    {
      id: 'substitution-and-hidden-quadratics',
      title: ['Substitution and hidden quadratics', '代入法与隐含二次结构'],
      questions: [
        {
          id: 'p1-foundation-1-intersection-x-values',
          number: 8,
          skill: ['Find the x-coordinates where a line and quadratic meet', '求直线与抛物线交点的横坐标'],
          context: tex`A line $y=x+3$ meets the curve $y=x^2+4x-7$ at two points.`,
          prompt: tex`Find the $x$-coordinates of the points of intersection.`,
          answer: { type: 'set', expected: ['-5', '2'] },
          marks: 2,
          seconds: 75,
          solution: [
            tex`At an intersection, the line and curve have the same $y$-coordinate. $\begin{aligned}x^2+4x-7&=x+3\\x^2+3x-10&=0\\(x+5)(x-2)&=0\end{aligned}$ The $x$-coordinates are $-5$ and $2$.`,
            tex`交点处直线与曲线的纵坐标相同。$\begin{aligned}x^2+4x-7&=x+3\\x^2+3x-10&=0\\(x+5)(x-2)&=0\end{aligned}$ 所以交点的横坐标是 $-5$ 和 $2$。`,
          ],
          retry: [
            tex`Equate the two expressions for $y$. When moving $x+3$ to the left, subtract both of its terms.`,
            tex`令两个关于 $y$ 的表达式相等。把 $x+3$ 移到左边时，两个项都要减。`,
          ],
        },
        {
          id: 'p1-foundation-1-hidden-real-roots',
          number: 9,
          skill: ['Convert substitute values back to real roots', '将代换后的解还原为原方程的实根'],
          context: tex`The equation $x^4-7x^2-18=0$ becomes $(u-9)(u+2)=0$ when $u=x^2$.`,
          prompt: tex`Find all real values of $x$ that satisfy the original equation.`,
          answer: {
            type: 'choice',
            options: [
              "$x=-9\\text{ or }9$",
              "$x=-3\\text{ or }3$",
              "$x=3\\text{ only}$",
              "$x=\\pm3\\text{ or }x=\\pm\\sqrt{2}$",
            ],
            correct: 1,
          },
          marks: 2,
          seconds: 65,
          solution: [
            tex`The factorised equation gives $u=9$ or $u=-2$. Since $u=x^2\ge0$ for real $x$, only $u=9$ is valid. Then $x^2=9$, so $x=-3$ or $x=3$.`,
            tex`分解后的方程得到 $u=9$ 或 $u=-2$。实数的平方满足 $u=x^2\ge0$，因此只保留 $u=9$。由 $x^2=9$ 得 $x=-3$ 或 $x=3$。`,
          ],
          retry: [
            tex`The factor roots give values of $u$. Substitute $u=x^2$ and keep both real square-root branches when they exist.`,
            tex`由因式得出的是 $u$ 的值。换回 $u=x^2$；如果有两个实数平方根，两个都要保留。`,
          ],
          optionRetry: [
            ["The substitution gives $x^2=9$. Take square roots before giving values of $x$.","代回后是 $x^2=9$。开平方后才得到 $x$ 的值。"],
            null,
            ["Both $3$ and $-3$ square to $9$. Keep the negative solution as well.","$3$ 与 $-3$ 的平方都是 $9$。负根也应保留。"],
            ["$u=-2$ would make $x^2$ negative. That branch has no real solution.","$u=-2$ 意味着 $x^2$ 为负数。这一分支没有实数解。"],
          ],
        },
      ],
    },
    {
      id: 'quadratic-inequalities',
      title: ['Quadratic inequalities by sketching', '用图像解二次不等式'],
      questions: [
        {
          id: 'p1-foundation-1-upward-strict-interval',
          number: 10,
          skill: ['Solve a strict quadratic inequality by sketching', '画图解严格二次不等式'],
          prompt: tex`Solve $x^2-3x-10<0$.`,
          answer: {
            type: 'intervals',
            expected: [{ min: -2, max: 5, includeMin: false, includeMax: false }],
          },
          marks: 2,
          seconds: 75,
          solution: [
            tex`First set $x^2-3x-10=0$. Then $(x+2)(x-5)=0$, so the intercepts have $x=-2$ and $x=5$. Sketch $y=(x+2)(x-5)$ opening upwards. It is below the $x$-axis between the intercepts. Since the inequality is strict, the solution is $-2<x<5$.`,
            tex`先令 $x^2-3x-10=0$，即 $(x+2)(x-5)=0$，得到交点的横坐标 $-2$、$5$。画出开口向上的 $y=(x+2)(x-5)$。两交点之间图像在 $x$ 轴下方。严格小于零，端点不取，解集为 $-2<x<5$。`,
          ],
          retry: [
            tex`Find the intercepts by setting the expression equal to zero. Sketch the upward-opening parabola and look for the part strictly below the $x$-axis.`,
            tex`先令表达式等于零找交点，再画出开口向上的抛物线。找图像在 $x$ 轴下方的部分，检查端点是否取到。`,
          ],
          signGraph: { roots: [-2, 5], labels: ['−2', '5'], variable: 'x', quantity: 'y', region: 'inside' },
        },
        {
          id: 'p1-foundation-1-downward-inclusive-intervals',
          number: 11,
          skill: ['Solve a quadratic inequality with two included endpoints', '画图解含两个端点的二次不等式'],
          prompt: tex`Solve $-(x+3)(x-2)\le 0$.`,
          answer: {
            type: 'intervals',
            expected: [
              { min: null, max: -3, includeMin: false, includeMax: true },
              { min: 2, max: null, includeMin: true, includeMax: false },
            ],
          },
          marks: 2,
          seconds: 80,
          solution: [
            tex`First set $-(x+3)(x-2)=0$. The graph meets the $x$-axis at $x=-3$ and $x=2$. Sketch $y=-(x+3)(x-2)$ opening downwards. Its two outer branches are below the $x$-axis. Include both intercepts because equality is allowed. The solution is $x\le-3$ or $x\ge2$.`,
            tex`先令 $-(x+3)(x-2)=0$，得到交点横坐标 $-3$、$2$。画出开口向下的 $y=-(x+3)(x-2)$。两侧的分支在 $x$ 轴下方；由于允许等于零，两个端点都取到。解集为 $x\le-3$ 或 $x\ge2$。`,
          ],
          retry: [
            tex`Find the intercepts by setting the expression equal to zero. The coefficient of $x^2$ is negative, so sketch a downward-opening parabola and read where it is on or below the $x$-axis.`,
            tex`先令表达式等于零找交点。$x^2$ 项系数为负，画开口向下的抛物线，找在 $x$ 轴上或下方的部分。`,
          ],
          signGraph: {
            roots: [-3, 2],
            labels: ['−3', '2'],
            variable: 'x',
            quantity: 'y',
            region: 'outside',
            opensDown: true,
            includeRoots: true,
          },
        },
        {
          id: 'p1-foundation-1-read-inequality-from-graph',
          number: 20,
          skill: ['Read a strict solution set from a given graph', '从已给图像读出不含端点的解集'],
          context: tex`The sketch shows the quadratic graph $y=f(x)$.`,
          prompt: tex`Find the set of values of $x$ for which $f(x)>0$.`,
          figure: {
            type: 'quadratic-sign',
            graph: { roots: [-1, 4], labels: ['−1', '4'], variable: 'x', quantity: 'y', region: 'outside' },
          },
          answer: {
            type: 'choice',
            options: [
              "$-1<x<4$",
              "$x\\leq -1\\text{ or }x\\geq 4$",
              "$x<-1\\text{ or }x>4$",
              "$x>4$",
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The sketch shows $f(x)=0$ at $x=-1$ and $x=4$. The graph is above the $x$-axis on the two outer branches. The intercepts are excluded because $f(x)>0$ is strict, so $x<-1$ or $x>4$.`,
            tex`由图可知，$x=-1$ 和 $x=4$ 时 $f(x)=0$。图像的两侧分支在 $x$ 轴上方。由于 $f(x)>0$ 是严格不等式，两端点均不取，所以 $x<-1$ 或 $x>4$。`,
          ],
          retry: [
            tex`Read the two intercepts, then check which branches lie above the $x$-axis. At an intercept the function equals zero.`,
            tex`先读出两个交点，再看哪些分支在 $x$ 轴上方。交点处的函数值等于零。`,
          ],
          signGraph: { roots: [-1, 4], labels: ['−1', '4'], variable: 'x', quantity: 'y', region: 'outside' },
          optionRetry: [
            ["Between the roots the curve is below the axis. Positive values occur above it.","两根之间曲线在横轴下方。函数值为正时，曲线在横轴上方。"],
            ["At either intercept the function is zero. A strict inequality excludes both endpoints.","在两个横截点处函数值为零。严格不等式不包含端点。"],
            null,
            ["The branch to the left of the first intercept is above the axis as well.","第一个横截点左边的分支也在横轴上方。"],
          ],
        },
        {
          id: 'p1-foundation-1-intercepts-negative-leading-coefficient',
          number: 25,
          skill: ['Find the intercepts before sketching a quadratic', '画二次函数图像前求横截点'],
          prompt: tex`Find the $x$-coordinates of the points where $y=-2x^2+2x+12$ meets the $x$-axis.`,
          answer: { type: 'choice', options: [tex`$-3$ and $2$`, tex`$-2$ and $3$`, tex`$0$ and $1$`, tex`$-3$ and $-2$`], correct: 1 },
          marks: 1,
          seconds: 45,
          solution: [
            tex`On the $x$-axis, $y=0$, so $-2x^2+2x+12=0$.
Divide by $-2$ and factorise to obtain $x^2-x-6=(x+2)(x-3)=0$.
The intercepts have $x=-2$ and $x=3$.`,
            tex`横截点的纵坐标为零，所以 $-2x^2+2x+12=0$。
两边同除以 $-2$，再因式分解，得 $x^2-x-6=(x+2)(x-3)=0$。
横截点的横坐标为 $x=-2$ 和 $x=3$。`,
          ],
          retry: [
            tex`Set $y=0$ and divide every term by $-2$ before factorising.`,
            tex`先令 $y=0$，每一项都除以 $-2$，再因式分解。`,
          ],
          optionRetry: [
            [tex`After division by $-2$, the coefficient of $x$ is $-1$. Check the sign of the middle term in your factorisation.`,
              tex`除以 $-2$ 后，一次项系数为 $-1$。展开你的因式，检查中间项的符号。`],
            null,
            [tex`Keep the constant term $12$ when you set $y=0$. What does it become after division by $-2$?`,
              tex`令 $y=0$ 时保留常数项 $12$。它除以 $-2$ 后是多少？`],
            [tex`One factor is $x-3$. What value makes this factor zero?`,
              tex`其中一个因式是 $x-3$。$x$ 取什么值时这个因式为零？`],
          ],
        },
        {
          id: 'p1-foundation-1-downward-nonnegative-from-graph',
          number: 26,
          skill: ['Read a closed interval from a downward-opening graph', '从开口向下的图像读出含端点的区间'],
          context: tex`The sketch shows the quadratic graph $y=g(x)$.`,
          prompt: tex`Find the set of values of $x$ for which $g(x)\ge 0$.`,
          figure: {
            type: 'quadratic-sign',
            graph: { roots: [-4, 1], labels: ['−4', '1'], variable: 'x', quantity: 'y', region: 'inside', opensDown: true },
          },
          answer: {
            type: 'choice',
            options: [tex`$-4<x<1$`, tex`$x\le -4\text{ or }x\ge 1$`, tex`$-4\le x<1$`, tex`$-4\le x\le 1$`],
            correct: 3,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Read the intercepts where $g(x)=0$. They occur at $x=-4$ and $x=1$.
The curve is above the $x$-axis between the intercepts. The sign $\ge$ also includes both intercepts.
Therefore $-4\le x\le 1$.`,
            tex`先读出 $g(x)=0$ 的两个横截点，其横坐标为 $-4$ 和 $1$。
两交点之间的曲线在 $x$ 轴上方。由于允许等于零，两个端点都取到。
所以解集为 $-4\le x\le 1$。`,
          ],
          retry: [
            tex`Find the part of the curve on or above the $x$-axis and check both endpoints.`,
            tex`找出曲线在 $x$ 轴上或上方的部分，再检查两个端点。`,
          ],
          optionRetry: [
            [tex`Check the equality case. At each intercept the function is zero.`, tex`检查等号。两个横截点处函数值都等于零。`],
            [tex`Follow the two outer branches. Are they above or below the $x$-axis?`, tex`观察外侧两段曲线。它们在 $x$ 轴上方还是下方？`],
            [tex`Check $x=1$ on the sketch. What is the value of $g(1)$?`, tex`在图上检查 $x=1$。$g(1)$ 等于多少？`],
            null,
          ],
          signGraph: { roots: [-4, 1], labels: ['−4', '1'], variable: 'x', quantity: 'y', region: 'inside', opensDown: true, includeRoots: true },
        },
        {
          id: 'p1-foundation-1-inequality-fractional-endpoint',
          followUpId: 'p1-foundation-1-downward-inequality-fractional-endpoints',
          number: 27,
          skill: ['Solve a strict inequality with a fractional endpoint', '画图解含分数临界点的严格不等式'],
          prompt: tex`Solve $2x^2+5x<3$.`,
          answer: { type: 'intervals', expected: [{ min: -3, max: 0.5, includeMin: false, includeMax: false }] },
          marks: 2,
          seconds: 80,
          solution: [
            tex`Solve $2x^2+5x-3=0$ to find the intercepts of $y=2x^2+5x-3$.
Factorising gives $(2x-1)(x+3)=0$, so $x=-3$ or $x=\frac{1}{2}$.
Sketch the upward-opening parabola through these intercepts. It lies below the $x$-axis between them.
Both endpoints give equality, so the strict solution is $-3<x<\frac{1}{2}$.`,
            tex`先令 $2x^2+5x-3=0$，求 $y=2x^2+5x-3$ 的横截点。
因式分解得 $(2x-1)(x+3)=0$，所以 $x=-3$ 或 $x=\frac{1}{2}$。
过这两个交点画出开口向上的抛物线。两交点之间，曲线在 $x$ 轴下方。
两个端点都满足等式，严格不等式的解集为 $-3<x<\frac{1}{2}$。`,
          ],
          retry: [
            tex`Move the constant to the left, set the resulting quadratic equal to zero and sketch it. The solution is where the sketch is strictly below the $x$-axis.`,
            tex`把右边的常数移到左边，令所得二次式等于零，找出交点后画图。取图像严格在 $x$ 轴下方的区间。`,
          ],
          signGraph: { roots: [-3, 0.5], labels: ['−3', '1/2'], variable: 'x', quantity: 'y', region: 'inside' },
        },
        {
          id: 'p1-foundation-1-downward-inequality-fractional-endpoints',
          number: 28,
          skill: ['Solve a quadratic inequality with fractional endpoints', '画图解含分数端点的二次不等式'],
          prompt: tex`Solve $-8x^2+10x\le -3$.`,
          answer: {
            type: 'intervals',
            expected: [
              { min: null, max: -0.25, includeMin: false, includeMax: true },
              { min: 1.5, max: null, includeMin: true, includeMax: false },
            ],
          },
          marks: 2,
          seconds: 80,
          solution: [
            tex`Add $3$ to both sides. For $y=-8x^2+10x+3$, the inequality is $y\le 0$.
At an intercept, $-(4x+1)(2x-3)=0$, so $x=-\dfrac{1}{4}$ or $x=\dfrac{3}{2}$.
Sketch the downward-opening parabola. Its two outer branches lie below the $x$-axis.
Equality includes both intercepts, giving $x\le -\dfrac{1}{4}$ or $x\ge \dfrac{3}{2}$.`,
            tex`两边同加 $3$。令 $y=-8x^2+10x+3$，所求为 $y\le 0$。
在横截点处，$-(4x+1)(2x-3)=0$，所以 $x=-\dfrac{1}{4}$ 或 $x=\dfrac{3}{2}$。
画出开口向下的抛物线。两个横截点外侧的图像在 $x$ 轴下方。
等号允许取到两个端点，故 $x\le -\dfrac{1}{4}$ 或 $x\ge \dfrac{3}{2}$。`,
          ],
          retry: [
            tex`Move the constant to the left and find the two intercepts. Which parts of the downward-opening sketch are on or below the $x$-axis?`,
            tex`把常数移到左边，找出两个横截点。开口向下的图像在哪些区间位于 $x$ 轴上或下方？`,
          ],
          signGraph: { roots: [-0.25, 1.5], labels: ['−1/4', '3/2'], variable: 'x', quantity: 'y', region: 'outside', opensDown: true, includeRoots: true },
        },
      ],
    },
    {
      id: 'discriminant-and-tangency',
      title: ['Discriminant and tangency', '判别式与相切'],
      questions: [
        {
          id: 'p1-foundation-1-discriminant-value',
          number: 12,
          skill: ['Calculate the discriminant', '计算判别式'],
          prompt: tex`Find the discriminant of $3x^2-8x+7=0$.`,
          answer: {
            type: 'choice',
            options: [
              "$148$",
              "$-20$",
              "$20$",
              "$-92$",
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`$\Delta=b^2-4ac=(-8)^2-4(3)(7)=64-84=-20$.`,
            tex`$\Delta=b^2-4ac=(-8)^2-4(3)(7)=64-84=-20$。`,
          ],
          retry: [
            tex`Use $b=-8$. Square the whole number $-8$ before subtracting $4ac$.`,
            tex`把 $b=-8$ 整体平方，再减去 $4ac$。`,
          ],
          optionRetry: [
            ["The discriminant subtracts $4ac$. Check the operation between the terms.","判别式要减去 $4ac$。检查两项之间的运算符号。"],
            null,
            ["Use $b^2-4ac$ in that order. The larger quantity is being subtracted.","按 $b^2-4ac$ 的顺序相减。本题应减去较大的数。"],
            ["Square the entire signed coefficient $b=-8$ before subtracting $4ac$.","先把含负号的整个系数 $b=-8$ 平方，再减去 $4ac$。"],
          ],
        },
        {
          id: 'p1-foundation-1-zero-discriminant',
          number: 13,
          skill: ['Interpret a zero discriminant', '判断判别式为零时的根'],
          context: tex`A quadratic equation has discriminant $\Delta=0$.`,
          prompt: 'Which statement describes its real roots?',
          answer: {
            type: 'choice',
            options: [
              'There are no real roots.',
              'There are two distinct real roots.',
              'There is one repeated real root.',
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 35,
          solution: [
            tex`In $x=\dfrac{-b\pm\sqrt{\Delta}}{2a}$, adding zero and subtracting zero both give $x=-\dfrac{b}{2a}$. Thus there is one repeated real root.`,
            tex`在 $x=\dfrac{-b\pm\sqrt{\Delta}}{2a}$ 中，加零和减零都得到 $x=-\dfrac{b}{2a}$，所以有一个实数重根。`,
          ],
          retry: [
            tex`In the quadratic formula, compare the two values given by $+\sqrt0$ and $-\sqrt0$.`,
            tex`在求根公式中，比较 $+\sqrt0$ 与 $-\sqrt0$ 对应的两个结果。`,
          ],
          optionRetry: [
            ["No real roots corresponds to a negative discriminant. Zero has a real square root.","没有实根时判别式为负。判别式为零时，零的平方根仍是实数。"],
            ["The plus and minus formula values coincide when the square-root term is zero.","根号项为零时，加号和减号给出的结果重合。"],
            null,
          ],
        },
        {
          id: 'p1-foundation-1-tangent-parameter',
          number: 14,
          skill: ['Find a parameter by setting the discriminant to zero', '用判别式为零求相切参数'],
          context: tex`The line $y=2x+k$ is tangent to the curve $y=x^2+5$. Their intersection equation is $x^2-2x+5-k=0$.`,
          prompt: tex`Find $k$.`,
          answer: {
            type: 'choice',
            options: [
              "$5$",
              "$-4$",
              "$6$",
              "$4$",
            ],
            correct: 3,
          },
          marks: 2,
          seconds: 70,
          solution: [
            tex`At tangency the intersection equation has a repeated root, so $\Delta=0$. $\begin{aligned}(-2)^2-4(5-k)&=0\\4k-16&=0\\k&=4\end{aligned}$`,
            tex`相切时交点方程有重根，因此 $\Delta=0$。$\begin{aligned}(-2)^2-4(5-k)&=0\\4k-16&=0\\k&=4\end{aligned}$`,
          ],
          retry: [
            tex`Tangency requires exactly one real solution of the given quadratic. Its constant term is the whole expression $5-k$.`,
            tex`相切时，这个二次方程恰有一个实数解。代入判别式时，常数项是整个 $5-k$。`,
          ],
          optionRetry: [
            ["For tangency, set the discriminant to zero. The constant term need not be zero.","相切时应令判别式为零。常数项不一定为零。"],
            ["Keep the minus sign on $k$ in the term $5-k$ as you solve.","解方程时要保留 $5-k$ 中 $k$ 前的负号。"],
            ["The discriminant condition gives $4=4(5-k)$. The constant term must be positive one.","判别式条件给出 $4=4(5-k)$，因此常数项应为正一。"],
            null,
          ],
        },
        {
          id: 'p1-foundation-1-point-of-contact',
          number: 15,
          skill: ['Find a point of contact from its repeated x-coordinate', '用切点的横坐标求切点坐标'],
          context: tex`The line $y=4x-6$ is tangent to $y=x^2-2$. The repeated root of the intersection equation is $x=2$.`,
          prompt: 'Find the coordinates of the point of contact.',
          answer: { type: 'point', expected: [2, 2] },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Substitute $x=2$ into the curve to get $y=2^2-2=2$. The line gives the same $y=4(2)-6=2$. The point of contact is $(2,2)$.`,
            tex`将 $x=2$ 代入曲线得 $y=2^2-2=2$。代入直线同样得到 $y=4(2)-6=2$。所以切点是 $(2,2)$。`,
          ],
          retry: [
            tex`The repeated root already gives the $x$-coordinate. Substitute it into either of the original equations to get $y$.`,
            tex`重根已经给出切点的横坐标。把它代入任意一个原方程求纵坐标。`,
          ],
        },
      ],
    },
  ],
}
