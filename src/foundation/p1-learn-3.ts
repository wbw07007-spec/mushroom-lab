import type { P1LearningGroup } from './p1-learning-types.ts'
import type { QuestionTranslation } from './types.ts'

const tex = String.raw

export const groups: readonly P1LearningGroup[] = [
  {
    title: ['3.1–3.3 · Distance, midpoint and lines', '3.1–3.3 · 距离、中点与直线'],
    lessons: [
      {
        id: 'distance',
        title: ['Distance between two points', '两点间的距离'],
        objective: ['Find the exact length of a segment from its endpoints.', '由两个端点的坐标求线段长度的精确值。'],
        rule: [
          tex`Treat the segment as the hypotenuse of a right-angled triangle. Then $AB=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$.`,
          tex`把线段看作直角三角形的斜边，由勾股定理得 $AB=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$。`,
        ],
        notePage: 7,
        example: {
          prompt: [tex`Find the distance between $A(-2,3)$ and $B(4,-1)$.`, tex`求 $A(-2,3)$ 与 $B(4,-1)$ 之间的距离。`],
          steps: [
            {
              math: tex`\Delta x=4-(-2)=6`,
              reason: [tex`From $A$ to $B$, move six units to the right.`, tex`从 $A$ 到 $B$，水平方向向右移动 6 个单位。`],
            },
            {
              math: tex`\Delta y=-1-3=-4`,
              reason: ['The downward change is negative. The vertical side has length four.', '向下移动，纵坐标的变化量为负。竖直边的长度为 4。'],
            },
            {
              math: tex`AB^2=6^2+(-4)^2=52`,
              reason: ['Square each change before adding.', '将两个变化量分别平方再相加。'],
            },
            {
              math: tex`AB=\sqrt{52}=2\sqrt{13}`,
              reason: ['Take the positive square root and simplify the surd.', '长度为正，取正平方根并化简根式。'],
            },
          ],
          diagram: {
            afterStep: 2,
            prediction: ['Which side is the hypotenuse?', '哪一条边是斜边？'],
            figure: {
              type: 'coordinate-grid', xBounds: [-3, 5], yBounds: [-2, 4],
              points: [{ x: -2, y: 3, label: 'A' }, { x: 4, y: -1, label: 'B' }],
              segments: [[[-2, 3], [4, -1]]],
              guides: [[[-2, 3], [4, 3]], [[4, 3], [4, -1]]],
            },
          },
        },
        practice: [
          {
            id: 'p1-learn-3-distance-expression',
            number: 1,
            skill: ['Choose the expression for a distance', '辨认两点间距离的算式'],
            context: tex`From $C$ to $D$ the change in $x$ is $4$ and the change in $y$ is $-3$.`,
            prompt: tex`Which expression gives the length of $CD$?`,
            answer: {
              type: 'choice',
              options: [tex`$4+3$`, tex`$4^2+(-3)^2$`, tex`$\sqrt{4^2+(-3)^2}$`, tex`$\sqrt{4^2-3^2}$`],
              correct: 2,
            },
            optionRetry: [
              ['This adds the lengths of the two short sides. Which side joins the endpoints directly?', '你算的是两条直角边的长度之和。哪条边直接连接两个端点？'],
              [tex`That is $CD^2$. How do you recover a length from its square?`, tex`这是 $CD^2$。如何由长度的平方求长度？`],
              null,
              [tex`Check the sign of $(-3)^2$ before adding the squares.`, tex`相加之前先判断 $(-3)^2$ 的正负。`],
            ],
            marks: 1,
            seconds: 30,
            solution: [
              tex`By Pythagoras, $CD^2=4^2+(-3)^2$. Taking the positive square root gives $CD=\sqrt{4^2+(-3)^2}=5$.`,
              tex`由勾股定理，$CD^2=4^2+(-3)^2$。取正平方根，得 $CD=\sqrt{4^2+(-3)^2}=5$。`,
            ],
            retry: ['Draw a right-angled triangle with the two changes along its shorter sides.', '将横、纵坐标的变化量标在两条直角边上，再判断所求的边。'],
          },
          'p1-foundation-3-distance',
        ],
      },
      {
        id: 'midpoint',
        title: ['Midpoint of a segment', '线段的中点'],
        objective: ['Find both coordinates of the point halfway along a segment.', '求出线段中点的横坐标和纵坐标。'],
        rule: [
          tex`Average the coordinates separately to get $M=\left(\dfrac{x_1+x_2}{2},\dfrac{y_1+y_2}{2}\right)$.`,
          tex`横、纵坐标分别取平均值，得 $M=\left(\dfrac{x_1+x_2}{2},\dfrac{y_1+y_2}{2}\right)$。`,
        ],
        notePage: 7,
        example: {
          prompt: [tex`Find the midpoint $M$ of the segment joining $A(-2,3)$ and $B(4,-1)$.`, tex`求连接 $A(-2,3)$ 和 $B(4,-1)$ 的线段的中点 $M$。`],
          steps: [
            { math: tex`x_M=\dfrac{-2+4}{2}=1`, reason: ['Average the two horizontal coordinates.', '求两个横坐标的平均值。'] },
            { math: tex`y_M=\dfrac{3+(-1)}{2}=1`, reason: ['Add the signed vertical coordinates before halving.', '保留纵坐标的正负号，先相加再除以 2。'] },
            { math: tex`M=(1,1)`, reason: ['Write the horizontal coordinate first.', '先写横坐标，再写纵坐标。'] },
          ],
        },
        practice: [
          'p1-foundation-3-midpoint',
          {
            id: 'p1-learn-3-midpoint-input',
            number: 2,
            skill: ['Calculate the midpoint', '求中点坐标'],
            prompt: tex`Find the midpoint of the segment joining $P(-7,-2)$ and $Q(3,9)$.`,
            answer: { type: 'point', expected: [-2, 3.5] },
            marks: 1,
            seconds: 40,
            solution: [
              tex`Average the coordinates in pairs. $M=\left(\dfrac{-7+3}{2},\dfrac{-2+9}{2}\right)=\left(-2,\dfrac72\right)$.`,
              tex`分别对横、纵坐标取平均值，得 $M=\left(\dfrac{-7+3}{2},\dfrac{-2+9}{2}\right)=\left(-2,\dfrac72\right)$。`,
            ],
            retry: ['Add each pair of coordinates before dividing by two.', '横坐标相加、纵坐标相加，再分别除以 2。'],
            componentRetry: [
              [tex`Average $-7$ and $3$. Is the midpoint left or right of the vertical axis?`, tex`求 $-7$ 与 $3$ 的平均值。中点在纵轴左边还是右边？`],
              [tex`The sum of $-2$ and $9$ is odd. Keep the fraction when you halve it.`, tex`$-2$ 与 $9$ 的和是奇数，除以 2 时保留分数。`],
            ],
          },
        ],
      },
      {
        id: 'gradient',
        title: ['Gradient from two points', '由两点求斜率'],
        objective: ['Find a gradient and check its sign against the direction of the line.', '求直线的斜率，并根据直线的走向核对正负号。'],
        rule: [
          tex`For $x_2\ne x_1$, use $m=\dfrac{y_2-y_1}{x_2-x_1}$. Subtract in the same order above and below the fraction bar.`,
          tex`当 $x_2\ne x_1$ 时，$m=\dfrac{y_2-y_1}{x_2-x_1}$。分子与分母中两点的相减顺序要一致。`,
        ],
        notePage: 7,
        example: {
          prompt: [tex`Find the gradient of the line through $A(-2,3)$ and $B(4,-1)$.`, tex`求过 $A(-2,3)$ 和 $B(4,-1)$ 的直线的斜率。`],
          steps: [
            { math: tex`m=\dfrac{-1-3}{4-(-2)}`, reason: [tex`Subtract the coordinates of $A$ from those of $B$ in both differences.`, tex`两个差都用 $B$ 的坐标减去 $A$ 的对应坐标。`] },
            { math: tex`m=\dfrac{-4}{6}=-\dfrac23`, reason: ['The line falls as you move to the right, so the gradient is negative.', '从左向右看，直线下降，斜率为负。'] },
          ],
          diagram: {
            afterStep: 1,
            prediction: ['As you move to the right, does the line rise or fall?', '从左向右看，直线上升还是下降？'],
            figure: {
              type: 'coordinate-grid', xBounds: [-3, 5], yBounds: [-2, 4],
              points: [{ x: -2, y: 3, label: 'A' }, { x: 4, y: -1, label: 'B' }],
              segments: [[[-3, 11 / 3], [5, -5 / 3]]],
              guides: [[[-2, 3], [4, 3]], [[4, 3], [4, -1]]],
            },
          },
        },
        practice: [
          'p1-foundation-3-gradient-two-points',
          {
            id: 'p1-learn-3-gradient-input',
            number: 2,
            skill: ['Calculate a gradient from two points', '由两点求直线的斜率'],
            prompt: tex`Find the gradient of the line through $P(4,3)$ and $Q(-2,-6)$.`,
            answer: { type: 'exact', expected: '3/2' },
            marks: 1,
            seconds: 40,
            solution: [
              tex`From $P$ to $Q$, both changes are negative. $m=\dfrac{-6-3}{-2-4}=\dfrac{-9}{-6}=\dfrac32$.`,
              tex`从 $P$ 到 $Q$，横、纵坐标的变化量都为负，故 $m=\dfrac{-6-3}{-2-4}=\dfrac{-9}{-6}=\dfrac32$。`,
            ],
            retry: [tex`Put the change in $y$ on top. If you start at $P$, which way does each coordinate change?`, tex`分子写 $y$ 的变化量。从 $P$ 出发时，两个坐标各向哪个方向变化？`],
          },
        ],
      },
      {
        id: 'axis-parallel-lines',
        title: ['Horizontal and vertical lines', '水平线和竖直线'],
        objective: ['Write an equation by identifying the coordinate that stays fixed.', '判断哪个坐标保持不变，据此写出直线方程。'],
        rule: [
          tex`Through $(a,b)$ the horizontal line is $y=b$ with gradient zero. The vertical line is $x=a$ and its gradient is undefined.`,
          tex`过 $(a,b)$ 的水平线为 $y=b$，斜率为零。过该点的竖直线为 $x=a$，斜率不存在。`,
        ],
        notePage: 7,
        example: {
          prompt: [tex`Find the equation of the line through $P(-3,2)$ parallel to the $x$-axis.`, tex`求过 $P(-3,2)$ 且平行于 $x$ 轴的直线方程。`],
          steps: [
            { math: tex`\Delta y=0`, reason: ['Moving horizontally leaves the height unchanged.', '水平移动时，高度保持不变。'] },
            { math: tex`y=2`, reason: [tex`Every point has the same $y$-coordinate as $P$.`, tex`直线上每一点的纵坐标都与 $P$ 相同。`] },
          ],
        },
        practice: [
          'p1-foundation-3-horizontal-equation',
          'p1-foundation-3-vertical-equation',
          {
            id: 'p1-learn-3-vertical-line',
            number: 3,
            skill: ['Write the equation of a vertical line', '写出竖直线的方程'],
            prompt: tex`Find the equation of the line through $(-6,1)$ parallel to the $y$-axis.`,
            answer: { type: 'line', expected: 'x=-6' },
            marks: 1,
            seconds: 30,
            solution: [
              tex`Moving parallel to the $y$-axis leaves $x$ fixed. Substituting the given point gives $x=-6$.`,
              tex`平行于 $y$ 轴移动时，$x$ 不变。代入已知点，得 $x=-6$。`,
            ],
            retry: ['Imagine moving straight up from the point. Which coordinate stays the same?', '从已知点竖直向上移动，哪个坐标始终不变？'],
          },
        ],
      },
      {
        id: 'point-and-gradient',
        title: ['Parallel lines and point–slope form', '平行线与点斜式'],
        objective: ['Use a known gradient to write the equation through a given point.', '根据已知斜率和直线上的一点写出方程。'],
        rule: [
          tex`Distinct parallel lines have equal gradients when both gradients exist. For gradient $m$ through $(x_1,y_1)$, use $y-y_1=m(x-x_1)$.`,
          tex`两条平行直线的斜率若存在，则斜率相等。过 $(x_1,y_1)$ 且斜率为 $m$ 的直线满足 $y-y_1=m(x-x_1)$。`,
        ],
        notePage: 7,
        example: {
          prompt: [tex`Find the equation of the line through $(3,-2)$ parallel to $y=2x+1$.`, tex`求过 $(3,-2)$ 且平行于 $y=2x+1$ 的直线方程。`],
          steps: [
            { math: tex`m=2`, reason: [tex`Read the gradient from the coefficient of $x$ in the given line.`, tex`由已知直线中 $x$ 的系数读出平行线的斜率。`] },
            { math: tex`y+2=2(x-3)`, reason: [tex`Substitute $(3,-2)$ into point–slope form. Here $y-(-2)=y+2$.`, tex`将 $(3,-2)$ 代入点斜式，注意 $y-(-2)=y+2$。`] },
            { math: tex`y=2x-8`, reason: ['Expand the brackets and subtract two from both sides.', '展开括号，两边同时减去 2。'] },
          ],
        },
        practice: ['p1-foundation-3-identify-parallel-line', 'p1-foundation-3-point-slope-equation'],
      },
      {
        id: 'perpendicular-bisector',
        title: ['Perpendicular bisector', '垂直平分线'],
        objective: ['Write the line perpendicular to a segment through its midpoint.', '写出过线段中点且垂直于该线段的直线方程。'],
        rule: [
          tex`Find the midpoint and the perpendicular gradient. For two perpendicular lines with defined gradients, $m_1m_2=-1$. A horizontal and a vertical line are also perpendicular.`,
          tex`先求中点和垂线的斜率。两条互相垂直的直线若斜率都存在，则 $m_1m_2=-1$。水平线和竖直线也互相垂直。`,
        ],
        notePage: 7,
        example: {
          prompt: [tex`Find the perpendicular bisector of the segment from $A(-2,3)$ to $B(4,-1)$.`, tex`求以 $A(-2,3)$ 和 $B(4,-1)$ 为端点的线段的垂直平分线方程。`],
          steps: [
            { math: tex`M=\left(\dfrac{-2+4}{2},\dfrac{3-1}{2}\right)=(1,1)`, reason: ['The perpendicular bisector passes through the midpoint.', '垂直平分线经过线段中点。'] },
            { math: tex`m_{AB}=\dfrac{-1-3}{4-(-2)}=-\dfrac23`, reason: ['Find the gradient of the original segment.', '先求原线段的斜率。'] },
            { math: tex`m_{\perp}=-\dfrac{1}{m_{AB}}=\dfrac32`, reason: ['Take the negative reciprocal to get the perpendicular gradient.', '取原斜率的负倒数，得到垂线的斜率。'] },
            { math: tex`y-1=\dfrac32(x-1)`, reason: [tex`Use $M$ as the known point in point–slope form.`, tex`把中点 $M$ 作为已知点代入点斜式。`] },
          ],
          diagram: {
            afterStep: 3,
            prediction: [tex`Which point must the perpendicular pass through to bisect $AB$?`, tex`要平分 $AB$，垂线必须经过哪个点？`],
            figure: {
              type: 'coordinate-grid', xBounds: [-3, 5], yBounds: [-2, 4],
              points: [{ x: -2, y: 3, label: 'A' }, { x: 4, y: -1, label: 'B' }, { x: 1, y: 1, label: 'M' }],
              segments: [[[-2, 3], [4, -1]]],
              guides: [[[-1, -2], [3, 4]]],
            },
          },
        },
        practice: ['p1-foundation-3-perpendicular-gradient', 'p1-foundation-3-perpendicular-bisector-equation'],
      },
    ],
  },
  {
    title: ['3.4–3.5 · Circles, tangents and intersections', '3.4–3.5 · 圆、切线与交点'],
    lessons: [
      {
        id: 'circle-equation',
        title: ['Centre and radius of a circle', '圆心与半径'],
        objective: ['Complete the squares to read the centre and radius.', '分别配方，读出圆心和半径。'],
        rule: [
          tex`In $(x-a)^2+(y-b)^2=r^2$, the centre is $(a,b)$. Take the positive square root of the right-hand side for the radius.`,
          tex`圆的标准方程 $(x-a)^2+(y-b)^2=r^2$ 中，圆心是 $(a,b)$。对等号右边的数取正平方根，得到半径。`,
        ],
        notePage: 8,
        example: {
          prompt: [tex`Find the centre and radius of $x^2+y^2-8x+2y-8=0$.`, tex`求圆 $x^2+y^2-8x+2y-8=0$ 的圆心和半径。`],
          steps: [
            { math: tex`(x^2-8x)+(y^2+2y)=8`, reason: ['Group the terms in each variable and move the constant to the right.', '将同一变量的项放在一起，把常数项移到右边。'] },
            { math: tex`(x-4)^2-16+(y+1)^2-1=8`, reason: [tex`Halve each linear coefficient and subtract the square of each half.`, tex`将两个一次项系数分别减半，配方后减去各自补入的平方项。`] },
            { math: tex`(x-4)^2+(y+1)^2=25`, reason: [tex`Add $16+1$ to both sides.`, tex`两边同时加上 $16+1$。`] },
            { math: tex`C=(4,-1),\qquad r=\sqrt{25}=5`, reason: ['The centre makes both brackets zero. The right-hand side gives the radius squared.', '令两个括号内的式子分别为零得到圆心。等号右边是半径的平方。'] },
          ],
        },
        practice: ['p1-foundation-3-circle-centre', 'p1-foundation-3-circle-radius', 'p1-foundation-3-complete-squares-centre'],
      },
      {
        id: 'chord-bisector',
        title: ['Perpendicular bisector of a chord', '弦的垂直平分线'],
        objective: ['Find the line through the centre and the midpoint of a chord that is not a diameter.', '对非直径的弦，求经过圆心与弦中点的直线方程。'],
        rule: [
          tex`The two ends of a chord are equally far from the centre. The centre therefore lies on its perpendicular bisector.`,
          '弦的两个端点到圆心的距离都等于半径，所以圆心在弦的垂直平分线上。',
        ],
        notePage: 8,
        example: {
          prompt: [tex`A circle with centre $O(1,1)$ has a chord with ends $A(-2,4)$ and $B(4,4)$. Find the perpendicular bisector of $AB$.`,
            tex`圆心为 $O(1,1)$，弦的端点为 $A(-2,4)$ 和 $B(4,4)$。求 $AB$ 的垂直平分线方程。`],
          steps: [
            { math: tex`M=\left(\dfrac{-2+4}{2},4\right)=(1,4)`, reason: ['The endpoints have equal heights, so only the horizontal coordinates need averaging.', '两个端点纵坐标相同，只需计算横坐标的平均值。'] },
            { math: tex`OA=OB\quad\Longrightarrow\quad OM\perp AB`, reason: ['The centre is equidistant from the endpoints, and the line through it and the midpoint bisects the chord at right angles.', '圆心到两个端点等距，圆心与弦中点的连线垂直平分这条弦。'] },
            { math: tex`x=1`, reason: [tex`The chord is horizontal, so its perpendicular bisector is the vertical line through $M$.`, tex`弦是水平的，所以垂直平分线是过 $M$ 的竖直线。`] },
          ],
          diagram: {
            afterStep: 1,
            prediction: [tex`What is the angle between $OM$ and $AB$?`, tex`$OM$ 与 $AB$ 的夹角是多少？`],
            figure: { type: 'circle', centralAngle: Math.PI / 2, highlight: 'chord', bisect: true },
          },
        },
        practice: [
          'p1-foundation-3-chord-bisector-property',
          {
            id: 'p1-learn-3-chord-bisector',
            number: 2,
            skill: ['Write the perpendicular bisector of a vertical chord', '写出竖直弦的垂直平分线方程'],
            context: tex`A circle has centre $O(-3,2)$. A chord $AB$ lies on $x=1$.`,
            prompt: tex`Find the equation of the perpendicular bisector of $AB$.`,
            answer: { type: 'line', expected: 'y=2' },
            marks: 1,
            seconds: 40,
            solution: [
              tex`The chord $x=1$ is vertical. Its perpendicular bisector is horizontal and passes through $O(-3,2)$, so its equation is $y=2$.`,
              tex`弦所在的直线 $x=1$ 竖直。弦的垂直平分线水平且过圆心 $O(-3,2)$，故方程为 $y=2$。`,
            ],
            retry: ['Sketch a vertical chord. Which coordinate stays fixed on the perpendicular through the centre?', '画一条竖直的弦。经过圆心且与弦垂直的直线上，哪个坐标保持不变？'],
          },
        ],
      },
      {
        id: 'circle-tangent',
        title: ['Tangent at a point on a circle', '过圆上一点的切线'],
        objective: ['Find the tangent using the radius at the point of contact.', '利用过切点的半径求切线方程。'],
        rule: [
          tex`The tangent at $P$ is perpendicular to the radius $CP$. Use the gradient of the tangent and the coordinates of $P$ to write its equation.`,
          tex`过切点 $P$ 的切线垂直于半径 $CP$。求出切线的斜率后，用切点 $P$ 的坐标写方程。`,
        ],
        notePage: 8,
        example: {
          prompt: [tex`A circle with centre $C(-2,1)$ passes through $P(2,3)$. Find the equation of the tangent at $P$.`,
            tex`圆心为 $C(-2,1)$ 的圆经过 $P(2,3)$。求圆在 $P$ 点处的切线方程。`],
          steps: [
            { math: tex`m_{CP}=\dfrac{3-1}{2-(-2)}=\dfrac12`, reason: ['Use the centre and the point of contact to find the gradient of the radius.', '用圆心和切点的坐标求半径所在直线的斜率。'] },
            { math: tex`m_{\mathrm{tan}}=-\dfrac{1}{\frac12}=-2`, reason: ['Perpendicular gradients have product negative one when both exist.', '切线与半径垂直，此处两条直线的斜率之积为负一。'] },
            { math: tex`y-3=-2(x-2)`, reason: [tex`Use the point of contact $P(2,3)$ in the line equation.`, tex`将切点 $P(2,3)$ 代入点斜式。`] },
          ],
        },
        practice: [
          {
            id: 'p1-learn-3-vertical-tangent',
            number: 1,
            skill: ['Identify a vertical tangent', '辨认竖直切线'],
            context: tex`A circle with centre $C(1,2)$ passes through $P(-4,2)$.`,
            prompt: tex`Which line is the tangent at $P$?`,
            answer: { type: 'choice', options: [tex`$y=2$`, tex`$x=-4$`, tex`$x=1$`, tex`$x=4$`], correct: 1 },
            optionRetry: [
              [tex`That line contains the radius $CP$. How should the tangent meet it?`, tex`这条直线经过半径 $CP$ 的两个端点。切线应与半径成什么角度？`],
              null,
              [tex`This line passes through the centre. The tangent must pass through $P$.`, tex`这条直线过圆心。切线应经过切点 $P$。`],
              [tex`Check the sign of the horizontal coordinate of $P$.`, tex`检查切点 $P$ 横坐标的正负号。`],
            ],
            marks: 1,
            seconds: 30,
            solution: [
              tex`Both $C$ and $P$ have height $2$, so $CP$ is horizontal. Its perpendicular through $P$ is $x=-4$.`,
              tex`$C$ 和 $P$ 的纵坐标都为 $2$，所以 $CP$ 水平。过 $P$ 的垂线为 $x=-4$。`,
            ],
            retry: ['First identify the direction of the radius. The tangent meets it at right angles.', '先判断半径的方向，再找与半径垂直且经过切点的直线。'],
          },
          'p1-foundation-3-circle-tangent-equation',
        ],
      },
      {
        id: 'line-circle-intersections',
        title: ['Intersections of a line and a circle', '直线与圆的交点'],
        objective: ['Substitute the line equation into the circle equation to find the intersection points.', '把直线方程代入圆的方程，求出交点坐标。'],
        rule: [
          tex`After substitution, count distinct real roots of the quadratic. For $\Delta>0$ there are two intersections, for $\Delta=0$ one point of contact and for $\Delta<0$ no intersection.`,
          tex`代入后，二次方程不同实根的个数就是交点个数。$\Delta>0$ 时有两个交点，$\Delta=0$ 时相切，$\Delta<0$ 时没有交点。`,
        ],
        notePage: 8,
        example: {
          prompt: [tex`Find the points where $y=x+1$ meets $x^2+(y-1)^2=8$.`, tex`求直线 $y=x+1$ 与圆 $x^2+(y-1)^2=8$ 的交点。`],
          steps: [
            { math: tex`x^2+\big((x+1)-1\big)^2=8`, reason: [tex`Replace $y$ with $x+1$ inside the square.`, tex`将平方项中的 $y$ 整体换成 $x+1$。`] },
            { math: tex`2x^2=8\quad\Longrightarrow\quad x^2=4`, reason: [tex`Both squared terms simplify to $x^2$. Divide by two.`, tex`两个平方项都化为 $x^2$，再将两边同时除以 2。`] },
            { math: tex`x=-2\quad\text{or}\quad x=2`, reason: ['Keep both square roots. Each gives an intersection.', '保留正负两个平方根，各对应一个交点。'] },
            { math: tex`(-2,-1),\qquad (2,3)`, reason: [tex`Substitute each value into $y=x+1$ to recover its matching height.`, tex`将两个横坐标分别代入 $y=x+1$，求出对应的纵坐标。`] },
          ],
        },
        practice: [
          'p1-foundation-3-line-circle-intersection-count',
          'p1-foundation-3-recover-line-circle-intersection',
          'p1-foundation-3-substitute-line-into-circle',
        ],
      },
    ],
  },
]

