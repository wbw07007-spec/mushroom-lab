import type { FoundationChapter } from './types.ts'

const tex = String.raw

export const ig0580Chapter6: FoundationChapter = {
  number: 6,
  title: ['Trigonometry', '三角学'],
  sections: [
    {
      id: 'right-triangles-elevation-and-depression',
      title: ['Right triangles, elevation and depression', '直角三角形、仰角与俯角'],
      notePage: 1,
      questions: [
        {
          id: 'ig0580-foundation-6-pythagoras-shorter-side',
          number: 1,
          skill: ['Find a shorter side using Pythagoras', '用勾股定理求直角边'],
          context: tex`Triangle $ABC$ is right-angled at $B$. $AC=41\text{ cm}$ and $AB=9\text{ cm}$.`,
          prompt: tex`Find $BC$.`,
          answer: { type: 'choice', correct: 1, options: [
            tex`$32\text{ cm}$`, tex`$40\text{ cm}$`, tex`$\sqrt{1762}\text{ cm}$`, tex`$\sqrt{32}\text{ cm}$`,
          ] },
          marks: 1,
          seconds: 45,
          solution: [
            tex`$AC$ is opposite the right angle, so it is the hypotenuse.
$BC^2=41^2-9^2=1600$, hence $BC=40\text{ cm}$.`,
            tex`$AC$ 在直角对面，是斜边。
$BC^2=41^2-9^2=1600$，所以 $BC=40\text{ cm}$。`,
          ],
          retry: ['Locate the hypotenuse first. Rearrange Pythagoras to find the square of the unknown shorter side.', '先确定斜边，再变形勾股定理求未知直角边的平方。'],
          optionRetry: [
            ['Pythagoras compares squares of side lengths. Subtract the squares before taking the square root.', '勾股定理联系边长的平方。先求平方差，再开平方。'],
            null,
            [tex`Adding the squares would give the hypotenuse. Here the hypotenuse is already given as $AC$.`, tex`平方和可以用来求斜边。题目已给出斜边 $AC$。`],
            ['Square both given lengths before subtracting.', '两个已知边长都要先平方，再相减。'],
          ],
        },
        {
          id: 'ig0580-foundation-6-shortest-perpendicular-distance',
          number: 2,
          skill: ['Identify the perpendicular distance from a point to a line', '识别点到直线的垂直距离'],
          prompt: tex`Which segment gives the shortest distance from $P$ to the line through $A$, $B$ and $C$?`,
          figure: {
            type: 'coordinate-grid', xBounds: [-5, 5], yBounds: [-3, 4],
            points: [{ x: -4, y: -1, label: 'A' }, { x: -1, y: -1, label: 'B' },
              { x: 3, y: -1, label: 'C' }, { x: -1, y: 3, label: 'P' }],
            segments: [[[-5, -1], [5, -1]]],
            guides: [[[-1, 3], [-4, -1]], [[-1, 3], [-1, -1]], [[-1, 3], [3, -1]]],
          },
          answer: { type: 'choice', correct: 2, options: [tex`$PA$`, tex`$PC$`, tex`$PB$`, tex`$AB$`] },
          marks: 1,
          seconds: 30,
          solution: [
            tex`The line through $A$, $B$ and $C$ is horizontal and $PB$ is vertical.
$PB$ is perpendicular to the line, so its length is the shortest distance.`,
            tex`经过 $A$、$B$、$C$ 的直线是水平的，$PB$ 是竖直的。
$PB$ 垂直于这条直线，所以它的长度就是最短距离。`,
          ],
          retry: ['Look for a segment starting at the point and meeting the line at a right angle.', '寻找从该点出发、与直线成直角的线段。'],
          optionRetry: [
            [tex`$PA$ is slanted. Look for a segment that is perpendicular to the horizontal line.`, tex`$PA$ 是倾斜的。找一条与水平线垂直的线段。`],
            [tex`The nearest point need not be an endpoint of the labelled part of the line. Look directly below $P$.`, tex`最近的点不一定是图中标出线段的端点。看 $P$ 的正下方。`],
            null,
            [tex`$AB$ lies along the line. You need a segment joining $P$ to the line.`, tex`$AB$ 位于直线上。所求线段应把 $P$ 与直线连接起来。`],
          ],
        },
        {
          id: 'ig0580-foundation-6-angle-of-depression',
          number: 3,
          skill: ['Find an angle of depression from a rise and a horizontal distance', '用高度差和水平距离求俯角'],
          context: tex`From a viewing platform $15\text{ m}$ above level ground, a student looks at a marker $28\text{ m}$ horizontally from the foot of the platform.`,
          prompt: 'Find the angle of depression to the marker. Give your answer correct to 1 decimal place.',
          answer: { type: 'number', expected: 28.2, unit: 'degree' },
          marks: 2,
          seconds: 65,
          solution: [
            tex`The angle of depression equals the angle of elevation from the marker because the horizontal lines are parallel.
$\tan\theta=\dfrac{15}{28}$, so $\theta=\tan^{-1}\left(\dfrac{15}{28}\right)=28.2^\circ$ to 1 decimal place.`,
            tex`两条水平线平行，所以俯角等于从标志点看平台的仰角。
$\tan\theta=\dfrac{15}{28}$，所以 $\theta=\tan^{-1}\left(\dfrac{15}{28}\right)=28.2^\circ$（保留一位小数）。`,
          ],
          retry: ['Measure the angle from a horizontal line. Which ratio uses the opposite and adjacent sides?', '角从水平线量起。哪个三角比使用对边和邻边？'],
        },
      ],
    },
    {
      id: 'exact-trigonometric-values',
      title: ['Exact trigonometric values', '三角函数的精确值'],
      notePage: 2,
      questions: [
        {
          id: 'ig0580-foundation-6-exact-sine',
          number: 4,
          skill: ['Recall the exact sine of a standard angle', '写出特殊角正弦的精确值'],
          prompt: tex`Write down the exact value of $\sin60^\circ$.`,
          answer: { type: 'choice', correct: 2, options: [
            tex`$\dfrac{1}{2}$`, tex`$\dfrac{\sqrt2}{2}$`, tex`$\dfrac{\sqrt3}{2}$`, tex`$\sqrt3$`,
          ] },
          marks: 1,
          seconds: 30,
          solution: [
            tex`In a $30^\circ$–$60^\circ$–$90^\circ$ triangle with hypotenuse $2$, the side opposite $60^\circ$ has length $\sqrt3$.
Thus $\sin60^\circ=\dfrac{\sqrt3}{2}$.`,
            tex`在斜边长为 $2$ 的 $30^\circ$–$60^\circ$–$90^\circ$ 三角形中，$60^\circ$ 的对边长为 $\sqrt3$。
所以 $\sin60^\circ=\dfrac{\sqrt3}{2}$。`,
          ],
          retry: [tex`Mark the side opposite $60^\circ$ in a special right-angled triangle and divide by the hypotenuse.`, tex`在特殊直角三角形中标出 $60^\circ$ 的对边，再除以斜边。`],
          optionRetry: [
            [tex`This uses the shorter leg, opposite $30^\circ$. Which leg is opposite $60^\circ$?`, tex`这个比值用的是 $30^\circ$ 的较短对边。$60^\circ$ 的对边是哪一条？`],
            [tex`This is the ratio for $45^\circ$. Use a triangle with acute angles $30^\circ$ and $60^\circ$.`, tex`这是 $45^\circ$ 对应的比值。应使用锐角为 $30^\circ$ 和 $60^\circ$ 的直角三角形。`],
            null,
            ['That is the opposite side divided by the adjacent side. For sine the denominator is the hypotenuse.', '这个比值用对边除以邻边。求正弦时，分母应为斜边。'],
          ],
        },
        {
          id: 'ig0580-foundation-6-exact-cosine-axis-angle',
          number: 5,
          skill: ['Recall the cosine at a quadrant boundary', '写出直角的余弦值'],
          prompt: tex`Write down the value of $\cos90^\circ$.`,
          answer: { type: 'choice', correct: 0, options: [tex`$0$`, tex`$1$`, tex`$-1$`, 'Undefined'] },
          marks: 1,
          seconds: 25,
          solution: [
            tex`The cosine graph passes through the horizontal axis at $x=90^\circ$, so $\cos90^\circ=0$.`,
            tex`余弦曲线在 $x=90^\circ$ 时与横轴相交，所以 $\cos90^\circ=0$。`,
          ],
          retry: [tex`Recall where the cosine curve first meets the horizontal axis after $0^\circ$.`, tex`回顾余弦曲线在 $0^\circ$ 之后第一次与横轴相交的位置。`],
          optionRetry: [
            null,
            [tex`The cosine starts at $1$ when $x=0^\circ$. Read its value a quarter of a turn later.`, tex`$x=0^\circ$ 时余弦为 $1$。再看四分之一圈处的函数值。`],
            [tex`The minimum $-1$ is reached at $180^\circ$. Here the turn is only a quarter of a circle.`, tex`$180^\circ$ 时余弦取到最小值 $-1$。题目中的角只转过四分之一圈。`],
            [tex`Tangent is undefined at $90^\circ$. Cosine has a value there.`, tex`$90^\circ$ 的正切无定义。该角的余弦有明确的值。`],
          ],
        },
        {
          id: 'ig0580-foundation-6-exact-tangent',
          number: 6,
          skill: ['Write the tangent of a standard angle exactly', '用精确形式写出特殊角的正切'],
          prompt: tex`Find the exact value of $\tan30^\circ$.`,
          answer: { type: 'exact', expected: 'sqrt(3)/3' },
          marks: 1,
          seconds: 45,
          solution: [
            tex`At $30^\circ$ in the special right-angled triangle, the opposite and adjacent sides have lengths $1$ and $\sqrt3$.
$\tan30^\circ=\dfrac{1}{\sqrt3}=\dfrac{\sqrt3}{3}$.`,
            tex`在这个特殊直角三角形中，$30^\circ$ 的对边和邻边长分别为 $1$ 和 $\sqrt3$。
$\tan30^\circ=\dfrac{1}{\sqrt3}=\dfrac{\sqrt3}{3}$。`,
          ],
          retry: ['For tangent, put the opposite side above the adjacent side. Keep any radical in exact form.', '求正切时，分子为对边，分母为邻边。根式保留精确形式。'],
        },
      ],
    },
    {
      id: 'trigonometric-graphs-and-equations',
      title: ['Trigonometric graphs and equations', '三角函数图像与方程'],
      notePage: 2,
      questions: [
        {
          id: 'ig0580-foundation-6-read-cosine-intersections',
          number: 7,
          skill: ['Read all solutions from a cosine graph', '从余弦图像读出全部解'],
          prompt: tex`Use the graph to solve $\cos x=0$ for $0^\circ\le x\le360^\circ$.`,
          figure: { type: 'cosine', level: 0 },
          answer: { type: 'choice', correct: 3, options: [
            tex`$0^\circ,\ 180^\circ,\ 360^\circ$`, tex`$90^\circ$`, tex`$180^\circ$`, tex`$90^\circ,\ 270^\circ$`,
          ] },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The reference level is $y=0$. Read the horizontal coordinate wherever the curve crosses this line.
The solutions are $x=90^\circ$ and $x=270^\circ$.`,
            tex`参考高度是 $y=0$。读出曲线与该水平线每个交点的横坐标。
解为 $x=90^\circ$ 和 $x=270^\circ$。`,
          ],
          retry: ['Trace the horizontal axis across the full interval and mark every crossing.', '沿横轴看完整个区间，找出每个交点。'],
          optionRetry: [
            ['These are the zeros of sine. Follow the plotted cosine curve to find its zeros.', '这些是正弦的零点。沿题图中的余弦曲线找它的零点。'],
            [tex`$90^\circ$ is one crossing. Keep tracing the curve all the way to $360^\circ$.`, tex`$90^\circ$ 是第一个交点。沿曲线继续看到 $360^\circ$。`],
            [tex`At $180^\circ$ the graph has a minimum. Look for the points whose height is zero.`, tex`$180^\circ$ 处是曲线的最低点。应寻找高度为零的点。`],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-6-tangent-vertical-asymptotes',
          number: 8,
          skill: ['Locate the vertical asymptotes of tangent', '确定正切函数的竖直渐近线'],
          prompt: tex`Which pair gives the vertical asymptotes of $y=\tan x$ for $0^\circ\le x\le360^\circ$?`,
          answer: { type: 'choice', correct: 1, options: [
            tex`$x=0^\circ,\ x=180^\circ$`, tex`$x=90^\circ,\ x=270^\circ$`,
            tex`$y=1,\ y=-1$`, tex`$x=45^\circ,\ x=225^\circ$`,
          ] },
          marks: 1,
          seconds: 45,
          solution: [
            tex`$\tan x=\dfrac{\sin x}{\cos x}$. In this interval the denominator is zero at $x=90^\circ$ and $x=270^\circ$.
The graph has vertical asymptotes at both angles.`,
            tex`$\tan x=\dfrac{\sin x}{\cos x}$。在该区间内，分母在 $x=90^\circ$ 和 $x=270^\circ$ 时为零。
图像在这两个角度处有竖直渐近线。`,
          ],
          retry: [tex`Use $\tan x=\dfrac{\sin x}{\cos x}$ to find where the function is undefined.`, tex`用 $\tan x=\dfrac{\sin x}{\cos x}$ 判断函数在哪里无定义。`],
          optionRetry: [
            [tex`At each of these angles tangent is zero. The asymptotes occur where the denominator $\cos x$ is zero.`, tex`这两个角的正切都等于零。渐近线出现在分母 $\cos x$ 为零处。`],
            null,
            [tex`Equations of the form $y=c$ describe horizontal lines. Vertical asymptotes have equations of the form $x=c$.`, tex`$y=c$ 表示水平线。竖直渐近线的方程形如 $x=c$。`],
            [tex`At these angles tangent has the finite value $1$. Look for angles where it has no finite value.`, tex`这两个角的正切都有确定值 $1$。应寻找正切无定义的角。`],
          ],
        },
        {
          id: 'ig0580-foundation-6-solve-negative-sine',
          number: 9,
          skill: ['Find both angles with a given negative sine', '求出满足负正弦值的两个角'],
          prompt: tex`Solve $2\sin x+1=0$ for $0^\circ\le x\le360^\circ$.`,
          answer: { type: 'set', expected: ['210', '330'], unit: 'degree' },
          marks: 2,
          seconds: 75,
          solution: [
            tex`$\sin x=-\dfrac12$, so the reference angle is $30^\circ$.
Sine is negative in the third and fourth quadrants. Hence $x=180^\circ+30^\circ=210^\circ$ or $x=360^\circ-30^\circ=330^\circ$.`,
            tex`$\sin x=-\dfrac12$，所以参考角为 $30^\circ$。
正弦在第三、第四象限为负，因此 $x=180^\circ+30^\circ=210^\circ$ 或 $x=360^\circ-30^\circ=330^\circ$。`,
          ],
          retry: ['Isolate sine and use the sign to decide which quadrants can contain solutions.', '先把正弦单独放在等号一边，再根据正负号判断解所在的象限。'],
        },
      ],
    },
    {
      id: 'sine-rule-cosine-rule-and-area',
      title: ['Sine rule, cosine rule and triangle area', '正弦定理、余弦定理与三角形面积'],
      notePage: 3,
      questions: [
        {
          id: 'ig0580-foundation-6-cosine-rule-obtuse',
          number: 10,
          skill: ['Use the cosine rule with an obtuse included angle', '已知钝夹角用余弦定理求边长'],
          context: tex`In triangle $ABC$, $AB=5\text{ cm}$, $AC=8\text{ cm}$ and $\angle BAC=120^\circ$.`,
          prompt: tex`Find the exact length of $BC$.`,
          answer: { type: 'choice', correct: 0, options: [
            tex`$\sqrt{129}\text{ cm}$`, tex`$7\text{ cm}$`, tex`$\sqrt{89}\text{ cm}$`, tex`$129\text{ cm}$`,
          ] },
          marks: 1,
          seconds: 55,
          solution: [
            tex`$BC^2=5^2+8^2-2(5)(8)\cos120^\circ$.
Since $\cos120^\circ=-\dfrac12$, $BC^2=25+64+40=129$, giving $BC=\sqrt{129}\text{ cm}$.`,
            tex`$BC^2=5^2+8^2-2(5)(8)\cos120^\circ$。
因为 $\cos120^\circ=-\dfrac12$，所以 $BC^2=25+64+40=129$，得 $BC=\sqrt{129}\text{ cm}$。`,
          ],
          retry: ['The angle lies between the known sides. Use the cosine rule and keep the sign of the cosine.', '已知角夹在两条已知边之间。用余弦定理，并注意余弦的符号。'],
          optionRetry: [
            null,
            [tex`This would follow from using $\cos60^\circ$. Keep the negative sign of $\cos120^\circ$.`, tex`若误用 $\cos60^\circ$ 就会得到这个结果。要保留 $\cos120^\circ$ 的负号。`],
            [tex`This omits the cosine term and assumes a right angle. The included angle is $120^\circ$.`, tex`这个结果漏掉了余弦项，相当于把夹角当成直角。实际夹角为 $120^\circ$。`],
            [tex`This is $BC^2$. Take the positive square root to find the length.`, tex`这是 $BC^2$。取正平方根才能得到边长。`],
          ],
        },
        {
          id: 'ig0580-foundation-6-area-with-included-angle',
          number: 11,
          skill: ['Find a triangle area from two sides and their included angle', '用两边和夹角求三角形面积'],
          context: tex`Two sides of a triangle have lengths $6\text{ cm}$ and $10\text{ cm}$. The angle between them is $150^\circ$.`,
          prompt: 'Find the area of the triangle.',
          answer: { type: 'choice', correct: 2, options: [
            tex`$30\text{ cm}^2$`, tex`$15\sqrt3\text{ cm}^2$`, tex`$15\text{ cm}^2$`, tex`$-15\text{ cm}^2$`,
          ] },
          marks: 1,
          seconds: 45,
          solution: [
            tex`$\sin150^\circ=\sin30^\circ=\dfrac12$.
The area is $\dfrac12(6)(10)\sin150^\circ=15\text{ cm}^2$.`,
            tex`$\sin150^\circ=\sin30^\circ=\dfrac12$。
三角形面积为 $\dfrac12(6)(10)\sin150^\circ=15\text{ cm}^2$。`,
          ],
          retry: ['Use sine of the included angle to account for the perpendicular height.', '用夹角的正弦计算垂直高度。'],
          optionRetry: [
            ['This treats the known sides as perpendicular. Include the sine of the actual angle between them.', '这个结果把两条已知边当成互相垂直。要乘实际夹角的正弦。'],
            [tex`Check the sine value. The supplementary acute angle is $30^\circ$.`, tex`检查正弦值。该钝角的锐角补角是 $30^\circ$。`],
            null,
            [tex`The sine of an angle between $90^\circ$ and $180^\circ$ is positive, so the area is positive.`, tex`$90^\circ$ 与 $180^\circ$ 之间的角，正弦为正，所以面积为正。`],
          ],
        },
        {
          id: 'ig0580-foundation-6-sine-rule-two-possible-angles',
          number: 12,
          skill: ['Find both valid angles in the ambiguous sine-rule case', '在正弦定理的二义情形找出两个可行角'],
          context: tex`In triangle $ABC$, $A=30^\circ$, $BC=8\text{ cm}$ and $AC=12\text{ cm}$.`,
          prompt: tex`Find all possible values of $B$. Give each answer correct to 1 decimal place.`,
          answer: { type: 'set', expected: ['48.6', '131.4'], unit: 'degree' },
          marks: 3,
          seconds: 100,
          solution: [
            tex`The sine rule gives $\dfrac{\sin B}{12}=\dfrac{\sin30^\circ}{8}$, so $\sin B=\dfrac34$.
The acute value is $48.6^\circ$ and its supplement is $131.4^\circ$, both to 1 decimal place.
Both values satisfy $30^\circ+B<180^\circ$, so both are possible.`,
            tex`由正弦定理，$\dfrac{\sin B}{12}=\dfrac{\sin30^\circ}{8}$，所以 $\sin B=\dfrac34$。
锐角解为 $48.6^\circ$，它的补角为 $131.4^\circ$，均保留一位小数。
两个角都满足 $30^\circ+B<180^\circ$，因此都可行。`,
          ],
          retry: ['Pair each angle with its opposite side. After finding one angle, test its supplement against the triangle angle sum.', '把每个角与其对边配对。求出一个角后，再用三角形内角和检查其补角是否可行。'],
        },
      ],
    },
    {
      id: 'three-dimensional-trigonometry',
      title: ['3D triangles and angles with a plane', '空间三角形与线面夹角'],
      notePage: 4,
      questions: [
        {
          id: 'ig0580-foundation-6-cuboid-space-diagonal',
          number: 13,
          skill: ['Find a cuboid’s space diagonal with Pythagoras', '用勾股定理求长方体体对角线'],
          context: tex`A cuboid has a horizontal rectangular base measuring $5\text{ cm}$ by $12\text{ cm}$. Its vertical height is $9\text{ cm}$.`,
          prompt: 'Find the exact length of a space diagonal of the cuboid.',
          answer: { type: 'choice', correct: 1, options: [
            tex`$13\text{ cm}$`, tex`$5\sqrt{10}\text{ cm}$`, tex`$15\text{ cm}$`, tex`$26\text{ cm}$`,
          ] },
          marks: 1,
          seconds: 55,
          solution: [
            tex`The base diagonal is $\sqrt{5^2+12^2}=13\text{ cm}$.
It is perpendicular to the vertical edge. The space diagonal is $\sqrt{13^2+9^2}=\sqrt{250}=5\sqrt{10}\text{ cm}$.`,
            tex`底面对角线长为 $\sqrt{5^2+12^2}=13\text{ cm}$。
底面对角线与竖直棱垂直。体对角线长为 $\sqrt{13^2+9^2}=\sqrt{250}=5\sqrt{10}\text{ cm}$。`,
          ],
          retry: ['Find the diagonal of the base. Then use it with the vertical height in another right-angled triangle.', '先求底面对角线，再与竖直高度组成另一个直角三角形。'],
          optionRetry: [
            ['This is the base diagonal. Now include the vertical height in a second application of Pythagoras.', '这是底面对角线。接下来把竖直高度纳入第二次勾股计算。'],
            null,
            ['This is a diagonal of a side face. The space diagonal extends across the base and up the height.', '这是一张侧面的对角线。体对角线横跨整个底面，并延伸到顶面。'],
            ['Adding the three edge lengths gives a path along the edges. Use the straight-line distance.', '三条棱的长度相加得到沿棱走的路程。题目需要两顶点之间的直线距离。'],
          ],
        },
        {
          id: 'ig0580-foundation-6-line-plane-angle-project',
          number: 14,
          skill: ['Identify the line-to-plane angle using the projection', '用正投影识别线面夹角'],
          context: tex`$ABCD$ is the rectangular base of a cuboid, with vertices in order. $T$ is the top vertex directly above $C$.`,
          prompt: tex`Which angle is the angle between $AT$ and the base plane?`,
          answer: { type: 'choice', correct: 3, options: [
            tex`$\angle BAT$`, tex`$\angle CAT+\angle TAB$`, tex`$\angle ATC$`, tex`$\angle TAC$`,
          ] },
          marks: 1,
          seconds: 50,
          solution: [
            tex`$A$ is in the base and the perpendicular from $T$ meets the base at $C$. The projection of $AT$ is therefore $AC$.
The angle between $AT$ and $AC$ is $\angle TAC$.`,
            tex`$A$ 在底面上，从 $T$ 作底面的垂线，垂足是 $C$。所以 $AT$ 在底面上的正投影是 $AC$。
$AT$ 与 $AC$ 的夹角是 $\angle TAC$。`,
          ],
          retry: [tex`Keep the end at $A$. Drop the other end of the sloping line vertically to the base.`, tex`保留 $A$ 点，再把斜线的另一端竖直投影到底面。`],
          optionRetry: [
            [tex`$AB$ lies in the base, but it does not join $A$ to the foot of the perpendicular from $T$.`, tex`$AB$ 在底面内，但没有连接 $A$ 和 $T$ 的垂足。`],
            [tex`One angle between the line and its projection is sufficient. Find which base segment is the projection of $AT$.`, tex`只需求斜线与正投影之间的一个角。先确定哪条底面线段是 $AT$ 的投影。`],
            [tex`This is measured from the vertical edge at $T$. Use the projected line in the base plane.`, tex`这是在 $T$ 点相对于竖直棱量出的角。应使用底面内的投影线。`],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-6-calculate-angle-to-plane',
          number: 15,
          skill: ['Calculate the angle between a space diagonal and a base', '计算体对角线与底面的夹角'],
          context: tex`A cuboid has a base measuring $3\text{ cm}$ by $4\text{ cm}$ and a vertical height of $7\text{ cm}$.`,
          prompt: 'Find the angle between a space diagonal and the base plane. Give your answer correct to 1 decimal place.',
          answer: { type: 'number', expected: 54.5, unit: 'degree' },
          marks: 3,
          seconds: 90,
          solution: [
            tex`The projection of the space diagonal onto the base is the base diagonal, of length $\sqrt{3^2+4^2}=5\text{ cm}$.
In the vertical right-angled triangle, $\tan\theta=\dfrac{7}{5}$.
$\theta=\tan^{-1}\left(\dfrac{7}{5}\right)=54.5^\circ$ to 1 decimal place.`,
            tex`体对角线在底面上的正投影是底面对角线，长为 $\sqrt{3^2+4^2}=5\text{ cm}$。
在竖直平面内的直角三角形中，$\tan\theta=\dfrac{7}{5}$。
$\theta=\tan^{-1}\left(\dfrac{7}{5}\right)=54.5^\circ$（保留一位小数）。`,
          ],
          retry: ['Use the base diagonal as the adjacent side. The vertical height is the opposite side.', '用底面对角线作邻边，竖直高度作对边。'],
        },
      ],
    },
    {
      id: 'bearings-applications',
      title: ['Bearings applications', '方位角的应用'],
      notePage: 4,
      questions: [
        {
          id: 'ig0580-foundation-6-reverse-bearing',
          number: 16,
          skill: ['Find a reverse bearing', '求反向方位角'],
          context: tex`The bearing of harbour $B$ from harbour $A$ is $152^\circ$.`,
          prompt: tex`Find the bearing of $A$ from $B$.`,
          answer: { type: 'choice', correct: 2, options: [
            tex`$028^\circ$`, tex`$208^\circ$`, tex`$332^\circ$`, tex`$152^\circ$`,
          ] },
          marks: 1,
          seconds: 40,
          solution: [
            tex`From $B$ the direction to $A$ is opposite to the direction from $A$ to $B$.
Turn through $180^\circ$: $152^\circ+180^\circ=332^\circ$.`,
            tex`从 $B$ 看 $A$ 的方向与从 $A$ 看 $B$ 的方向相反。
转过 $180^\circ$，得 $152^\circ+180^\circ=332^\circ$。`,
          ],
          retry: ['Reverse the travel direction by a half-turn, then express the result clockwise from north.', '把行进方向旋转半圈，再从正北方向顺时针表示结果。'],
          optionRetry: [
            [tex`This is the size of the acute angle with the north–south line. The return direction is west of north.`, '这只是与南北线所成锐角的大小。返回方向在正北的西侧。'],
            ['This reflects the original direction across the north–south line. The return direction is a half-turn away.', '这相当于把原方向关于南北线反射。返回方向应与原方向相差半圈。'],
            null,
            ['This gives the outward bearing. Use the direction seen from the other harbour.', '这是出发时的方位角。题目要求从另一座港口出发的方向。'],
          ],
        },
        {
          id: 'ig0580-foundation-6-bearing-eastward-component',
          number: 17,
          skill: ['Choose the correct trigonometric expression for eastward displacement', '为向东位移选择正确的三角算式'],
          context: tex`A boat travels $20\text{ km}$ on a bearing of $140^\circ$.`,
          prompt: 'Which expression gives the distance travelled east?',
          answer: { type: 'choice', correct: 1, options: [
            tex`$20\cos40^\circ\text{ km}$`, tex`$20\sin40^\circ\text{ km}$`,
            tex`$20\tan40^\circ\text{ km}$`, tex`$20\cos140^\circ\text{ km}$`,
          ] },
          marks: 1,
          seconds: 50,
          solution: [
            tex`The route is $180^\circ-140^\circ=40^\circ$ east of south.
The eastward distance is opposite this acute angle and the route is the hypotenuse, so the distance is $20\sin40^\circ\text{ km}$.`,
            tex`航向在正南偏东 $180^\circ-140^\circ=40^\circ$。
向东的距离是该锐角的对边，航程是斜边，所以向东的距离为 $20\sin40^\circ\text{ km}$。`,
          ],
          retry: ['Mark the acute angle between the route and due south. Identify the side opposite that angle.', '标出航线与正南方向之间的锐角，找出这个角的对边。'],
          optionRetry: [
            ['This gives the southward distance, adjacent to the acute angle with due south.', '这是向南的距离，也就是航线与正南方向夹角的邻边。'],
            null,
            ['Tangent relates the eastward and southward legs. The given length is the hypotenuse.', '正切联系向东和向南的两条直角边。题目给出的长度是斜边。'],
            ['This gives a signed northward component, which is negative. The question asks for the eastward distance.', '这个式子给出带符号的向北分量，结果为负。题目需要向东的距离。'],
          ],
        },
        {
          id: 'ig0580-foundation-6-bearing-from-east-and-south',
          number: 18,
          skill: ['Calculate a southeast bearing from perpendicular distances', '用正交距离求东南方向的方位角'],
          context: tex`A hiker walks $9\text{ km}$ due east from $P$ and then $12\text{ km}$ due south to $Q$.`,
          prompt: tex`Find the bearing of $Q$ from $P$. Give your answer correct to 1 decimal place.`,
          answer: { type: 'number', expected: 143.1, unit: 'degree' },
          marks: 3,
          seconds: 85,
          solution: [
            tex`From $P$, point $Q$ is $9\text{ km}$ east and $12\text{ km}$ south. Let $\alpha$ be the acute angle from due south towards east.
$\tan\alpha=\dfrac{9}{12}$, so $\alpha=\tan^{-1}\left(\dfrac{9}{12}\right)$.
The clockwise bearing from north is $180^\circ-\alpha=143.1^\circ$ to 1 decimal place.`,
            tex`从 $P$ 看，$Q$ 位于向东 $9\text{ km}$、向南 $12\text{ km}$ 的位置。设从正南往东的锐角为 $\alpha$。
$\tan\alpha=\dfrac{9}{12}$，所以 $\alpha=\tan^{-1}\left(\dfrac{9}{12}\right)$。
从正北顺时针量出的方位角为 $180^\circ-\alpha=143.1^\circ$（保留一位小数）。`,
          ],
          retry: ['The final bearing is between due east and due south. First find the acute angle from due south.', '最终的方位角在正东与正南之间。先求相对于正南的锐角。'],
        },
      ],
    },
  ],
}
