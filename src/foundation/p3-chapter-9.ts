import type { FoundationChapter } from './types.ts'

const tex = String.raw

export const p3Chapter9: FoundationChapter = {
  number: 9,
  title: ['Vectors', '向量'],
  sections: [
    {
      id: 'position-and-displacement-vectors',
      title: ['Displacement vectors and position vectors', '位移向量与位置向量'],
      questions: [
        {
          id: 'p3-foundation-9-identify-position-vector',
          number: 1,
          skill: ['Identify a position vector by its start and end points', '根据起点和终点辨认位置向量'],
          context: tex`Let $O$ be the origin. The points $A$ and $B$ are distinct and neither is at $O$.`,
          prompt: tex`Which vector is the position vector of $B$?`,
          answer: {
            type: 'choice',
            options: [
              tex`$\overrightarrow{AB}$`,
              tex`$\overrightarrow{BO}$`,
              tex`$\overrightarrow{OB}$`,
              tex`$\overrightarrow{OA}$`,
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 25,
          solution: [
            tex`The position vector starts at the origin $O$ and ends at $B$. It is $\overrightarrow{OB}$.`,
            tex`点 $B$ 的位置向量从原点 $O$ 指向 $B$，所以是 $\overrightarrow{OB}$。`,
          ],
          retry: [
            tex`In $\overrightarrow{XY}$, the letters give the start $X$ and the end $Y$. Which two points are needed here?`,
            tex`$\overrightarrow{XY}$ 从 $X$ 指向 $Y$。这道题的位置向量应从哪里出发，指向哪里？`,
          ],
          optionRetry: [
            [tex`$\overrightarrow{AB}$ starts at $A$. A position vector starts at the origin.`,
              tex`$\overrightarrow{AB}$ 从 $A$ 出发。位置向量要从原点出发。`],
            [tex`$\overrightarrow{BO}$ points from $B$ to $O$. Check the order of the start and end points.`,
              tex`$\overrightarrow{BO}$ 从 $B$ 指向 $O$。请核对起点和终点的顺序。`],
            null,
            [tex`The start is correct. Check which point is at the tip of $\overrightarrow{OA}$.`,
              tex`起点正确。再看 $\overrightarrow{OA}$ 的箭头指向哪个点。`],
          ],
        },
        {
          id: 'p3-foundation-9-choose-displacement-subtraction',
          number: 2,
          skill: ['Choose the subtraction for a directed displacement', '根据位移方向确定相减顺序'],
          context: tex`The points $P$ and $Q$ have position vectors $\mathbf p$ and $\mathbf q$ respectively.`,
          prompt: tex`Which expression always gives $\overrightarrow{PQ}$?`,
          answer: {
            type: 'choice',
            options: [tex`$\mathbf q-\mathbf p$`, tex`$\mathbf p-\mathbf q$`, tex`$\mathbf p+\mathbf q$`, tex`$\mathbf q$`],
            correct: 0,
          },
          marks: 1,
          seconds: 30,
          solution: [
            tex`Going from $O$ to $P$ and then to $Q$ gives $\overrightarrow{OP}+\overrightarrow{PQ}=\overrightarrow{OQ}$.
Rearrange to obtain $\overrightarrow{PQ}=\mathbf q-\mathbf p$.`,
            tex`从 $O$ 经 $P$ 到 $Q$，有 $\overrightarrow{OP}+\overrightarrow{PQ}=\overrightarrow{OQ}$。
移项得 $\overrightarrow{PQ}=\mathbf q-\mathbf p$，即终点的位置向量减去起点的位置向量。`,
          ],
          retry: [
            tex`A displacement is the change in position. Decide which position belongs to the end point.`,
            tex`位移表示位置的变化。先确认哪个位置向量对应终点。`,
          ],
          optionRetry: [
            null,
            [tex`$\mathbf p-\mathbf q$ points from $Q$ to $P$. Reverse the order for $\overrightarrow{PQ}$.`,
              tex`$\mathbf p-\mathbf q$ 从 $Q$ 指向 $P$。求 $\overrightarrow{PQ}$ 时要交换相减顺序。`],
            [tex`Add the displacement from $P$ to $Q$ to $\mathbf p$ to reach $\mathbf q$. Rearrange that equation.`,
              tex`$\mathbf p$ 加上从 $P$ 到 $Q$ 的位移等于 $\mathbf q$。请对这个等式移项。`],
            [tex`$\mathbf q$ starts at $O$. The requested displacement starts at $P$.`,
              tex`$\mathbf q$ 从原点 $O$ 出发。本题所求的位移从 $P$ 出发。`],
          ],
        },
        {
          id: 'p3-foundation-9-calculate-displacement-column',
          followUpId: 'p3-foundation-9-displacement-endpoint-order',
          number: 3,
          skill: ['Calculate a three-dimensional displacement vector', '计算三维位移向量'],
          context: tex`The points $A$ and $B$ have coordinates $(3,-4,2)$ and $(-2,2,-1)$ respectively.`,
          prompt: tex`Find $\overrightarrow{AB}$ as a column vector.`,
          answer: { type: 'vector', expected: [-5, 6, -3] },
          marks: 2,
          seconds: 55,
          solution: [
            tex`Subtract the position vector of $A$ from the position vector of $B$.
$\overrightarrow{AB}=\overrightarrow{OB}-\overrightarrow{OA}$
$\overrightarrow{AB}=\begin{pmatrix}-2-3\\2-(-4)\\-1-2\end{pmatrix}=\begin{pmatrix}-5\\6\\-3\end{pmatrix}$.`,
            tex`用终点 $B$ 的位置向量减去起点 $A$ 的位置向量。
$\overrightarrow{AB}=\overrightarrow{OB}-\overrightarrow{OA}$
$\overrightarrow{AB}=\begin{pmatrix}-2-3\\2-(-4)\\-1-2\end{pmatrix}=\begin{pmatrix}-5\\6\\-3\end{pmatrix}$。`,
          ],
          retry: [
            tex`For each component, subtract the coordinate at $A$ from the corresponding coordinate at $B$. Keep the signs of the original coordinates.`,
            tex`每个分量都用 $B$ 的对应坐标减去 $A$ 的坐标。计算时保留原坐标的符号。`,
          ],
          componentRetry: [
            [tex`The $x$-coordinate changes from $3$ to $-2$. Subtract the start from the end.`,
              tex`$x$ 坐标从 $3$ 变为 $-2$。用终点坐标减起点坐标。`],
            [tex`The starting $y$-coordinate is $-4$. Keep that minus sign when you subtract it.`,
              tex`起点的 $y$ 坐标是 $-4$。减去这个数时，保留它本身的负号。`],
            [tex`The $z$-coordinate changes from $2$ to $-1$. Check the order of the subtraction.`,
              tex`$z$ 坐标从 $2$ 变为 $-1$。请核对相减顺序。`],
          ],
        },
        {
          id: 'p3-foundation-9-displacement-endpoint-order',
          number: 7,
          skill: ['Find a displacement from the specified starting point', '按指定起点求位移向量'],
          context: tex`The points $C$ and $D$ have coordinates $(4,-3,2)$ and $(-1,-3,6)$ respectively.`,
          prompt: tex`Find $\overrightarrow{DC}$ as a column vector.`,
          answer: { type: 'vector', expected: [5, 0, -4] },
          marks: 2,
          seconds: 55,
          solution: [
            tex`For this displacement, $D$ is the starting point and $C$ is the endpoint.
$\overrightarrow{DC}=\overrightarrow{OC}-\overrightarrow{OD}$.
$\overrightarrow{DC}=\begin{pmatrix}4-(-1)\\-3-(-3)\\2-6\end{pmatrix}=\begin{pmatrix}5\\0\\-4\end{pmatrix}$.
Both points have the same $y$-coordinate, so the $y$-component of the displacement is zero.`,
            tex`这段位移的起点是 $D$，终点是 $C$。
$\overrightarrow{DC}=\overrightarrow{OC}-\overrightarrow{OD}$。
$\overrightarrow{DC}=\begin{pmatrix}4-(-1)\\-3-(-3)\\2-6\end{pmatrix}=\begin{pmatrix}5\\0\\-4\end{pmatrix}$。
两点的 $y$ 坐标相同，所以位移的 $y$ 分量为零。`,
          ],
          retry: [
            tex`Read the arrow from $D$ to $C$. For each component, subtract the starting coordinate from the ending coordinate.`,
            tex`箭头从 $D$ 指向 $C$。每个分量都用终点坐标减起点坐标。`,
          ],
          componentRetry: [
            [tex`The starting $x$-coordinate is $-1$. Keep its minus sign when you subtract it.`,
              tex`起点的 $x$ 坐标是 $-1$。减去它时，保留它本身的负号。`],
            [tex`Compare the $y$-coordinates of $D$ and $C$. What is the change between two equal values?`,
              tex`比较 $D$ 和 $C$ 的 $y$ 坐标。两个相等的数之间有多少变化？`],
            [tex`In the $z$-direction you go from $6$ to $2$. Check the sign of the change.`,
              tex`在 $z$ 方向上，坐标从 $6$ 变为 $2$。检查变化量的符号。`],
          ],
        },
      ],
    },
    {
      // P3 Knowledge Notes, §9.3, PDF page 55.
      id: 'scalar-product-and-angles',
      title: ['Scalar product and angles', '数量积与夹角'],
      questions: [
        {
          id: 'p3-foundation-9-scalar-product-match-components',
          number: 9,
          skill: ['Calculate the scalar product using all three components', '用三个对应分量计算数量积'],
          context: tex`Let $\mathbf u=\begin{pmatrix}2\\-3\\1\end{pmatrix}$ and $\mathbf v=\begin{pmatrix}-1\\4\\5\end{pmatrix}$.`,
          prompt: tex`Find $\mathbf u\cdot\mathbf v$.`,
          answer: {
            type: 'choice',
            options: [tex`$15$`, tex`$-14$`, tex`$-9$`, tex`$-19$`],
            correct: 2,
          },
          marks: 1,
          seconds: 35,
          solution: [
            tex`Multiply each pair of corresponding components and add the products.
$\mathbf u\cdot\mathbf v=2(-1)+(-3)(4)+1(5)=-2-12+5=-9$.`,
            tex`把三组对应分量分别相乘，再把三个乘积相加。
$\mathbf u\cdot\mathbf v=2(-1)+(-3)(4)+1(5)=-2-12+5=-9$。`,
          ],
          retry: [
            tex`Keep the sign of each component. Include one product for each of the $x$, $y$ and $z$ directions.`,
            tex`保留每个分量的符号。$x$、$y$、$z$ 三个方向各有一个对应的乘积。`,
          ],
          optionRetry: [
            [tex`The product of the two $y$-components is $(-3)(4)$. Check its sign.`,
              tex`两个 $y$ 分量的乘积为 $(-3)(4)$。检查它的符号。`],
            [tex`You have used the $x$ and $y$ components. The two $z$-components also give a term.`,
              tex`已经用了 $x$ 和 $y$ 分量。两个 $z$ 分量相乘也会贡献一项。`],
            null,
            [tex`Both $z$-components are positive. Their product is added with a positive sign.`,
              tex`两个 $z$ 分量均为正，它们的乘积应作为正项加入。`],
          ],
        },
        {
          id: 'p3-foundation-9-vector-angle-versus-smaller-line-angle',
          number: 10,
          skill: ['Distinguish a vector angle from the smaller angle between two lines', '区分向量夹角与两直线的较小夹角'],
          context: tex`Two lines have non-zero direction vectors $\mathbf u$ and $\mathbf v$, where $\dfrac{\mathbf u\cdot\mathbf v}{\lVert\mathbf u\rVert\lVert\mathbf v\rVert}=-\dfrac{3}{5}$.`,
          prompt: 'Which statement describes the angle between the given vectors and the smaller angle between the lines?',
          answer: {
            type: 'choice',
            options: [
              'Both angles are obtuse.',
              'Both angles are acute.',
              'Both angles are right angles.',
              'The vector angle is obtuse and the smaller line angle is acute.',
            ],
            correct: 3,
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`For the given vectors, $\cos\theta=-\dfrac{3}{5}$, so $\theta$ is obtuse.
The opposite direction vector also describes the same line. The smaller line angle $\alpha$ has $\cos\alpha=\dfrac{3}{5}$, so it is acute.`,
            tex`对给定的两个向量，$\cos\theta=-\dfrac{3}{5}$，所以向量夹角 $\theta$ 为钝角。
反向后的方向向量仍可描述同一条直线。两直线的较小夹角 $\alpha$ 满足 $\cos\alpha=\dfrac{3}{5}$，所以它是锐角。`,
          ],
          retry: [
            tex`First use the sign of the given cosine. Then consider the angle formed by reversing one direction vector.`,
            tex`先根据给出的余弦符号判断向量夹角，再考虑将其中一个方向向量反向后得到的夹角。`,
          ],
          optionRetry: [
            [tex`Reversing one direction vector gives the supplementary angle. Compare that angle with the given obtuse angle.`,
              tex`将其中一个方向向量反向，就得到原夹角的补角。比较这个补角与原来的钝角。`],
            [tex`Keep the sign of the given cosine when finding the angle between the two specified vectors.`,
              tex`求给定的两个向量的夹角时，保留所给余弦值的符号。`],
            [tex`A right angle would have cosine zero. Check the value supplied in the question.`,
              tex`直角的余弦值为零。核对题目给出的余弦值。`],
            null,
          ],
        },
        {
          id: 'p3-foundation-9-perpendicular-vectors-unknown-component',
          number: 11,
          skill: ['Find a component using perpendicularity', '利用垂直条件求未知分量'],
          context: tex`The vectors $\mathbf u=\begin{pmatrix}3\\-2\\1\end{pmatrix}$ and $\mathbf v=\begin{pmatrix}2\\k\\-5\end{pmatrix}$ are perpendicular.`,
          prompt: tex`Find $k$.`,
          answer: { type: 'exact', expected: '1/2' },
          marks: 2,
          seconds: 55,
          solution: [
            tex`Perpendicular vectors have scalar product zero.
$\mathbf u\cdot\mathbf v=3(2)+(-2)k+1(-5)=1-2k$.
Set $1-2k=0$ to obtain $k=\dfrac{1}{2}$.`,
            tex`两向量垂直，所以它们的数量积为零。
$\mathbf u\cdot\mathbf v=3(2)+(-2)k+1(-5)=1-2k$。
令 $1-2k=0$，解得 $k=\dfrac{1}{2}$。`,
          ],
          retry: [
            tex`Set the sum of the three component products equal to zero. The $y$-component of $\mathbf u$ is $-2$.`,
            tex`把三个对应分量的乘积相加，再令和为零。注意 $\mathbf u$ 的 $y$ 分量为 $-2$。`,
          ],
        },
      ],
    },
    {
      id: 'vector-equation-of-a-line',
      title: ['Vector equation of a line', '直线的向量方程'],
      questions: [
        {
          id: 'p3-foundation-9-read-line-base-point',
          number: 4,
          skill: ['Read the point at zero parameter', '读出参数为零时的点'],
          context: tex`A line has equation $\mathbf r=\begin{pmatrix}-3\\2\\1\end{pmatrix}+t\begin{pmatrix}4\\-1\\3\end{pmatrix}$, where $t\in\mathbb R$.`,
          prompt: tex`What are the coordinates of the point on the line when $t=0$?`,
          answer: {
            type: 'choice',
            options: [tex`$(4,-1,3)$`, tex`$(0,0,0)$`, tex`$(1,1,4)$`, tex`$(-3,2,1)$`],
            correct: 3,
          },
          marks: 1,
          seconds: 30,
          solution: [
            tex`When $t=0$, the term $t\mathbf d$ is the zero vector. The position vector is $\begin{pmatrix}-3\\2\\1\end{pmatrix}$, so the point is $(-3,2,1)$.`,
            tex`当 $t=0$ 时，$t\mathbf d$ 是零向量。位置向量为 $\begin{pmatrix}-3\\2\\1\end{pmatrix}$，因此对应的点是 $(-3,2,1)$。`,
          ],
          retry: [
            tex`In $\mathbf r=\mathbf a+t\mathbf d$, the parameter multiplies the direction vector $\mathbf d$. Which vector remains at $t=0$?`,
            tex`在 $\mathbf r=\mathbf a+t\mathbf d$ 中，参数乘在方向向量 $\mathbf d$ 上。当 $t=0$ 时，还剩哪个向量？`,
          ],
          optionRetry: [
            [tex`These are the components of the direction vector. Evaluate the whole position vector at $t=0$.`,
              tex`这三个数是方向向量的分量。请在 $t=0$ 时求整个位置向量。`],
            [tex`The displacement from the base point is zero at $t=0$. The base point still has its own position vector.`,
              tex`当 $t=0$ 时，从基准点出发的位移为零，基准点仍有自己的位置向量。`],
            [tex`This point uses one copy of the direction vector. Substitute $t=0$ before adding.`,
              tex`这个点加了一倍的方向向量。相加前先代入 $t=0$。`],
            null,
          ],
        },
        {
          id: 'p3-foundation-9-check-one-line-parameter',
          number: 5,
          skill: ['Check whether all three coordinates use the same parameter', '检查三个坐标是否对应同一个参数'],
          context: tex`A line has equation $\mathbf r=\begin{pmatrix}2\\-1\\3\end{pmatrix}+t\begin{pmatrix}3\\2\\-1\end{pmatrix}$, where $t\in\mathbb R$.`,
          prompt: 'Which point lies on the line?',
          answer: {
            type: 'choice',
            options: [tex`$(8,3,0)$`, tex`$(5,3,1)$`, tex`$(8,3,1)$`, tex`$(8,1,1)$`],
            correct: 2,
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`The coordinate equations are $x=2+3t$, $y=-1+2t$ and $z=3-t$.
For $x=8$, the parameter is $t=2$. This gives $y=3$ and $z=1$.
The choice $(5,3,1)$ has $x=5$, which requires $t=1$ and gives $y=1$.
Only $(8,3,1)$ uses the same value of $t$ for all three coordinates.`,
            tex`三个坐标方程分别为 $x=2+3t$、$y=-1+2t$ 和 $z=3-t$。
若 $x=8$，解得 $t=2$。代入得到 $y=3$、$z=1$。
选项 $(5,3,1)$ 中的 $x=5$ 要求 $t=1$，此时 $y=1$。
只有 $(8,3,1)$ 的三个坐标可由同一个 $t$ 得到。`,
          ],
          retry: [
            tex`Use a coordinate equation to find $t$. Substitute that same value into the other two equations.`,
            tex`先用一个坐标方程求出 $t$，再把同一个值代入另外两个方程。`,
          ],
          optionRetry: [
            [tex`The first two coordinates agree. Substitute their value of $t$ into $z=3-t$.`,
              tex`前两个坐标一致。把它们对应的 $t$ 代入 $z=3-t$ 检查一下。`],
            [tex`The last two coordinates require $t=2$. Check whether $2+3t$ gives $5$ at that value.`,
              tex`后两个坐标要求 $t=2$。检查把它代入 $2+3t$ 后是否得到 $5$。`],
            null,
            [tex`Find $t$ using the first coordinate, then check $y=-1+2t$.`,
              tex`先用第一个坐标求 $t$，再检查 $y=-1+2t$。`],
          ],
        },
        {
          id: 'p3-foundation-9-evaluate-line-negative-parameter',
          followUpId: 'p3-foundation-9-evaluate-line-negative-parameter-all-components',
          number: 6,
          skill: ['Find the point for a negative parameter', '求负参数对应的点'],
          context: tex`A line has equation $\mathbf r=\begin{pmatrix}-3\\1\\5\end{pmatrix}+t\begin{pmatrix}2\\0\\-3\end{pmatrix}$, where $t\in\mathbb R$.`,
          prompt: tex`Find the coordinates of $P$ on this line when $t=-\tfrac{3}{2}$.`,
          answer: { type: 'point', expected: [-6, 1, 19 / 2] },
          marks: 2,
          seconds: 60,
          solution: [
            tex`Multiply the direction vector by $-\tfrac{3}{2}$. The negative parameter reverses the direction of the displacement relative to $\mathbf d$.
$t\mathbf d=-\tfrac{3}{2}\begin{pmatrix}2\\0\\-3\end{pmatrix}=\begin{pmatrix}-3\\0\\\tfrac{9}{2}\end{pmatrix}$.
$\overrightarrow{OP}=\begin{pmatrix}-3\\1\\5\end{pmatrix}+\begin{pmatrix}-3\\0\\\tfrac{9}{2}\end{pmatrix}=\begin{pmatrix}-6\\1\\\tfrac{19}{2}\end{pmatrix}$.
The point is $P=\left(-6,1,\tfrac{19}{2}\right)$.`,
            tex`把方向向量的每个分量乘以 $-\tfrac{3}{2}$。参数为负，所以位移方向与 $\mathbf d$ 相反。
$t\mathbf d=-\tfrac{3}{2}\begin{pmatrix}2\\0\\-3\end{pmatrix}=\begin{pmatrix}-3\\0\\\tfrac{9}{2}\end{pmatrix}$。
$\overrightarrow{OP}=\begin{pmatrix}-3\\1\\5\end{pmatrix}+\begin{pmatrix}-3\\0\\\tfrac{9}{2}\end{pmatrix}=\begin{pmatrix}-6\\1\\\tfrac{19}{2}\end{pmatrix}$。
所以点 $P$ 的坐标是 $\left(-6,1,\tfrac{19}{2}\right)$。`,
          ],
          retry: [
            tex`First multiply every direction component by $-\tfrac{3}{2}$. Then add the corresponding base-point coordinate.`,
            tex`先把方向向量的每个分量乘以 $-\tfrac{3}{2}$，再加上基准点的对应坐标。`,
          ],
          componentRetry: [
            [tex`For $x$, add the displacement $2t$ to the starting value $-3$.`,
              tex`求 $x$ 坐标时，把位移分量 $2t$ 加到初始值 $-3$ 上。`],
            [tex`The $y$-component of the direction vector is zero. What happens to the starting $y$-coordinate when you add $0t$?`,
              tex`方向向量的 $y$ 分量为零。初始 $y$ 坐标加上 $0t$ 后会怎样？`],
            [tex`The $z$-coordinate is $5-3t$. A negative $t$ makes the displacement $-3t$ positive.`,
              tex`$z$ 坐标为 $5-3t$。当 $t$ 为负数时，位移分量 $-3t$ 为正。`],
          ],
        },
        {
          id: 'p3-foundation-9-evaluate-line-negative-parameter-all-components',
          number: 8,
          skill: ['Find the coordinates for a negative parameter', '求负参数对应的点坐标'],
          context: tex`A line has equation $\mathbf r=\begin{pmatrix}4\\-3\\2\end{pmatrix}+t\begin{pmatrix}-2\\3\\4\end{pmatrix}$, where $t\in\mathbb R$.`,
          prompt: tex`Find the coordinates of $P$ on this line when $t=-\tfrac{5}{2}$.`,
          answer: { type: 'point', expected: [9, -21 / 2, -8] },
          marks: 2,
          seconds: 60,
          solution: [
            tex`Multiply each component of the direction vector by the same parameter.
$t\mathbf d=-\tfrac{5}{2}\begin{pmatrix}-2\\3\\4\end{pmatrix}=\begin{pmatrix}5\\-\tfrac{15}{2}\\-10\end{pmatrix}$.
Add this displacement to the starting position vector.
$\overrightarrow{OP}=\begin{pmatrix}4\\-3\\2\end{pmatrix}+\begin{pmatrix}5\\-\tfrac{15}{2}\\-10\end{pmatrix}=\begin{pmatrix}9\\-\tfrac{21}{2}\\-8\end{pmatrix}$.
Hence $P=\left(9,-\tfrac{21}{2},-8\right)$.`,
            tex`把方向向量的每个分量乘以同一个参数。
$t\mathbf d=-\tfrac{5}{2}\begin{pmatrix}-2\\3\\4\end{pmatrix}=\begin{pmatrix}5\\-\tfrac{15}{2}\\-10\end{pmatrix}$。
把求得的位移向量加到基准点的位置向量上。
$\overrightarrow{OP}=\begin{pmatrix}4\\-3\\2\end{pmatrix}+\begin{pmatrix}5\\-\tfrac{15}{2}\\-10\end{pmatrix}=\begin{pmatrix}9\\-\tfrac{21}{2}\\-8\end{pmatrix}$。
因此 $P=\left(9,-\tfrac{21}{2},-8\right)$。`,
          ],
          retry: [
            tex`Use $t=-\tfrac{5}{2}$ in each component of $t\mathbf d$. Then add the corresponding component of the starting position vector.`,
            tex`在 $t\mathbf d$ 的每个分量中代入 $t=-\tfrac{5}{2}$，然后加上基准点位置向量的对应分量。`,
          ],
          componentRetry: [
            [tex`For $x$, both the parameter and the direction component are negative. Check the sign of $-2t$ before adding $4$.`,
              tex`求 $x$ 坐标时，参数和方向分量都为负。先检查 $-2t$ 的符号，再加上 $4$。`],
            [tex`For $y$, add $3t$ to $-3$. Express both terms with the same denominator.`,
              tex`求 $y$ 坐标时，把 $3t$ 与 $-3$ 相加。先把两项通分。`],
            [tex`For $z$, substitute the same negative $t$ into $4t$ before adding the starting value $2$.`,
              tex`求 $z$ 坐标时，把同一个负参数代入 $4t$，再加上初始值 $2$。`],
          ],
        },
      ],
    },
  ],
}