export const translations: Readonly<Record<string, QuestionTranslation>> = {
  'p1-learn-3-distance-expression': {
    context: tex`从 $C$ 到 $D$，$x$ 的变化量为 $4$，$y$ 的变化量为 $-3$。`,
    prompt: tex`下列哪个算式表示 $CD$ 的长度？`,
  },
  'p1-foundation-3-distance': { prompt: tex`已知 $A(-4,1)$ 和 $B(2,4)$，求 $AB$ 长度的精确值。` },
  'p1-foundation-3-midpoint': { prompt: tex`求连接 $A(-5,6)$ 和 $B(2,-4)$ 的线段的中点。` },
  'p1-learn-3-midpoint-input': { prompt: tex`求连接 $P(-7,-2)$ 和 $Q(3,9)$ 的线段的中点。` },
  'p1-foundation-3-gradient-two-points': { prompt: tex`求过 $A(-3,5)$ 和 $B(5,-1)$ 的直线的斜率。` },
  'p1-learn-3-gradient-input': { prompt: tex`求过 $P(4,3)$ 和 $Q(-2,-6)$ 的直线的斜率。` },
  'p1-foundation-3-horizontal-equation': { prompt: tex`求过 $(3,-4)$ 的水平直线的方程。` },
  'p1-foundation-3-vertical-equation': { prompt: tex`求过 $(4,-3)$ 的竖直直线的方程。` },
  'p1-learn-3-vertical-line': { prompt: tex`求过 $(-6,1)$ 且平行于 $y$ 轴的直线方程。` },
  'p1-foundation-3-identify-parallel-line': { prompt: tex`哪条直线与 $y=-\dfrac35x-2$ 平行？` },
  'p1-foundation-3-point-slope-equation': { prompt: tex`求斜率为 $-\dfrac32$ 且过 $(-2,5)$ 的直线方程。` },
  'p1-foundation-3-perpendicular-gradient': { prompt: tex`已知一条直线的斜率是 $\dfrac27$，求其垂线的斜率。` },
  'p1-foundation-3-perpendicular-bisector-equation': {
    context: tex`一条线段的中点为 $(2,-3)$，斜率为 $-\dfrac14$。`,
    prompt: '求这条线段的垂直平分线方程。',
  },
  'p1-foundation-3-circle-centre': { prompt: tex`求圆 $(x+4)^2+(y-3)^2=25$ 的圆心坐标。` },
  'p1-foundation-3-circle-radius': { prompt: tex`求圆 $(x-1)^2+(y+5)^2=18$ 的半径的精确值。` },
  'p1-foundation-3-complete-squares-centre': {
    context: tex`一个圆的方程为 $x^2+y^2+6x-8y+9=0$。`,
    prompt: '求圆心坐标。',
  },
  'p1-foundation-3-chord-bisector-property': {
    context: tex`在以 $O$ 为圆心的圆中，弦 $AB$ 不经过 $O$。点 $M$ 是 $AB$ 的中点。`,
    prompt: '下列哪一个结论一定成立？',
  },
  'p1-learn-3-chord-bisector': {
    context: tex`一个圆的圆心为 $O(-3,2)$，弦 $AB$ 在直线 $x=1$ 上。`,
    prompt: tex`求 $AB$ 的垂直平分线方程。`,
  },
  'p1-learn-3-vertical-tangent': {
    context: tex`圆心为 $C(1,2)$ 的圆经过 $P(-4,2)$。`,
    prompt: tex`哪条直线是圆在 $P$ 点处的切线？`,
  },
  'p1-foundation-3-circle-tangent-equation': {
    context: tex`点 $P(5,3)$ 在圆心为 $C(2,-1)$ 的圆上。$CP$ 的斜率是 $\dfrac43$。`,
    prompt: tex`求圆在 $P$ 点处的切线方程。`,
  },
  'p1-foundation-3-line-circle-intersection-count': {
    context: tex`将一条直线的方程代入圆的方程，得 $2x^2+4x+2=0$。`,
    prompt: '这条直线与圆有几个交点？',
    options: [null, null, null, '无穷多个'],
  },
  'p1-foundation-3-recover-line-circle-intersection': {
    context: tex`直线 $y=x+2$ 与圆 $(x-1)^2+(y-2)^2=13$ 有一个交点的横坐标为 $x=-2$。`,
    prompt: '求这个交点的坐标。',
  },
  'p1-foundation-3-substitute-line-into-circle': {
    context: tex`一个交点的坐标满足 $(x-1)^2+(y-2)^2-13=0$ 和 $y=x+2$。`,
    prompt: tex`将 $y$ 的表达式代入 $(x-1)^2+(y-2)^2-13$，写出所得的关于 $x$ 的表达式。`,
  },
}
