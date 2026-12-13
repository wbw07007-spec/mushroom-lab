import type { FoundationChapter } from './types.ts'

const tex = String.raw

export const ig0580Chapter7: FoundationChapter = {
  number: 7,
  title: ['Transformations and vectors', '图形变换与向量'],
  sections: [
    {
      id: 'translations-reflections-and-rotations',
      title: ['Translations, reflections and rotations', '平移、反射与旋转'],
      notePage: 1,
      questions: [
        {
          id: 'ig0580-foundation-7-read-translation-vector',
          number: 1,
          skill: ['Read the column vector of a translation from a grid', '从坐标网格读取平移列向量'],
          prompt: tex`$A$ is translated to $A'$. Write down the translation vector.`,
          figure: {
            type: 'coordinate-grid', xBounds: [-5, 4], yBounds: [-3, 4],
            points: [{ x: -3, y: 2, label: 'A' }, { x: 1, y: -1, label: 'A′' }],
          },
          answer: { type: 'choice', correct: 2, options: [
            tex`$\begin{pmatrix}-4\\3\end{pmatrix}$`, tex`$\begin{pmatrix}-3\\4\end{pmatrix}$`,
            tex`$\begin{pmatrix}4\\-3\end{pmatrix}$`, tex`$\begin{pmatrix}1\\-1\end{pmatrix}$`,
          ] },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Read $A=(-3,2)$ and $A'=(1,-1)$.
The translation is $\overrightarrow{AA'}=\begin{pmatrix}1-(-3)\\-1-2\end{pmatrix}=\begin{pmatrix}4\\-3\end{pmatrix}$.`,
            tex`读得 $A=(-3,2)$、$A'=(1,-1)$。
平移向量为 $\overrightarrow{AA'}=\begin{pmatrix}1-(-3)\\-1-2\end{pmatrix}=\begin{pmatrix}4\\-3\end{pmatrix}$。`,
          ],
          retry: ['Subtract the starting coordinates from the image coordinates. Put the horizontal change on top.', '用像点的坐标减去平移前点的坐标。把水平变化量写在列向量上方。'],
          optionRetry: [
            [tex`This moves from $A'$ back to $A$. Start at $A$ and move towards $A'$.`, tex`这是从 $A'$ 返回 $A$ 的位移。应从 $A$ 出发，移向 $A'$。`],
            ['Save the horizontal change for the top entry and the vertical change for the bottom one.', '水平变化量写在上方，竖直变化量写在下方。'],
            null,
            [tex`These are the coordinates of $A'$. Subtract the coordinates of $A$ to find the translation.`, tex`这是 $A'$ 的坐标。减去 $A$ 的坐标才得到平移量。`],
          ],
        },
        {
          id: 'ig0580-foundation-7-describe-a-reflection',
          number: 2,
          skill: ['Identify a reflection and its mirror line from a grid', '从坐标图辨认反射并确定反射轴'],
          prompt: tex`Describe fully the single transformation that maps triangle $ABC$ onto triangle $A'B'C'$.`,
          figure: {
            type: 'coordinate-grid', xBounds: [-5, 5], yBounds: [-5, 5],
            points: [
              { x: -4, y: 2, label: 'A' }, { x: -2, y: 2, label: 'B' }, { x: -2, y: 4, label: 'C' },
              { x: 2, y: -4, label: 'A′' }, { x: 2, y: -2, label: 'B′' }, { x: 4, y: -2, label: 'C′' },
            ],
            segments: [
              [[-4, 2], [-2, 2]], [[-2, 2], [-2, 4]], [[-2, 4], [-4, 2]],
              [[2, -4], [2, -2]], [[2, -2], [4, -2]], [[4, -2], [2, -4]],
            ],
          },
          answer: { type: 'choice', correct: 1, options: [
            tex`Reflection in $y=-x$.`, tex`Reflection in $y=x$.`,
            tex`Rotation $90^\circ$ clockwise about the origin.`,
            tex`Translation by $\begin{pmatrix}6\\-6\end{pmatrix}$.`,
          ] },
          marks: 1,
          seconds: 55,
          solution: [
            tex`The corresponding points are $(-4,2)\mapsto(2,-4)$, $(-2,2)\mapsto(2,-2)$ and $(-2,4)\mapsto(4,-2)$.
Each image has the two coordinates exchanged. This is reflection in the line $y=x$.`,
            tex`对应点为 $(-4,2)\mapsto(2,-4)$、$(-2,2)\mapsto(2,-2)$ 和 $(-2,4)\mapsto(4,-2)$。
每个点的横、纵坐标互换。这是关于直线 $y=x$ 的反射。`,
          ],
          retry: ['Compare both coordinates of each point with the coordinates of its image.', '逐一比较各点与其像点的横、纵坐标。'],
          optionRetry: [
            [tex`Reflection in $y=-x$ exchanges the coordinates and changes both signs. Compare that rule with $A'$.`, tex`关于 $y=-x$ 反射会互换两个坐标并同时变号。用这一规律检查 $A'$。`],
            null,
            [tex`A clockwise quarter-turn about the origin sends $(x,y)$ to $(y,-x)$. Check the sign of the image’s second coordinate.`, tex`绕原点顺时针旋转四分之一圈会把 $(x,y)$ 变成 $(y,-x)$。检查像点第二个坐标的符号。`],
            [tex`This moves $A$ to $A'$. A translation must also move $B$ to $B'$ by the same vector.`, tex`这个向量能把 $A$ 移到 $A'$。平移还需要用同一个向量把 $B$ 移到 $B'$。`],
          ],
        },
        {
          id: 'ig0580-foundation-7-rotate-about-given-centre',
          number: 3,
          skill: ['Find an image after a quarter-turn about a non-origin centre', '求绕非原点中心旋转四分之一圈后的像'],
          prompt: tex`Rotate $P$ through $90^\circ$ anticlockwise about $C$. Find the coordinates of the image $P'$.`,
          figure: {
            type: 'coordinate-grid', xBounds: [-4, 5], yBounds: [-4, 4],
            points: [{ x: 1, y: -1, label: 'C' }, { x: 4, y: 1, label: 'P' }],
          },
          solutionFigure: {
            type: 'coordinate-grid', xBounds: [-4, 5], yBounds: [-4, 4],
            points: [{ x: 1, y: -1, label: 'C' }, { x: 4, y: 1, label: 'P' }, { x: -1, y: 2, label: 'P′' }],
            guides: [[[1, -1], [4, 1]], [[1, -1], [-1, 2]]],
          },
          answer: { type: 'point', expected: [-1, 2] },
          marks: 2,
          seconds: 75,
          solution: [
            tex`Read $C=(1,-1)$ and $P=(4,1)$. The vector from the centre is $\overrightarrow{CP}=\begin{pmatrix}3\\2\end{pmatrix}$.
A $90^\circ$ anticlockwise turn sends this vector to $\begin{pmatrix}-2\\3\end{pmatrix}$.
Starting at $C$ gives $P'=(1-2,-1+3)=(-1,2)$.`,
            tex`读得 $C=(1,-1)$、$P=(4,1)$。从旋转中心出发的向量为 $\overrightarrow{CP}=\begin{pmatrix}3\\2\end{pmatrix}$。
逆时针旋转 $90^\circ$ 后，该向量变为 $\begin{pmatrix}-2\\3\end{pmatrix}$。
从 $C$ 出发加上新的位移，得到 $P'=(1-2,-1+3)=(-1,2)$。`,
          ],
          retry: [tex`Rotate the displacement from $C$ to $P$. Then add the new displacement to the coordinates of $C$.`, tex`先旋转从 $C$ 指向 $P$ 的位移，再把新位移加到 $C$ 的坐标上。`],
        },
      ],
    },
    {
      id: 'enlargements-and-composite-transformations',
      title: ['Enlargements and composite transformations', '位似变换与复合变换'],
      notePage: 1,
      questions: [
        {
          id: 'ig0580-foundation-7-read-negative-scale-factor',
          number: 4,
          skill: ['Find a signed enlargement scale factor from a grid', '从坐标图求带符号的位似比'],
          prompt: tex`An enlargement with centre $H$ maps $P$ to $P'$. Find the scale factor.`,
          figure: {
            type: 'coordinate-grid', xBounds: [-5, 4], yBounds: [-4, 4],
            points: [{ x: 0, y: 1, label: 'H' }, { x: 2, y: 3, label: 'P' }, { x: -4, y: -3, label: 'P′' }],
            guides: [[[-4, -3], [2, 3]]],
          },
          answer: { type: 'choice', correct: 3, options: [
            tex`$2$`, tex`$-\dfrac12$`, tex`$\dfrac12$`, tex`$-2$`,
          ] },
          marks: 1,
          seconds: 45,
          solution: [
            tex`From $H$ to $P$ the horizontal and vertical changes are both $2$.
From $H$ to $P'$ they are both $-4$, so $\overrightarrow{HP'}=-2\overrightarrow{HP}$. The scale factor is $-2$.`,
            tex`从 $H$ 到 $P$，横、纵坐标各增加 $2$。
从 $H$ 到 $P'$，横、纵坐标各减少 $4$，所以 $\overrightarrow{HP'}=-2\overrightarrow{HP}$。位似比为 $-2$。`,
          ],
          retry: [tex`Compare the distances from $H$. Then check whether $P$ and $P'$ are on the same side of $H$.`, tex`先比较两点到 $H$ 的距离，再判断 $P$ 与 $P'$ 是否在 $H$ 同侧。`],
          optionRetry: [
            [tex`The image is twice as far from $H$, but the two points are on opposite sides of $H$.`, tex`像点到 $H$ 的距离是原来的两倍，但两个点位于 $H$ 的异侧。`],
            [tex`The direction reversal is correct. Compare the image distance with the original distance in that order.`, '方向判断正确。应当用像点到中心的距离除以原像点到中心的距离。'],
            [tex`The image is farther from $H$ and lies on the opposite side. Check the size and sign of the factor.`, tex`像点离 $H$ 更远，且位于中心的另一侧。请检查位似比的大小和符号。`],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-7-apply-fractional-enlargement',
          number: 5,
          skill: ['Apply a positive fractional enlargement factor', '用正分数位似比求像点'],
          context: tex`$P=(6,-4)$ is enlarged by scale factor $\dfrac12$ with centre the origin.`,
          prompt: tex`Find the coordinates of $P'$.`,
          answer: { type: 'choice', correct: 0, options: [
            tex`$(3,-2)$`, tex`$(-3,2)$`, tex`$(12,-8)$`, tex`$(3,-4)$`,
          ] },
          marks: 1,
          seconds: 35,
          solution: [
            tex`The centre is the origin, so multiply both coordinates of $P$ by $\dfrac12$.
$P'=\left(\dfrac12(6),\dfrac12(-4)\right)=(3,-2)$.`,
            tex`位似中心是原点，所以把 $P$ 的两个坐标分别乘以 $\dfrac12$。
$P'=\left(\dfrac12(6),\dfrac12(-4)\right)=(3,-2)$。`,
          ],
          retry: ['Both coordinate distances from the origin are scaled. The positive factor keeps the point on the same ray.', '横、纵坐标都要按比例缩放。位似比为正，像点与原来的点位于同一条从原点出发的射线上。'],
          optionRetry: [
            null,
            ['The size is right. A positive scale factor keeps both coordinates on their original sides of the axes.', '大小正确。位似比为正，两个坐标的符号应保持不变。'],
            [tex`This doubles the distances. Multiplying by $\dfrac12$ halves each distance from the origin along the axes.`, tex`这使距离加倍。乘以 $\dfrac12$ 会把两个坐标到原点的分量大小减半。`],
            ['You have scaled the horizontal coordinate only. Apply the same factor to the vertical coordinate.', '你只缩放了横坐标。纵坐标也要乘同一个比例。'],
          ],
        },
        {
          id: 'ig0580-foundation-7-translate-then-reflect',
          number: 6,
          skill: ['Apply two transformations in the stated order', '按题目给定顺序完成两次变换'],
          context: tex`Point $P=(4,-1)$ is translated by $\begin{pmatrix}-2\\3\end{pmatrix}$ and then reflected in the $x$-axis.`,
          prompt: 'Find the coordinates of the final image.',
          answer: { type: 'point', expected: [2, -2] },
          marks: 2,
          seconds: 60,
          solution: [
            tex`The translation maps $(4,-1)$ to $(4-2,-1+3)=(2,2)$.
Reflection in the $x$-axis keeps the horizontal coordinate and changes the sign of the vertical coordinate, giving $(2,-2)$.`,
            tex`先平移，得到 $(4-2,-1+3)=(2,2)$。
再关于 $x$ 轴反射，横坐标保持不变，纵坐标变号，最终得到 $(2,-2)$。`,
          ],
          retry: ['Record the intermediate point after the translation. Apply the reflection to that point.', '记录平移后的中间点，再对这个点做反射。'],
        },
      ],
    },
    {
      id: 'column-vector-calculations',
      title: ['Column vector calculations', '列向量运算'],
      notePage: 2,
      questions: [
        {
          id: 'ig0580-foundation-7-add-column-vectors',
          number: 7,
          skill: ['Add two column vectors component by component', '逐分量相加两个列向量'],
          prompt: tex`Find $\begin{pmatrix}3\\-5\end{pmatrix}+\begin{pmatrix}-7\\2\end{pmatrix}$.`,
          answer: { type: 'choice', correct: 1, options: [
            tex`$\begin{pmatrix}10\\-7\end{pmatrix}$`, tex`$\begin{pmatrix}-4\\-3\end{pmatrix}$`,
            tex`$\begin{pmatrix}-3\\-4\end{pmatrix}$`, tex`$\begin{pmatrix}4\\3\end{pmatrix}$`,
          ] },
          marks: 1,
          seconds: 35,
          solution: [
            tex`Add the horizontal components and the vertical components separately.
$\begin{pmatrix}3+(-7)\\-5+2\end{pmatrix}=\begin{pmatrix}-4\\-3\end{pmatrix}$.`,
            tex`分别相加两个水平分量和两个竖直分量。
$\begin{pmatrix}3+(-7)\\-5+2\end{pmatrix}=\begin{pmatrix}-4\\-3\end{pmatrix}$。`,
          ],
          retry: ['Add the top entries together. Then add the bottom entries together, keeping the signs.', '上方两个分量相加，下方两个分量相加。计算时保留原有符号。'],
          optionRetry: [
            ['These components result from subtracting the second vector. The operation here is addition.', '这是减去第二个向量的结果。本题要求相加。'],
            null,
            ['The two sums have been reversed. The sum of the horizontal components belongs on top.', '两个和的顺序写反了。水平分量的和应写在上方。'],
            ['Check which summand has the larger magnitude in each row. Keep the resulting negative signs.', '检查每一行中绝对值较大的加数，保留所得结果的负号。'],
          ],
        },
        {
          id: 'ig0580-foundation-7-multiply-by-negative-scalar',
          number: 8,
          skill: ['Multiply both vector components by a negative scalar', '用负数乘向量的两个分量'],
          prompt: tex`Find $-3\begin{pmatrix}-2\\5\end{pmatrix}$.`,
          answer: { type: 'choice', correct: 2, options: [
            tex`$\begin{pmatrix}-6\\15\end{pmatrix}$`, tex`$\begin{pmatrix}6\\5\end{pmatrix}$`,
            tex`$\begin{pmatrix}6\\-15\end{pmatrix}$`, tex`$\begin{pmatrix}-6\\-15\end{pmatrix}$`,
          ] },
          marks: 1,
          seconds: 35,
          solution: [
            tex`Multiply each component by $-3$.
$-3\begin{pmatrix}-2\\5\end{pmatrix}=\begin{pmatrix}(-3)(-2)\\(-3)(5)\end{pmatrix}=\begin{pmatrix}6\\-15\end{pmatrix}$.`,
            tex`每个分量都乘以 $-3$。
$-3\begin{pmatrix}-2\\5\end{pmatrix}=\begin{pmatrix}(-3)(-2)\\(-3)(5)\end{pmatrix}=\begin{pmatrix}6\\-15\end{pmatrix}$。`,
          ],
          retry: ['Apply the factor to both entries. The product of two negatives is positive.', '两个分量都要乘以给定的数。两个负数的积为正。'],
          optionRetry: [
            [tex`This is the result of multiplying by $3$. The factor is $-3$, so the direction reverses.`, tex`这是乘以 $3$ 的结果。题目中乘的是 $-3$，方向会反转。`],
            ['The horizontal component is correct. Multiply the vertical component by the same factor.', '水平分量正确。竖直分量也要乘同一个数。'],
            null,
            ['Check the horizontal component. Both factors in that product are negative.', '检查水平分量乘积的符号。参与相乘的两个数都为负。'],
          ],
        },
        {
          id: 'ig0580-foundation-7-calculate-scaled-vector-difference',
          number: 9,
          skill: ['Calculate a difference involving a scaled column vector', '计算含数乘的列向量差'],
          context: tex`$\mathbf a=\begin{pmatrix}2\\-3\end{pmatrix}$ and $\mathbf b=\begin{pmatrix}-1\\4\end{pmatrix}$.`,
          prompt: tex`Find $2\mathbf a-\mathbf b$.`,
          answer: { type: 'vector', expected: [5, -10] },
          marks: 2,
          seconds: 60,
          solution: [
            tex`$2\mathbf a=\begin{pmatrix}4\\-6\end{pmatrix}$.
$2\mathbf a-\mathbf b=\begin{pmatrix}4-(-1)\\-6-4\end{pmatrix}=\begin{pmatrix}5\\-10\end{pmatrix}$.`,
            tex`$2\mathbf a=\begin{pmatrix}4\\-6\end{pmatrix}$。
$2\mathbf a-\mathbf b=\begin{pmatrix}4-(-1)\\-6-4\end{pmatrix}=\begin{pmatrix}5\\-10\end{pmatrix}$。`,
          ],
          retry: [tex`Double both components of $\mathbf a$ first. Then subtract the corresponding components of $\mathbf b$.`, tex`先把 $\mathbf a$ 的两个分量加倍，再分别减去 $\mathbf b$ 的对应分量。`],
          componentRetry: [
            [tex`After doubling the horizontal component of $\mathbf a$, you are subtracting the negative number $-1$.`, tex`将 $\mathbf a$ 的水平分量加倍后，要减去负数 $-1$。`],
            [tex`After doubling the vertical component of $\mathbf a$, subtract the positive number $4$.`, tex`将 $\mathbf a$ 的竖直分量加倍后，要减去正数 $4$。`],
          ],
        },
      ],
    },
    {
      id: 'vector-magnitude',
      title: ['Vector magnitude', '向量的模'],
      notePage: 2,
      questions: [
        {
          id: 'ig0580-foundation-7-select-vector-magnitude-formula',
          number: 10,
          skill: ['Find the magnitude of a vector with signed components', '求含负分量的向量的模'],
          prompt: tex`Find the magnitude of $\begin{pmatrix}-8\\6\end{pmatrix}$.`,
          answer: { type: 'choice', correct: 3, options: [
            tex`$14$`, tex`$100$`, tex`$-10$`, tex`$10$`,
          ] },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The magnitude is the length of the hypotenuse formed by the two components.
$\sqrt{(-8)^2+6^2}=\sqrt{64+36}=10$.`,
            tex`向量的模是由两个分量构成的直角三角形的斜边长。
$\sqrt{(-8)^2+6^2}=\sqrt{64+36}=10$。`,
          ],
          retry: ['Square the two components, add the squares and take the non-negative square root.', '将两个分量平方，相加后取非负平方根。'],
          optionRetry: [
            ['This adds the two component lengths. Use Pythagoras for the direct length.', '这是两个分量绝对值的和。直线长度应使用勾股定理。'],
            ['You have squared and added the components. The result is the square of the magnitude.', '你已把两个分量平方后相加。所得结果是模的平方。'],
            ['A negative component specifies direction. The magnitude is a length and cannot be negative.', '负分量表示方向。模是长度，不能为负。'],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-7-magnitude-after-negative-scaling',
          number: 11,
          skill: ['Recognise how negative scaling affects magnitude', '判断负数倍对向量模的影响'],
          context: tex`The magnitude of $\mathbf v$ is $7$.`,
          prompt: tex`Find the magnitude of $-3\mathbf v$.`,
          answer: { type: 'choice', correct: 0, options: [
            tex`$21$`, tex`$-21$`, tex`$7$`, tex`$63$`,
          ] },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The negative sign reverses the direction and the factor $3$ triples the length.
$\left\lvert-3\mathbf v\right\rvert=\lvert-3\rvert\left\lvert\mathbf v\right\rvert=3(7)=21$.`,
            tex`负号使方向反转，倍数 $3$ 使长度变为原来的三倍。
$\left\lvert-3\mathbf v\right\rvert=\lvert-3\rvert\left\lvert\mathbf v\right\rvert=3(7)=21$。`,
          ],
          retry: ['Use the absolute value of the multiplier to scale the length.', '用乘数的绝对值缩放长度。'],
          optionRetry: [
            null,
            ['The sign reverses the vector’s direction. Length is never negative.', '负号使向量的方向反转。长度不会为负。'],
            [tex`Negating on its own preserves length. The factor here also has magnitude $3$.`, tex`只加负号会保留长度。这里还要考虑乘数的绝对值为 $3$。`],
            ['You do not need to square the scale factor for a length. Use its absolute value once.', '求长度无需将乘数平方，只需用它的绝对值乘一次。'],
          ],
        },
        {
          id: 'ig0580-foundation-7-enter-exact-magnitude',
          number: 12,
          skill: ['Give a vector magnitude as an exact radical', '用根式写出向量模的精确值'],
          prompt: tex`Find the exact magnitude of $\begin{pmatrix}3\\-5\end{pmatrix}$.`,
          answer: { type: 'exact', expected: 'sqrt(34)' },
          marks: 2,
          seconds: 45,
          solution: [
            tex`$\left\lvert\begin{pmatrix}3\\-5\end{pmatrix}\right\rvert=\sqrt{3^2+(-5)^2}=\sqrt{34}$.`,
            tex`$\left\lvert\begin{pmatrix}3\\-5\end{pmatrix}\right\rvert=\sqrt{3^2+(-5)^2}=\sqrt{34}$。`,
          ],
          retry: ['Use brackets when squaring the negative component. Keep the final square root exact.', '给负分量加括号后再平方。最终答案保留精确的根式。'],
        },
      ],
    },
    {
      id: 'position-vectors-and-section-ratios',
      title: ['Position vectors and ratios on a segment', '位置向量与线段分点'],
      notePage: 2,
      questions: [
        {
          id: 'ig0580-foundation-7-position-versus-displacement',
          number: 13,
          skill: ['Form a directed displacement from two position vectors', '用两个位置向量求有向位移'],
          context: tex`$O$ is the origin. The position vectors of $A$ and $B$ are $\mathbf a$ and $\mathbf b$ respectively.`,
          prompt: tex`Write $\overrightarrow{BA}$ in terms of $\mathbf a$ and $\mathbf b$.`,
          answer: { type: 'choice', correct: 2, options: [
            tex`$\mathbf b-\mathbf a$`, tex`$\mathbf a+\mathbf b$`, tex`$\mathbf a-\mathbf b$`, tex`$\mathbf a$`,
          ] },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Follow the route $B\to O\to A$.
$\overrightarrow{BA}=\overrightarrow{BO}+\overrightarrow{OA}=-\mathbf b+\mathbf a=\mathbf a-\mathbf b$.`,
            tex`沿 $B\to O\to A$ 的路径分解。
$\overrightarrow{BA}=\overrightarrow{BO}+\overrightarrow{OA}=-\mathbf b+\mathbf a=\mathbf a-\mathbf b$。`,
          ],
          retry: ['Subtract the position vector of the starting point from the position vector of the endpoint.', '用终点的位置向量减去起点的位置向量。'],
          optionRetry: [
            [tex`This gives $\overrightarrow{AB}$. Read the requested starting point first.`, tex`这是 $\overrightarrow{AB}$。先看清题目指定的起点。`],
            [tex`The route via $O$ begins by travelling against the direction of $\mathbf b$.`, tex`经 $O$ 的路径，第一段与 $\mathbf b$ 方向相反。`],
            null,
            [tex`This starts at $O$. The requested vector starts at $B$.`, tex`这个向量从 $O$ 出发。题目中的向量从 $B$ 出发。`],
          ],
        },
        {
          id: 'ig0580-foundation-7-midpoint-position-vector',
          number: 14,
          skill: ['Express the position vector of a midpoint', '表示线段中点的位置向量'],
          context: tex`$M$ is the midpoint of $AB$. Relative to the origin $O$, the position vectors of $A$ and $B$ are $\mathbf a$ and $\mathbf b$.`,
          prompt: tex`Write $\overrightarrow{OM}$ in terms of $\mathbf a$ and $\mathbf b$.`,
          answer: { type: 'choice', correct: 1, options: [
            tex`$\dfrac{\mathbf b-\mathbf a}{2}$`, tex`$\dfrac{\mathbf a+\mathbf b}{2}$`,
            tex`$\mathbf a+\mathbf b$`, tex`$\mathbf a+\dfrac12\mathbf b$`,
          ] },
          marks: 1,
          seconds: 50,
          solution: [
            tex`$\overrightarrow{AM}=\dfrac12\overrightarrow{AB}=\dfrac12(\mathbf b-\mathbf a)$.
$\overrightarrow{OM}=\overrightarrow{OA}+\overrightarrow{AM}=\mathbf a+\dfrac12(\mathbf b-\mathbf a)=\dfrac{\mathbf a+\mathbf b}{2}$.`,
            tex`$\overrightarrow{AM}=\dfrac12\overrightarrow{AB}=\dfrac12(\mathbf b-\mathbf a)$。
$\overrightarrow{OM}=\overrightarrow{OA}+\overrightarrow{AM}=\mathbf a+\dfrac12(\mathbf b-\mathbf a)=\dfrac{\mathbf a+\mathbf b}{2}$。`,
          ],
          retry: [tex`Go from $O$ to $A$, then travel halfway from $A$ to $B$.`, tex`从 $O$ 到 $A$，再走从 $A$ 到 $B$ 的一半。`],
          optionRetry: [
            [tex`This is the displacement from $A$ to $M$. Add the position vector of $A$ to start from $O$.`, tex`这是从 $A$ 到 $M$ 的位移。从 $O$ 出发还要加上 $A$ 的位置向量。`],
            null,
            ['This is the sum of the endpoint position vectors. Divide by two to find their mean.', '这是两个端点位置向量的和。再除以二才能得到平均值。'],
            [tex`The halfway displacement is along $AB$. Use $\mathbf b-\mathbf a$ before halving it.`, tex`一半的位移沿 $AB$ 方向。应先求 $\mathbf b-\mathbf a$，再取其一半。`],
          ],
        },
        {
          id: 'ig0580-foundation-7-find-position-vector-at-ratio',
          number: 15,
          skill: ['Find a position vector using an internal division ratio', '根据内分比求分点的位置向量'],
          context: tex`$A=(-1,2)$ and $B=(7,6)$. Point $P$ lies on $AB$ such that $AP:PB=3:1$.`,
          prompt: tex`Find the position vector $\overrightarrow{OP}$, where $O$ is the origin.`,
          answer: { type: 'vector', expected: [5, 5] },
          marks: 2,
          seconds: 75,
          solution: [
            tex`$\overrightarrow{AB}=\begin{pmatrix}8\\4\end{pmatrix}$. The segment has $3+1=4$ equal parts, so $\overrightarrow{AP}=\dfrac34\begin{pmatrix}8\\4\end{pmatrix}=\begin{pmatrix}6\\3\end{pmatrix}$.
$\overrightarrow{OP}=\overrightarrow{OA}+\overrightarrow{AP}=\begin{pmatrix}-1\\2\end{pmatrix}+\begin{pmatrix}6\\3\end{pmatrix}=\begin{pmatrix}5\\5\end{pmatrix}$.`,
            tex`$\overrightarrow{AB}=\begin{pmatrix}8\\4\end{pmatrix}$。全段分为 $3+1=4$ 等份，所以 $\overrightarrow{AP}=\dfrac34\begin{pmatrix}8\\4\end{pmatrix}=\begin{pmatrix}6\\3\end{pmatrix}$。
$\overrightarrow{OP}=\overrightarrow{OA}+\overrightarrow{AP}=\begin{pmatrix}-1\\2\end{pmatrix}+\begin{pmatrix}6\\3\end{pmatrix}=\begin{pmatrix}5\\5\end{pmatrix}$。`,
          ],
          retry: [tex`Find the fraction of the whole segment travelled from $A$. Add that displacement to $\overrightarrow{OA}$.`, tex`先求从 $A$ 出发走过全长的几分之几，再把该位移加到 $\overrightarrow{OA}$ 上。`],
        },
      ],
    },
    {
      id: 'parallelism-collinearity-and-similarity',
      title: ['Parallelism, collinearity and similarity', '平行、共线与相似'],
      notePage: 2,
      questions: [
        {
          id: 'ig0580-foundation-7-recognise-collinearity',
          number: 16,
          skill: ['Identify when a vector relation guarantees collinearity', '判断哪个向量关系足以证明三点共线'],
          context: tex`$P$, $Q$, $R$ and $S$ are distinct points.`,
          prompt: tex`Which relation guarantees that $P$, $Q$ and $R$ lie on one straight line?`,
          answer: { type: 'choice', correct: 1, options: [
            tex`$\overrightarrow{PQ}=2\overrightarrow{RS}$`, tex`$\overrightarrow{PQ}=2\overrightarrow{QR}$`,
            tex`$PQ=2QR$`, tex`$\overrightarrow{PQ}+\overrightarrow{QR}=\overrightarrow{PR}$`,
          ] },
          marks: 1,
          seconds: 55,
          solution: [
            tex`$\overrightarrow{PQ}=2\overrightarrow{QR}$ gives a scalar multiple, so the directions are parallel.
Segments $PQ$ and $QR$ also share $Q$, so their supporting lines coincide. Therefore $P$, $Q$ and $R$ are collinear.`,
            tex`$\overrightarrow{PQ}=2\overrightarrow{QR}$ 表明两个向量成倍数关系，所以方向平行。
线段 $PQ$ 与 $QR$ 还共用点 $Q$，因此它们所在的直线重合。所以 $P$、$Q$、$R$ 共线。`,
          ],
          retry: ['Look for parallel segments with a shared point. The direction condition and the shared point work together.', '找出平行且有公共点的线段。方向关系和公共点缺一不可。'],
          optionRetry: [
            [tex`This makes the segments $PQ$ and $RS$ parallel. Their lines need not share a point.`, tex`这说明线段 $PQ$ 与 $RS$ 平行。它们所在的直线可能没有公共点。`],
            null,
            ['This compares lengths only. An angle between the two segments is still possible.', '这个式子只比较了长度。两条线段仍然可能形成夹角。'],
            ['This is the triangle rule and holds even if the points form a non-degenerate triangle.', '这是向量的三角形法则。即使三点组成三角形，这个式子仍成立。'],
          ],
        },
        {
          id: 'ig0580-foundation-7-prove-parallel-and-scaled-sides',
          number: 17,
          skill: ['Use a vector multiple to explain parallel corresponding sides', '用向量倍数证明对应边平行'],
          context: tex`In triangle $OAB$, $\overrightarrow{OA}=\mathbf a$ and $\overrightarrow{OB}=\mathbf b$. Points $X$ and $Y$ are on $OA$ and $OB$ respectively, with $OX=\dfrac23 OA$ and $OY=\dfrac23 OB$.`,
          prompt: tex`Which equation gives $\overrightarrow{XY}$?`,
          answer: { type: 'choice', correct: 3, options: [
            tex`$\overrightarrow{XY}=\dfrac23(\mathbf a+\mathbf b)$`, tex`$\overrightarrow{XY}=\dfrac23(\mathbf a-\mathbf b)$`,
            tex`$\overrightarrow{XY}=\dfrac13(\mathbf b-\mathbf a)$`, tex`$\overrightarrow{XY}=\dfrac23(\mathbf b-\mathbf a)$`,
          ] },
          marks: 1,
          seconds: 60,
          solution: [
            tex`$\overrightarrow{XY}=\overrightarrow{OY}-\overrightarrow{OX}=\dfrac23\mathbf b-\dfrac23\mathbf a=\dfrac23\overrightarrow{AB}$.
So $XY$ is parallel to $AB$ and $XY=\dfrac23 AB$. The triangles $OXY$ and $OAB$ are similar with corresponding length ratio $2:3$.`,
            tex`$\overrightarrow{XY}=\overrightarrow{OY}-\overrightarrow{OX}=\dfrac23\mathbf b-\dfrac23\mathbf a=\dfrac23\overrightarrow{AB}$。
因此 $XY$ 平行于 $AB$，且 $XY=\dfrac23 AB$。三角形 $OXY$ 与 $OAB$ 相似，对应边长度之比为 $2:3$。`,
          ],
          retry: [tex`Find the two position vectors from $O$. Subtract the one for $X$ from the one for $Y$.`, tex`先求从 $O$ 出发的两个位置向量，再用 $Y$ 的位置向量减去 $X$ 的位置向量。`],
          optionRetry: [
            [tex`The path from $X$ via $O$ begins in the opposite direction to $\overrightarrow{OX}$.`, tex`从 $X$ 经 $O$ 出发的第一段路径与 $\overrightarrow{OX}$ 方向相反。`],
            [tex`That gives the reverse direction, from $Y$ to $X$.`, tex`这是从 $Y$ 指向 $X$ 的反向向量。`],
            [tex`The stated distance is measured from $O$, so use $\dfrac23$ for each position vector.`, tex`题目给的距离从 $O$ 算起，所以两个位置向量均取原来的 $\dfrac23$。`],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-7-solve-a-collinearity-condition',
          number: 18,
          skill: ['Find a missing coordinate by equating parallel vector components', '利用平行向量的分量求共线点的未知坐标'],
          context: tex`$P=(-3,1)$, $Q=(3,5)$ and $R=(9,k)$ lie on one straight line.`,
          prompt: tex`Find $k$.`,
          answer: { type: 'number', expected: 9 },
          marks: 2,
          seconds: 65,
          solution: [
            tex`$\overrightarrow{PQ}=\begin{pmatrix}6\\4\end{pmatrix}$ and $\overrightarrow{QR}=\begin{pmatrix}6\\k-5\end{pmatrix}$.
They are parallel and have the same non-zero horizontal component, so the scalar factor is $1$.
Equating the vertical components gives $k-5=4$, hence $k=9$.`,
            tex`$\overrightarrow{PQ}=\begin{pmatrix}6\\4\end{pmatrix}$，$\overrightarrow{QR}=\begin{pmatrix}6\\k-5\end{pmatrix}$。
两个向量平行，且非零的水平分量相同，所以倍数为 $1$。
比较竖直分量，得 $k-5=4$，所以 $k=9$。`,
          ],
          retry: [tex`Compare the horizontal components of $\overrightarrow{PQ}$ and $\overrightarrow{QR}$ to find the scalar multiple first.`, tex`先比较 $\overrightarrow{PQ}$ 和 $\overrightarrow{QR}$ 的水平分量，找出两个向量之间的倍数。`],
        },
      ],
    },
  ],
}
