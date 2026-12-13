import type { FoundationChapter } from './types.ts'

const tex = String.raw

export const chapter2: FoundationChapter = {
  number: 2,
  title: ['Functions', '函数'],
  sections: [
    {
      id: 'functions-domain-and-range',
      title: ['Functions, domain and range', '函数、定义域与值域'],
      questions: [
        {
          id: 'p1-foundation-2-function-mapping',
          number: 1,
          skill: ['Identify a function from input-output pairs', '由输入输出对应关系识别函数'],
          context: tex`Each list shows ordered pairs $(\text{input},\text{output})$ for a relation with domain $\{1,2,3\}$.`,
          prompt: 'Which list defines a function?',
          answer: {
            type: 'choice',
            options: [
              tex`$\{(1,4),(2,4),(3,6)\}$`,
              tex`$\{(1,4),(1,6),(2,4),(3,6)\}$`,
              tex`$\{(1,4),(2,4),(2,6),(3,6)\}$`,
            ],
            correct: 0,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`In the first list every input has exactly one output. Both $1$ and $2$ can have output $4$. In the second list input $1$ has two outputs, and in the third list input $2$ has two outputs.`,
            tex`第一组中每个输入都恰有一个输出。输入 $1$ 和 $2$ 可以有同一个输出 $4$。第二组的输入 $1$ 对应两个输出，第三组的输入 $2$ 对应两个输出。`,
          ],
          retry: [
            'Compare the first coordinate of each pair. If the same input is paired with two different outputs, the relation fails the function rule.',
            '比较各数对的第一项。同一个输入若对应两个不同的输出，就不满足函数的定义。',
          ],
          optionRetry: [
            null,
            ["Input $1$ is paired with both $4$ and $6$. Each input must have a single output.","输入 $1$ 对应两个输出 $4$ 和 $6$。每个输入必须只有一个输出。"],
            ["Input $2$ is paired with two outputs. Different inputs may share an output.","输入 $2$ 对应两个输出。不同输入可以对应同一个输出。"],
          ],
        },
        {
          id: 'p1-foundation-2-square-root-domain',
          number: 2,
          skill: ['Find the real domain of a square-root function', '求根式函数的实数定义域'],
          prompt: tex`Find the domain of $f(x)=\sqrt{2x+6}$ for real inputs and outputs.`,
          answer: {
            type: 'choice',
            options: [
              "$x\\geq3$",
              "$x>-3$",
              "$x\\geq-3$",
              "$x\\leq-3$",
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 50,
          solution: [
            tex`Solve $2x+6=0$ to get $x=-3$. Sketch $y=2x+6$, a rising line that crosses the $x$-axis at $-3$. The radicand is non-negative on and to the right of this intercept, so the domain is $x\ge-3$.`,
            tex`先解 $2x+6=0$，得 $x=-3$。画出上升的直线 $y=2x+6$，它在 $x=-3$ 处与 $x$ 轴相交。交点及其右侧的根号内表达式非负，所以定义域是 $x\ge-3$。`,
          ],
          retry: [
            tex`Apply the square-root condition to the whole expression $2x+6$. Check whether the square root of zero exists.`,
            tex`对根号内的整个式子 $2x+6$ 使用根式有意义的条件。检查零的平方根是否存在。`,
          ],
          optionRetry: [
            ["Start with $2x+6\\geq0$. Subtract $6$ before dividing.","先列 $2x+6\\geq0$。除法前先减去 $6$。"],
            ["The square root of zero is defined. Include the endpoint where $2x+6=0$.","零的平方根有定义。包含使 $2x+6=0$ 的端点。"],
            null,
            ["Dividing by the positive number $2$ keeps the same inequality direction.","除以正数 $2$，不等号方向不变。"],
          ],
        },
        {
          id: 'p1-foundation-2-bounded-domain-range',
          number: 3,
          skill: ['Find the range on a restricted domain', '求限定定义域上的值域'],
          context: tex`The function $f$ is defined by $f(x)=x^2-5$ for $-2\le x\le1$.`,
          prompt: 'Find the range of $f$.',
          answer: {
            type: 'intervals',
            variable: 'y',
            expected: [{ min: -5, max: -1, includeMin: true, includeMax: true }],
          },
          marks: 2,
          seconds: 65,
          solution: [
            tex`The upward-opening parabola reaches its minimum at $x=0$, which lies in the given domain. Thus $f(0)=-5$. At the ends, $f(-2)=-1$ and $f(1)=-4$, so the maximum is $-1$. The curve covers all values in $-5\le y\le-1$.`,
            tex`抛物线开口向上，顶点的横坐标 $x=0$ 在给定定义域内，最小值为 $f(0)=-5$。端点处 $f(-2)=-1$、$f(1)=-4$，所以最大值为 $-1$。曲线取遍中间值，值域为 $-5\le y\le-1$。`,
          ],
          retry: [
            tex`Look at the graph on $-2\le x\le1$. Compare the function values at both endpoints and at the turning point if it lies in the domain.`,
            tex`只看 $-2\le x\le1$ 上的图像。比较两个端点的函数值，若顶点也在定义域内，再比较顶点的函数值。`,
          ],
        },
      ],
    },
    {
      id: 'one-to-one-and-inverse',
      title: ['One-to-one functions and inverses', '一一对应与反函数'],
      questions: [
        {
          id: 'p1-foundation-2-one-to-one-restriction',
          number: 4,
          skill: ['Choose a domain on which a quadratic is one-to-one', '选择使二次函数一一对应的定义域'],
          context: tex`A function is given by $f(x)=8-(x-4)^2$.`,
          prompt: 'On which domain is $f$ one-to-one?',
          answer: {
            type: 'choice',
            options: [
              tex`$x\le5$`,
              tex`$x\ge2$`,
              tex`$x\le4$`,
              tex`$x\in\mathbb R$`,
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`The vertex occurs at $x=4$. The branch $x\le4$ is strictly increasing and a horizontal line crosses this branch at most once. Each of the other domains contains both $3$ and $5$, with $f(3)=f(5)=7$.`,
            tex`顶点的横坐标为 $4$。$x\le4$ 上的左半支严格递增，每条水平线至多与这一支相交一次。其余定义域都包含 $3$ 和 $5$，而 $f(3)=f(5)=7$。`,
          ],
          retry: [
            tex`Sketch the downward-opening parabola and mark its vertex at $x=4$. Use the horizontal line test on each candidate domain.`,
            tex`画出开口向下的抛物线并标出顶点的横坐标 $4$，用水平线检验每个备选定义域。`,
          ],
          optionRetry: [
            ["This domain crosses the vertex at $x=4$. Compare the outputs at $3$ and $5$.","这段定义域跨过顶点横坐标 $x=4$。比较输入 $3$ 和 $5$ 时的输出。"],
            ["The restriction still includes points on both sides of the vertex, such as $3$ and $5$.","限制后的定义域仍包含顶点两侧的点，例如 $3$ 和 $5$。"],
            null,
            ["On the full parabola, inputs equally far from the vertex give equal outputs.","在完整的抛物线上，到对称轴距离相同的输入给出同一输出。"],
          ],
        },
        {
          id: 'p1-foundation-2-linear-inverse-rule',
          number: 5,
          skill: ['Find the formula for the inverse of a linear function', '求一次函数的反函数解析式'],
          context: tex`The function $f$ is defined by $f(x)=5-3x$ for $x\in\mathbb R$.`,
          prompt: tex`Find $f^{-1}(x)$ for $x\in\mathbb R$.`,
          answer: { type: 'expression', expected: '(5-x)/3' },
          marks: 2,
          seconds: 65,
          solution: [
            tex`Set $y=5-3x$ and solve for the input. $\begin{aligned}3x&=5-y\\x&=\dfrac{5-y}{3}\end{aligned}$ Renaming the inverse input gives $f^{-1}(x)=\dfrac{5-x}{3}$ for $x\in\mathbb R$.`,
            tex`令 $y=5-3x$，关于原函数的输入 $x$ 求解。$\begin{aligned}3x&=5-y\\x&=\dfrac{5-y}{3}\end{aligned}$ 将反函数的输入改记为 $x$，得 $f^{-1}(x)=\dfrac{5-x}{3}$，其中 $x\in\mathbb R$。`,
          ],
          retry: [
            tex`Rearrange $y=5-3x$ to make $x$ the subject. After subtracting $5$ from both sides, divide by $-3$.`,
            tex`把 $y=5-3x$ 变形，使 $x$ 单独位于等式的一边。两边减去 $5$ 后，再除以 $-3$。`,
          ],
        },
        {
          id: 'p1-foundation-2-inverse-left-branch',
          number: 6,
          skill: ['Choose the correct inverse branch at a stated input', '由原定义域选根并求指定的反函数值'],
          context: tex`The function $f$ is defined by $f(x)=(x-2)^2-3$ for $x\le2$.`,
          prompt: tex`Find $f^{-1}(13)$.`,
          answer: {
            type: 'choice',
            options: [
              "$6$",
              "$2-\\sqrt{13}$",
              "$-2$",
              "$2-\\sqrt{10}$",
            ],
            correct: 2,
          },
          marks: 2,
          seconds: 65,
          solution: [
            tex`Solve $f(x)=13$ on the given domain. $\begin{aligned}(x-2)^2-3&=13\\(x-2)^2&=16\\x&=2\pm4\end{aligned}$ Only $x=-2$ satisfies $x\le2$. Hence $f^{-1}(13)=-2$.`,
            tex`在给定定义域上解 $f(x)=13$。$\begin{aligned}(x-2)^2-3&=13\\(x-2)^2&=16\\x&=2\pm4\end{aligned}$ 只有 $x=-2$ 满足 $x\le2$，所以 $f^{-1}(13)=-2$。`,
          ],
          retry: [
            tex`Find the input of $f$ that produces output $13$. Compare both square-root branches with the given restriction $x\le2$.`,
            tex`求哪个输入经过 $f$ 得到输出 $13$。开平方后把两个候选值与条件 $x\le2$ 核对。`,
          ],
          optionRetry: [
            ["This solves $f(x)=13$, but lies outside the given domain $x\\leq2$.","它满足 $f(x)=13$，但不在限定的定义域 $x\\leq2$ 内。"],
            ["Add $3$ to isolate the square before taking a square root.","开平方前先加上 $3$，使平方项单独留在一边。"],
            null,
            ["Undoing the subtraction of $3$ requires adding it to $13$.","原式减了 $3$，还原时应在 $13$ 上加 $3$。"],
          ],
        },
        {
          id: 'p1-foundation-2-symbolic-inverse-branch',
          number: 16,
          skill: ['Choose the symbolic inverse on a restricted domain', '由原定义域选择反函数的根式分支'],
          context: tex`The function $f$ is defined by $f(x)=1+(x+3)^2$ for $x\le-3$. Its inverse has domain $x\ge1$.`,
          prompt: tex`Which expression gives $f^{-1}(x)$?`,
          answer: {
            type: 'choice',
            options: [
              tex`$-3+\sqrt{x-1}$`,
              tex`$3-\sqrt{x-1}$`,
              tex`$-3-\sqrt{x+1}$`,
              tex`$-3-\sqrt{x-1}$`,
            ],
            correct: 3,
          },
          marks: 1,
          seconds: 55,
          solution: [
            tex`If $y=1+(x+3)^2$, then $(x+3)^2=y-1$. Since $x\le-3$, the term $x+3$ is non-positive, so $x+3=-\sqrt{y-1}$. Therefore $f^{-1}(x)=-3-\sqrt{x-1}$ for $x\ge1$.`,
            tex`由 $y=1+(x+3)^2$ 得 $(x+3)^2=y-1$。因为原定义域是 $x\le-3$，所以 $x+3\le0$，应取 $x+3=-\sqrt{y-1}$。故 $f^{-1}(x)=-3-\sqrt{x-1}$，其中 $x\ge1$。`,
          ],
          retry: [
            tex`Rearrange to make $(x+3)^2$ the subject. In the original domain, decide whether $x+3$ is non-positive or non-negative.`,
            tex`先把 $(x+3)^2$ 单独移到等号一边，再判断 $x+3$ 在原定义域内应为非正还是非负。`,
          ],
          optionRetry: [
            ["For $x>1$ this branch gives outputs greater than $-3$. Inverse outputs must lie in the original domain.","$x>1$ 时这一分支会给出大于 $-3$ 的输出。反函数的输出必须在原函数的定义域内。"],
            ["Undo $x+3$ by subtracting $3$. Test the endpoint $x=1$.","还原 $x+3$ 时要减去 $3$。把端点 $x=1$ 代入检查。"],
            ["Undo the outside $+1$ before taking the square root. Test the endpoint $x=1$.","在开平方前先移去平方项外的 $+1$。把端点 $x=1$ 代入检查。"],
            null,
          ],
        },
        {
          id: 'p1-foundation-2-inverse-domain',
          number: 7,
          skill: ['Find the domain of an inverse from the original range', '由原函数的值域求反函数的定义域'],
          context: tex`The function $f$ is defined by $f(x)=(x+1)^2+4$ for $x\ge-1$.`,
          prompt: tex`Find the domain of $f^{-1}$.`,
          answer: {
            type: 'choice',
            options: [
              "$x\\geq-1$",
              "$x\\geq4$",
              "$x>4$",
              "$x\\leq4$",
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 55,
          solution: [
            tex`On $x\ge-1$, the square $(x+1)^2$ takes every non-negative value, including zero at $x=-1$. Thus the range of $f$ is $y\ge4$. Those outputs become the inputs of $f^{-1}$, so its domain is $x\ge4$.`,
            tex`在 $x\ge-1$ 上，$(x+1)^2$ 可以取到所有非负值，在 $x=-1$ 时取零。因此 $f$ 的值域为 $y\ge4$。这些输出是 $f^{-1}$ 的输入，故反函数的定义域为 $x\ge4$。`,
          ],
          retry: [
            tex`Find the smallest output of $f$ on the given branch. The inverse takes outputs of $f$ as its inputs.`,
            tex`先找原函数在给定分支上的最小输出。反函数的输入是原函数的输出。`,
          ],
          optionRetry: [
            ["This is the original domain. The inverse takes the original outputs as its inputs.","这是原函数的定义域。反函数的输入来自原函数的输出。"],
            null,
            ["The minimum value $4$ is attained at $x=-1$, so include that output.","原函数在 $x=-1$ 时能取到值 $4$，因此要包含该输出。"],
            ["The square is nonnegative, so the original outputs extend upwards from $4$.","平方项非负，所以原函数的输出由 $4$ 向上延伸。"],
          ],
        },
        {
          id: 'p1-foundation-2-inverse-graph-point',
          number: 8,
          skill: ['Find the corresponding point on an inverse graph', '求反函数图像上的对应点'],
          context: tex`The graph of a one-to-one function $y=f(x)$ contains the point $(-2,7)$.`,
          prompt: tex`Find the corresponding point on the graph of $y=f^{-1}(x)$.`,
          answer: { type: 'point', expected: [7, -2] },
          marks: 1,
          seconds: 35,
          solution: [
            tex`Because $f(-2)=7$, we have $f^{-1}(7)=-2$. The corresponding point is $(7,-2)$, the reflection of $(-2,7)$ in the line $y=x$.`,
            tex`因为 $f(-2)=7$，所以 $f^{-1}(7)=-2$。对应点是 $(7,-2)$，即 $(-2,7)$ 关于直线 $y=x$ 的对称点。`,
          ],
          retry: [
            tex`An output of $f$ becomes an input of $f^{-1}$. Reflect the point in $y=x$ to check the order of the coordinates.`,
            tex`$f$ 的输出变为 $f^{-1}$ 的输入。用关于直线 $y=x$ 的反射核对坐标顺序。`,
          ],
        },
      ],
    },
    {
      id: 'composite-functions',
      title: ['Composite functions', '复合函数'],
      questions: [
        {
          id: "p1-foundation-2-choose-inner-domain-condition",
          number: 21,
          skill: ["Choose the condition imposed on the inner function","辨认复合函数中内层函数须满足的条件"],
          context: "The function $f(t)=\\sqrt{t+3}$ has domain $t\\geq-3$. Let $g(x)=2x-1$ for real $x$.",
          prompt: "Which inequality gives exactly the values of $x$ for which $f(g(x))$ is defined?",
          answer: {
            type: "choice",
            options: ["$x+3\\geq0$","$2x-1\\leq-3$","$2x-1\\geq0$","$2x-1\\geq-3$"],
            correct: 3,
          },
          marks: 1,
          seconds: 40,
          solution: [
            "The input to $f$ must be at least $-3$. In the composition that input is $g(x)=2x-1$, giving $2x-1\\geq-3$.",
            "输入 $f$ 的值至少为 $-3$。在复合函数中，该输入是 $g(x)=2x-1$，所以 $2x-1\\geq-3$。",
          ],
          retry: [
            "Replace the input in the domain condition for $f$ with $g(x)$.",
            "用 $g(x)$ 替换 $f$ 的定义域条件中的输入。",
          ],
          optionRetry: [
            ["This tests $x$ directly in $f$. The input to $f$ is actually $g(x)$.","这是直接用 $x$ 检查 $f$ 的条件。实际输入 $f$ 的是 $g(x)$。"],
            ["The domain of $f$ extends from $-3$ upwards. Keep that inequality direction.","$f$ 的定义域从 $-3$ 向上延伸。保留不等号方向。"],
            ["The entire radicand must be nonnegative. The input to $f$ may itself be negative.","整个被开方数应为非负。输入 $f$ 的值本身可以为负。"],
            null,
          ],
        },
        {
          id: 'p1-foundation-2-composite-expression',
          number: 9,
          skill: ['Substitute the inner function into the outer function', '把内层函数代入外层函数'],
          context: tex`Let $f(x)=x^2-4$ and $g(x)=3x+1$, both defined for $x\in\mathbb R$.`,
          prompt: tex`Find $f(g(x))$ for $x\in\mathbb R$.`,
          answer: { type: 'expression', expected: '(3x+1)^2-4' },
          marks: 2,
          seconds: 55,
          solution: [
            tex`The input to $f$ is the complete expression $g(x)=3x+1$. Hence $f(g(x))=(3x+1)^2-4$, which also equals $9x^2+6x-3$.`,
            tex`外层函数 $f$ 的输入是完整的 $g(x)=3x+1$。所以 $f(g(x))=(3x+1)^2-4$，展开也可写成 $9x^2+6x-3$。`,
          ],
          retry: [
            tex`Evaluate $g$ first. Put all of $3x+1$ inside the square in the rule for $f$.`,
            tex`先计算内层的 $g$。在 $f$ 的平方项中，用括号括住整个 $3x+1$。`,
          ],
        },
        {
          id: 'p1-foundation-2-composite-domain',
          number: 10,
          skill: ['Intersect the two input conditions for a composite function', '取复合函数两个输入条件的交集'],
          context: tex`Let $f(x)=\sqrt{x-2}$ for $x\ge2$ and $g(x)=6-2x$ for $x\ge-1$.`,
          prompt: tex`Find the domain of $f(g(x))$.`,
          answer: {
            type: 'intervals',
            expected: [{ min: -1, max: 2, includeMin: true, includeMax: true }],
          },
          marks: 2,
          seconds: 80,
          solution: [
            tex`The inner function requires $x\ge-1$. The outer function needs $g(x)\ge2$. First solve $6-2x=2$, giving $x=2$. Sketch the decreasing line $y=6-2x$ and the horizontal line $y=2$. The decreasing line is on or above $y=2$ when $x\le2$. Both conditions hold for $-1\le x\le2$.`,
            tex`内层函数要求 $x\ge-1$，外层函数还要求 $g(x)\ge2$。先解 $6-2x=2$，得 $x=2$。画下降的直线 $y=6-2x$ 与水平线 $y=2$。当 $x\le2$ 时下降直线位于水平线上或上方，两个条件同时成立时 $-1\le x\le2$。`,
          ],
          retry: [
            tex`First keep the domain of $g$. Then check which of those inputs produce a value of $g(x)$ large enough for $f$.`,
            tex`先保留 $g$ 的定义域，再检查这些输入中哪些使 $g(x)$ 的取值符合 $f$ 的输入要求。`,
          ],
        },
        {
          id: 'p1-foundation-2-reversed-composite-expression',
          number: 17,
          skill: ['Form a composite function in the reverse order', '按相反顺序求复合函数'],
          context: tex`Let $f(x)=x^2-4$ and $g(x)=3x+1$, both defined for $x\in\mathbb R$.`,
          prompt: tex`Find $g(f(x))$ for $x\in\mathbb R$.`,
          answer: {
            type: 'choice',
            options: [
              "$(3x+1)^2-4$",
              "$3x^2-3$",
              "$3x^2-12$",
              "$3x^2-11$",
            ],
            correct: 3,
          },
          marks: 2,
          seconds: 50,
          solution: [
            tex`The outer function is $g$, so its input is the whole expression $x^2-4$. Then $g(f(x))=3(x^2-4)+1=3x^2-11$. In $f(g(x))$, it is $f$ that acts last.`,
            tex`外层函数是 $g$，所以它的输入是整个 $x^2-4$。因此 $g(f(x))=3(x^2-4)+1=3x^2-11$。在 $f(g(x))$ 中，最后作用的则是 $f$。`,
          ],
          retry: [
            tex`Here $f$ acts first. In the rule $g(x)=3x+1$, replace the input with $x^2-4$ in brackets.`,
            tex`本题先做 $f$。在 $g(x)=3x+1$ 中，用整个 $x^2-4$ 替换输入，并加上括号。`,
          ],
          optionRetry: [
            ["This is $f(g(x))$. For $g(f(x))$, substitute the rule for $f$ inside the rule for $g$.","这是 $f(g(x))$。求 $g(f(x))$ 时，应把 $f$ 的式子整体代入 $g$。"],
            ["The factor $3$ must multiply both terms of $x^2-4$.","系数 $3$ 要乘到 $x^2-4$ 的每一项。"],
            ["After multiplying the input by $3$, apply the final $+1$ in the rule for $g$.","整个输入乘以 $3$ 后，还要加上 $g$ 规则最后的 $1$。"],
            null,
          ],
        },
      ],
    },
    {
      id: 'graph-transformations',
      title: ['Graph transformations', '函数图像变换'],
      questions: [
        {
          id: 'p1-foundation-2-translation-column-vector',
          number: 11,
          skill: ['Write a translation as a column vector', '用列向量写出平移'],
          prompt: tex`Write the column vector for the translation taking $y=f(x)$ to $y=f(x-6)-2$.`,
          answer: { type: 'vector', expected: [6, -2] },
          marks: 2,
          seconds: 60,
          solution: [
            tex`For a point $(p,q)$ on $y=f(x)$, set $x-6=p$ to get $x=p+6$. The new height is $q-2$. The translation vector is $\begin{pmatrix}6\\-2\end{pmatrix}$.`,
            tex`设 $(p,q)$ 在 $y=f(x)$ 上。令 $x-6=p$，得 $x=p+6$；新的纵坐标为 $q-2$。平移向量为 $\begin{pmatrix}6\\-2\end{pmatrix}$。`,
          ],
          retry: [
            tex`Work out the changes separately. Match the old input to $x-6$ for the horizontal change, then compare $q-2$ with the old height $q$ for the vertical change.`,
            tex`分别判断两个方向的变化量。横向使 $x-6$ 等于原输入，竖向比较 $q-2$ 和原纵坐标 $q$。`,
          ],
          componentRetry: [
            [
              tex`For the top entry, solve $x-6=p$ to find how the new horizontal coordinate differs from $p$.`,
              tex`检查上方分量。由 $x-6=p$ 求出新横坐标，再与原横坐标 $p$ 比较。`,
            ],
            [
              tex`For the bottom entry, the output changes from $q$ to $q-2$. The graph moves down, so the vertical component is negative.`,
              tex`检查下方分量。输出由 $q$ 变为 $q-2$，图像向下平移，因此竖直分量为负。`,
            ],
          ],
        },
        {
          id: 'p1-foundation-2-reflection-axis',
          number: 12,
          skill: ['Identify the axis of a reflection inside the function', '识别函数内变号对应的反射轴'],
          prompt: tex`Which reflection takes $y=f(x)$ to $y=f(-x)$?`,
          answer: {
            type: 'choice',
            options: [
              tex`Reflection in the $x$-axis.`,
              tex`Reflection in the $y$-axis.`,
              tex`Reflection in the line $y=x$.`,
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`If $f(p)=q$, then $f(-(-p))=q$. Thus $(p,q)$ maps to $(-p,q)$, a reflection in the $y$-axis.`,
            tex`若 $f(p)=q$，则 $f(-(-p))=q$。所以 $(p,q)$ 变为 $(-p,q)$，即关于 $y$ 轴反射。`,
          ],
          retry: [
            tex`Changing the input sign changes the horizontal coordinate. Which axis stays fixed when the horizontal coordinate changes sign?`,
            tex`输入变号会改变横坐标的符号。想一想横坐标变号时，哪条轴上的点保持不动。`,
          ],
          optionRetry: [
            ["Reflection in the $x$-axis negates the output. In $f(-x)$ the input changes sign.","关于 $x$ 轴反射会改变输出的符号。$f(-x)$ 改变的是输入的符号。"],
            null,
            ["Reflection in $y=x$ swaps the input and output. This rule only negates the input.","关于 $y=x$ 反射会交换输入与输出。本题只改变输入的符号。"],
          ],
        },
        {
          id: 'p1-foundation-2-horizontal-stretch-factor',
          number: 13,
          skill: ['Find the factor of a stretch parallel to the x-axis', '求沿横轴方向伸缩的倍数'],
          prompt: tex`Find the scale factor of the stretch parallel to the $x$-axis taking $y=f(x)$ to $y=f(5x)$.`,
          answer: {
            type: 'choice',
            options: [
              "$5$",
              "$\\frac{1}{5}$",
              "$-\\frac{1}{5}$",
              "$1$",
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`An original input $p$ appears at the new coordinate $x$ satisfying $5x=p$. Hence $x=\dfrac{p}{5}$ and the scale factor parallel to the $x$-axis is $\dfrac15$.`,
            tex`原图上输入 $p$ 对应的新横坐标 $x$ 满足 $5x=p$。所以 $x=\dfrac{p}{5}$，沿 $x$ 轴方向的伸缩倍数为 $\dfrac15$。`,
          ],
          retry: [
            tex`Set the new input $5x$ equal to an original input $p$. See how $x$ compares with $p$.`,
            tex`让新的输入 $5x$ 等于原来的输入 $p$，再比较新横坐标 $x$ 与原横坐标 $p$。`,
          ],
          optionRetry: [
            ["For the same original input $a$, solve $5x=a$. The horizontal factor is reciprocal to the input multiplier.","要得到原来的输入 $a$，先解 $5x=a$。水平伸缩倍数是括号内乘数的倒数。"],
            null,
            ["The input multiplier is positive, so there is no horizontal reflection.","括号内乘数为正，所以没有发生水平反射。"],
            ["Multiplying the input by $5$ changes the horizontal position required for the same output.","输入乘以 $5$ 后，要在不同的横坐标上才能得到同样的输出。"],
          ],
        },
        {
          id: 'p1-foundation-2-vertical-stretch-point',
          number: 14,
          skill: ['Map a point under a vertical stretch', '求点在纵向伸缩后的坐标'],
          context: tex`The graph of $y=f(x)$ contains the point $(-2,3)$.`,
          prompt: tex`Find the corresponding point on $y=5f(x)$.`,
          answer: {
            type: 'choice',
            options: [
              "$(-10,3)$",
              "$(-10,15)$",
              "$(-2,15)$",
              "$(-2,8)$",
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The input is unchanged, so the new point still has $x=-2$. Its height is $5f(-2)=5(3)=15$. The corresponding point is $(-2,15)$.`,
            tex`函数的输入保持不变，所以新点的横坐标仍是 $-2$。纵坐标为 $5f(-2)=5(3)=15$，对应点是 $(-2,15)$。`,
          ],
          retry: [
            tex`The factor $5$ multiplies the output of $f$. Keep the input that already gives the known output $3$.`,
            tex`$5$ 乘在 $f$ 的输出上，保留原来能得到输出 $3$ 的输入。`,
          ],
          optionRetry: [
            ["The multiplier is outside $f$. Apply it to the vertical coordinate.","乘数在 $f$ 外面，应作用在纵坐标上。"],
            ["The new height is right. Keep the original horizontal coordinate because the input is unchanged.","新纵坐标正确。输入没变，所以保留原横坐标。"],
            null,
            ["$5f(x)$ multiplies the height by $5$. Adding $5$ would translate the graph.","$5f(x)$ 将纵坐标乘以 $5$。加 $5$ 表示平移。"],
          ],
        },
        {
          id: 'p1-foundation-2-choose-horizontal-translation-equation',
          number: 24,
          skill: ['Choose the equation for a horizontal translation', '由水平平移向量选择图像方程'],
          context: tex`The graph of $y=f(x)$ is translated by $\begin{pmatrix}-4\\0\end{pmatrix}$.`,
          prompt: 'Which equation represents the translated graph?',
          answer: {
            type: 'choice',
            options: [tex`$y=f(x-4)$`, tex`$y=f(x)+4$`, tex`$y=f(x+4)$`, tex`$y=f(x)-4$`],
            correct: 2,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`An original point $(p,f(p))$ moves to $(p-4,f(p))$. At the new point, $x=p-4$, so $p=x+4$. Substituting this original input gives $y=f(x+4)$.`,
            tex`原图上的点 $(p,f(p))$ 平移至 $(p-4,f(p))$。新横坐标满足 $x=p-4$，因此 $p=x+4$。代入原来的输入，得 $y=f(x+4)$。`,
          ],
          retry: [
            tex`Read the top entry as the change in horizontal position. If the old input is $p$, express it in terms of the new horizontal coordinate.`,
            tex`列向量上方分量表示横坐标的变化量。设原输入为 $p$，用新横坐标表示 $p$。`,
          ],
          optionRetry: [
            [tex`For this equation, solve $x-4=p$. Does the new horizontal coordinate lie to the left or to the right of $p$?`,
              tex`对这个方程，令 $x-4=p$。求出的新横坐标位于 $p$ 的左侧还是右侧？`],
            [tex`Adding $4$ outside $f$ raises the output. Which coordinate does the top entry of the translation vector change?`,
              tex`在 $f$ 外加 $4$ 会使纵坐标增加。平移向量的上方分量改变哪个坐标？`],
            null,
            [tex`Subtracting $4$ outside $f$ lowers the output. Check the bottom entry of the translation vector.`,
              tex`在 $f$ 外减 $4$ 会降低纵坐标。请核对列向量的下方分量。`],
          ],
        },
        {
          id: 'p1-foundation-2-reflection-output-axis',
          number: 25,
          skill: ['Identify the axis when the output changes sign', '识别函数输出变号对应的反射轴'],
          prompt: tex`Which transformation takes the graph of $y=f(x)$ to the graph of $y=-f(x)$?`,
          answer: {
            type: 'choice',
            options: [
              tex`Reflection in the $y$-axis.`,
              tex`Reflection in the $x$-axis.`,
              tex`Reflection in the line $y=x$.`,
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 35,
          solution: [
            tex`If $f(p)=q$, then $-f(p)=-q$. Thus $(p,q)$ maps to $(p,-q)$, so the graph is reflected in the $x$-axis.`,
            tex`若 $f(p)=q$，则 $-f(p)=-q$。所以 $(p,q)$ 变为 $(p,-q)$，图像关于 $x$ 轴反射。`,
          ],
          retry: [
            tex`Take a point $(p,q)$ on the original graph. Which of its coordinates changes sign if the minus sign is outside $f$?`,
            tex`取原图上的一点 $(p,q)$。负号在 $f$ 外面时，哪个坐标会变号？`,
          ],
          optionRetry: [
            [tex`A reflection in the $y$-axis changes the sign of the input. Decide which quantity the minus sign in $-f(x)$ acts on.`,
              tex`关于 $y$ 轴反射会改变输入的符号。判断 $-f(x)$ 中的负号作用在哪个量上。`],
            null,
            [tex`Reflection in $y=x$ exchanges the two coordinates. Check whether $-f(x)$ exchanges input and output.`,
              tex`关于 $y=x$ 反射会交换两个坐标。请判断 $-f(x)$ 是否交换了输入与输出。`],
          ],
        },
        {
          id: 'p1-foundation-2-horizontal-stretch-point',
          number: 26,
          followUpId: 'p1-foundation-2-horizontal-stretch-fractional-input-factor',
          skill: ['Find the corresponding point after a horizontal stretch', '求点在水平伸缩后的坐标'],
          context: tex`The point $(-7,6)$ lies on $y=f(x)$.`,
          prompt: tex`Find the corresponding point on $y=f(4x)$.`,
          answer: { type: 'point', expected: [-7 / 4, 6] },
          marks: 2,
          seconds: 55,
          solution: [
            tex`The input to $f$ must still be $-7$, so $\begin{aligned}4x&=-7\\x&=-\dfrac{7}{4}.\end{aligned}$ Then $y=f(-7)=6$. The corresponding point is $\left(-\dfrac{7}{4},6\right)$.`,
            tex`输入 $f$ 的值仍须为 $-7$，所以 $\begin{aligned}4x&=-7\\x&=-\dfrac{7}{4}.\end{aligned}$ 此时 $y=f(-7)=6$，对应点为 $\left(-\dfrac{7}{4},6\right)$。`,
          ],
          retry: [
            tex`Match the new input $4x$ to the known input of $f$. Then use the known output at that input.`,
            tex`先让新的函数输入 $4x$ 等于 $f$ 的已知输入，再用该输入对应的已知输出。`,
          ],
          componentRetry: [
            [tex`Set $4x=-7$. Which operation isolates $x$?`, tex`令 $4x=-7$，想一想用什么运算可解出 $x$。`],
            [tex`The factor $4$ acts on the input. What output does $f$ give at that same input?`,
              tex`$4$ 乘在输入上。把括号内的量配成原输入后，$f$ 的输出是多少？`],
          ],
        },
        {
          id: 'p1-foundation-2-horizontal-stretch-fractional-input-factor',
          number: 27,
          skill: ['Map a point when the input factor is less than one', '求输入系数小于 1 时的对应点'],
          context: tex`The point $(3,-4)$ lies on the graph of $y=f(x)$.`,
          prompt: tex`Find the corresponding point on $y=f\left(\frac{2}{3}x\right)$.`,
          answer: { type: 'point', expected: [4.5, -4] },
          marks: 2,
          seconds: 55,
          solution: [
            tex`Match the new input to the original value: $\frac{2}{3}x=3$.
Multiplying by $\frac{3}{2}$ gives $x=\frac{9}{2}$.
The output is still $f(3)=-4$, so the point is $\left(\frac{9}{2},-4\right)$.`,
            tex`让新图像的函数输入等于原来的值：$\frac{2}{3}x=3$。
两边同乘 $\frac{3}{2}$，得 $x=\frac{9}{2}$。
输出仍为 $f(3)=-4$，所以对应点是 $\left(\frac{9}{2},-4\right)$。`,
          ],
          retry: [
            tex`Set the entire input $\frac{2}{3}x$ equal to $3$ before solving for the new horizontal coordinate.`,
            tex`先把整个输入 $\frac{2}{3}x$ 与 $3$ 相等，再解出新的横坐标。`,
          ],
          componentRetry: [
            [tex`Solve $\frac{2}{3}x=3$ for $x$. Check which reciprocal isolates $x$.`,
              tex`从 $\frac{2}{3}x=3$ 解出 $x$。检查应乘哪个倒数。`],
            [tex`The factor acts inside $f$. Once the input equals $3$, read the output from the original point.`,
              tex`系数作用在 $f$ 的输入上。输入等于 $3$ 时，从原来给出的点读出函数值。`],
          ],
        },
      ],
    },
    {
      id: 'graph-transformations-review',
      title: ['Consolidation · Combined graph transformations', '巩固 · 组合图像变换'],
      questions: [
        {
          id: "p1-foundation-2-choose-reflected-translated-height",
          number: 23,
          skill: ["Apply the outside operations to a graph height","用函数外的运算变换纵坐标"],
          context: "The graph of $y=f(x)$ contains $(2,5)$.",
          prompt: "What is the corresponding vertical coordinate on $y=-3f(x)+2$?",
          answer: {
            type: "choice",
            options: ["$-13$","$-17$","$17$","$-9$"],
            correct: 0,
          },
          marks: 1,
          seconds: 40,
          solution: [
            "The original height is $5$. The new height is $-3(5)+2=-13$.",
            "原纵坐标为 $5$，新纵坐标为 $-3(5)+2=-13$。",
          ],
          retry: [
            "Use the original height as the value of $f$. Multiply before adding.",
            "将原纵坐标视为 $f$ 的值，先乘再加。",
          ],
          optionRetry: [
            null,
            ["After multiplying, the graph is shifted up by $2$. Check the final sign.","乘法后图像向上平移 $2$。检查最后一步的符号。"],
            ["The negative factor reflects the graph as well as stretching it. Do that before adding $2$.","负乘数使图像既伸缩又反射。完成这一步后再加 $2$。"],
            ["Multiply the original height by $-3$. Subtracting $3$ represents a translation.","应把原纵坐标乘以 $-3$。减 $3$ 则是平移。"],
          ],
        },
        {
          id: "p1-foundation-2-choose-combined-input-equation",
          number: 22,
          skill: ["Identify the equation for a transformed input","辨认变换后横坐标满足的方程"],
          context: "The graph of $y=f(x)$ contains $(3,1)$. Consider the graph of $y=f(2(x-1))$.",
          prompt: "Which equation gives the horizontal coordinate $x$ of the corresponding point?",
          answer: {
            type: "choice",
            options: ["$2(x-1)=1$","$2x-1=3$","$2(x-1)=3$","$\\dfrac{x-1}{2}=3$"],
            correct: 2,
          },
          marks: 1,
          seconds: 40,
          solution: [
            "The input to $f$ at the corresponding point is still $3$, so $2(x-1)=3$.",
            "对应点输入 $f$ 的值仍为 $3$，因此 $2(x-1)=3$。",
          ],
          retry: [
            "Set the whole expression inside $f$ equal to the original horizontal coordinate.",
            "令 $f$ 括号内的整个式子等于原横坐标。",
          ],
          optionRetry: [
            ["Match the input to the original horizontal coordinate. The height $1$ is an output.","输入应与原横坐标相同。原纵坐标 $1$ 是输出。"],
            ["Keep the brackets. The factor $2$ multiplies all of $x-1$.","保留括号。系数 $2$ 乘的是整个 $x-1$。"],
            null,
            ["Read the actual input in $f(2(x-1))$ and equate it to $3$ before rearranging.","读出 $f(2(x-1))$ 中的实际输入，先令它等于 $3$，再移项。"],
          ],
        },
        {
          id: 'p1-foundation-2-combined-point-map',
          number: 15,
          skill: ['Map a point under combined graph transformations', '求点在组合图像变换后的坐标'],
          context: tex`The graph of $y=f(x)$ contains the point $(6,-4)$.`,
          prompt: tex`Find the corresponding point on $y=-2f(-3(x+2))-1$.`,
          answer: { type: 'point', expected: [-4, 7] },
          marks: 2,
          seconds: 75,
          solution: [
            tex`Keep the original input $6$ by solving $\begin{aligned}-3(x+2)&=6\\x+2&=-2\\x&=-4\end{aligned}$ The outside operations act on the original output $-4$, giving $y=-2(-4)-1=7$. The point is $(-4,7)$.`,
            tex`要保留原来的输入 $6$，解 $\begin{aligned}-3(x+2)&=6\\x+2&=-2\\x&=-4\end{aligned}$。函数外的运算作用在原来的输出 $-4$ 上，所以 $y=-2(-4)-1=7$。新坐标为 $(-4,7)$。`,
          ],
          retry: [
            tex`The whole input $-3(x+2)$ must equal $6$. For the new height, multiply the original output $-4$ by $-2$ before subtracting $1$.`,
            tex`整个输入 $-3(x+2)$ 要等于 $6$。算新纵坐标时，先把原来输出 $-4$ 乘以 $-2$，再减去 $1$。`,
          ],
        },
      ],
    },
  ],
}
