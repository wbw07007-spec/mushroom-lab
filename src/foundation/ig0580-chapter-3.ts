import type { FoundationChapter } from './types.ts'

const tex = String.raw

export const ig0580Chapter3: FoundationChapter = {
  number: 3,
  title: ['Coordinate geometry', '坐标几何'],
  sections: [
    {
      id: 'coordinates-gradients-and-equations',
      title: ['Coordinates, gradients and line equations', '坐标、斜率与直线方程'],
      notePage: 1,
      questions: [
        {
          id: 'ig0580-foundation-3-read-signed-coordinates',
          number: 1,
          skill: ['Read both signed coordinates of a point', '读出点的两个带符号坐标'],
          prompt: tex`Write down the coordinates of $P$.`,
          figure: {
            type: 'coordinate-grid', xBounds: [-4, 4], yBounds: [-4, 4],
            points: [{ x: -3, y: 2, label: 'P' }],
          },
          answer: {
            type: 'choice', correct: 2,
            options: [tex`$(2,-3)$`, tex`$(3,2)$`, tex`$(-3,2)$`, tex`$(-3,-2)$`],
          },
          marks: 1,
          seconds: 30,
          solution: [
            tex`$P$ is three units left of the origin and two units above it.
Read the horizontal coordinate first, giving $P=(-3,2)$.`,
            tex`$P$ 在原点左侧三个单位、上方两个单位。
先写横坐标，再写纵坐标，得 $P=(-3,2)$。`,
          ],
          retry: [
            'Read the horizontal coordinate first. Then read the vertical coordinate.',
            '先读横坐标，再读纵坐标。',
          ],
          optionRetry: [
            [tex`The two values are present but their order is reversed. Write the point as $(x,y)$.`,
              tex`两个数值都已找到，但顺序写反了。坐标要按 $(x,y)$ 书写。`],
            ['The horizontal distance is correct. A point left of the vertical axis has a negative horizontal coordinate.',
              '水平方向的距离正确。纵轴左侧的点，其横坐标为负。'],
            null,
            ['The horizontal coordinate is correct. A point above the horizontal axis has a positive vertical coordinate.',
              '横坐标正确。横轴上方的点，其纵坐标为正。'],
          ],
        },
        {
          id: 'ig0580-foundation-3-read-negative-gradient',
          number: 2,
          skill: ['Find a negative gradient from plotted points', '用图上的点求负斜率'],
          prompt: tex`Find the gradient of the line through $A$ and $B$.`,
          figure: {
            type: 'coordinate-grid', xBounds: [-5, 4], yBounds: [-5, 5],
            points: [{ x: -3, y: 3, label: 'A' }, { x: 1, y: -3, label: 'B' }],
            segments: [[[-4, 4.5], [2, -4.5]]],
          },
          solutionFigure: {
            type: 'coordinate-grid', xBounds: [-5, 4], yBounds: [-5, 5],
            points: [{ x: -3, y: 3, label: 'A' }, { x: 1, y: 3, label: 'C' }, { x: 1, y: -3, label: 'B' }],
            segments: [[[-4, 4.5], [2, -4.5]]],
            guides: [[[-3, 3], [1, 3]], [[1, 3], [1, -3]]],
          },
          answer: {
            type: 'choice', correct: 3,
            options: [tex`$\dfrac{3}{2}$`, tex`$-\dfrac{2}{3}$`, tex`$-6$`, tex`$-\dfrac{3}{2}$`],
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`From $A$ to $B$, the horizontal change is $1-(-3)=4$ and the vertical change is $-3-3=-6$.
The gradient is $m=\dfrac{-6}{4}=-\dfrac{3}{2}$.`,
            tex`从 $A$ 到 $B$，横坐标的变化量为 $1-(-3)=4$，纵坐标的变化量为 $-3-3=-6$。
所以斜率为 $m=\dfrac{-6}{4}=-\dfrac{3}{2}$。`,
          ],
          retry: [
            'Move from the left point to the right point. Divide the signed vertical change by the horizontal change.',
            '从左侧的点移动到右侧的点，用带符号的竖直变化量除以水平变化量。',
          ],
          optionRetry: [
            ['The size is correct. As you move to the right, the line goes down. What sign does the vertical change have?',
              '斜率的大小正确。沿直线向右移动时，纵坐标下降。竖直变化量应带什么符号？'],
            ['The changes have been divided in the wrong order. The vertical change belongs on top.',
              '相除的顺序写反了。分子应是竖直变化量。'],
            ['This is the vertical change. Divide it by the horizontal change to find the gradient.',
              '这只是竖直变化量。还要除以水平变化量才能得到斜率。'],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-3-form-equation-from-graph',
          number: 3,
          skill: ['Find the equation of a straight-line graph', '根据直线图像求方程'],
          prompt: 'Find the equation of the line shown.',
          figure: {
            type: 'coordinate-grid', xBounds: [-5, 6], yBounds: [-2, 6],
            points: [{ x: -2, y: 1, label: 'A' }, { x: 4, y: 4, label: 'B' }],
            segments: [[[-5, -0.5], [6, 5]]],
          },
          answer: { type: 'line', expected: 'y=x/2+2' },
          marks: 2,
          seconds: 65,
          solution: [
            tex`Read $A=(-2,1)$ and $B=(4,4)$. The gradient is $m=\dfrac{4-1}{4-(-2)}=\dfrac{1}{2}$.
The line crosses the vertical axis at $(0,2)$, so $c=2$.
The equation is $y=\dfrac{x}{2}+2$.`,
            tex`从图中读得 $A=(-2,1)$、$B=(4,4)$。斜率为 $m=\dfrac{4-1}{4-(-2)}=\dfrac{1}{2}$。
直线与纵轴相交于 $(0,2)$，所以 $c=2$。
直线方程为 $y=\dfrac{x}{2}+2$。`,
          ],
          retry: [
            tex`Find the gradient from the two points. Then read the vertical intercept and use $y=mx+c$.`,
            tex`先用两点求斜率，再读出纵截距，并代入 $y=mx+c$。`,
          ],
        },
      ],
    },
    {
      id: 'length-and-midpoint',
      title: ['Length and midpoint of a line segment', '线段长度与中点'],
      notePage: 2,
      questions: [
        {
          id: 'ig0580-foundation-3-choose-distance-expression',
          number: 4,
          skill: ['Form a distance expression from two coordinates', '用两点坐标列出距离算式'],
          context: tex`$C=(-3,-2)$ and $D=(2,1)$.`,
          prompt: tex`Which expression gives the length of $CD$?`,
          answer: {
            type: 'choice', correct: 1,
            options: [
              tex`$5+3$`,
              tex`$\sqrt{5^2+3^2}$`,
              tex`$\sqrt{(2-3)^2+(1-2)^2}$`,
              tex`$\sqrt{5^2-3^2}$`,
            ],
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The horizontal and vertical changes are $2-(-3)=5$ and $1-(-2)=3$.
These give the two shorter sides of a right-angled triangle. Its hypotenuse is $CD=\sqrt{5^2+3^2}=\sqrt{34}$.`,
            tex`横、纵坐标的变化量分别为 $2-(-3)=5$ 和 $1-(-2)=3$。
它们给出直角三角形的两条直角边。斜边为 $CD=\sqrt{5^2+3^2}=\sqrt{34}$。`,
          ],
          retry: [
            'Find both coordinate differences with their signs. Use Pythagoras to find the hypotenuse.',
            '保留坐标的正负号，求出两个方向的变化量，再用勾股定理求斜边。',
          ],
          optionRetry: [
            ['This adds the horizontal and vertical lengths. The question asks for the direct distance between the points.',
              '这个式子把水平路程和竖直路程相加。题目要求的是两点间的直线距离。'],
            null,
            [tex`Keep the negative signs in the coordinates of $C$ when you form the two differences.`,
              tex`列出两个坐标差时，要保留 $C$ 两个坐标原有的负号。`],
            ['The unknown length is the hypotenuse. To find its square, add the squares of the two shorter sides.',
              '待求长度是斜边。求斜边的平方，应把两个直角边的平方相加。'],
          ],
        },
        {
          id: 'ig0580-foundation-3-find-midpoint-from-grid',
          number: 5,
          skill: ['Find the midpoint using signed coordinates', '用带符号坐标求中点'],
          prompt: tex`Find the coordinates of the midpoint of $PQ$.`,
          figure: {
            type: 'coordinate-grid', xBounds: [-5, 5], yBounds: [-4, 5],
            points: [{ x: -3, y: 4, label: 'P' }, { x: 4, y: -2, label: 'Q' }],
            segments: [[[-3, 4], [4, -2]]],
          },
          answer: {
            type: 'choice', correct: 0,
            options: [tex`$(0.5,1)$`, tex`$(3.5,1)$`, tex`$(3.5,-3)$`, tex`$(1,2)$`],
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`Read $P=(-3,4)$ and $Q=(4,-2)$.
Average the horizontal coordinates and the vertical coordinates separately.
The midpoint is $\left(\dfrac{-3+4}{2},\dfrac{4+(-2)}{2}\right)=(0.5,1)$.`,
            tex`从图中读得 $P=(-3,4)$、$Q=(4,-2)$。
分别求两个横坐标的平均值和两个纵坐标的平均值。
中点为 $\left(\dfrac{-3+4}{2},\dfrac{4+(-2)}{2}\right)=(0.5,1)$。`,
          ],
          retry: [
            'Write down the coordinates at each end. For each coordinate, take the mean of its two endpoint values.',
            '先读出两个端点的坐标，再分别求横坐标与纵坐标的平均值。',
          ],
          optionRetry: [
            null,
            [tex`Keep the sign of the first horizontal coordinate. It is $-3$.`,
              tex`保留第一个横坐标的负号。它是 $-3$。`],
            [tex`These are the changes from $P$ divided by two. To locate the midpoint, either add those changes to $P$ or average the two endpoint coordinates.`,
              tex`这两个数是从 $P$ 出发的变化量的一半。求中点的位置，可以把变化量加到 $P$ 的坐标上，也可以直接求端点坐标的平均值。`],
            ['You have added the two values for each coordinate. Divide each sum by two to find the mean.',
              '你已分别求出横坐标与纵坐标的和。每个和都要除以二，才是平均值。'],
          ],
        },
        {
          id: 'ig0580-foundation-3-find-exact-segment-length',
          number: 6,
          skill: ['Calculate the exact length of a line segment', '计算线段的精确长度'],
          context: tex`$R=(-3,1)$ and $S=(1,7)$.`,
          prompt: tex`Find the exact length of $RS$.`,
          solutionFigure: {
            type: 'coordinate-grid', xBounds: [-5, 4], yBounds: [-1, 8],
            points: [{ x: -3, y: 1, label: 'R' }, { x: 1, y: 7, label: 'S' }],
            segments: [[[-3, 1], [1, 7]]],
            guides: [[[-3, 1], [1, 1]], [[1, 1], [1, 7]]],
          },
          answer: { type: 'exact', expected: '2sqrt(13)' },
          marks: 2,
          seconds: 55,
          solution: [
            tex`The horizontal change is $1-(-3)=4$. The vertical change is $7-1=6$.
By Pythagoras, $RS=\sqrt{4^2+6^2}=\sqrt{52}=2\sqrt{13}$.`,
            tex`横坐标的变化量为 $1-(-3)=4$，纵坐标的变化量为 $7-1=6$。
由勾股定理，$RS=\sqrt{4^2+6^2}=\sqrt{52}=2\sqrt{13}$。`,
          ],
          retry: [
            'Find the horizontal and vertical changes. Square each change, add the squares and take the square root.',
            '求出横、纵坐标的变化量。把两个变化量分别平方，相加后再开平方。',
          ],
        },
      ],
    },
    {
      id: 'parallel-lines-and-perpendicular-bisectors',
      title: ['Parallel lines, perpendicular lines and bisectors', '平行线、垂线与垂直平分线'],
      notePage: 2,
      questions: [
        {
          id: 'ig0580-foundation-3-find-parallel-gradient',
          number: 7,
          skill: ['Find the gradient of a parallel line', '求平行线的斜率'],
          context: tex`A line is parallel to $3x-2y=8$.`,
          prompt: 'Find the gradient of this parallel line.',
          answer: {
            type: 'choice', correct: 2,
            options: [tex`$-\dfrac{3}{2}$`, tex`$\dfrac{2}{3}$`, tex`$\dfrac{3}{2}$`, tex`$-4$`],
          },
          marks: 1,
          seconds: 45,
          solution: [
            tex`Rearrange: $-2y=8-3x$, so $y=\dfrac{3}{2}x-4$.
Parallel lines have the same gradient, so the required gradient is $\dfrac{3}{2}$.`,
            tex`整理得 $-2y=8-3x$，所以 $y=\dfrac{3}{2}x-4$。
平行线斜率相同，所求斜率为 $\dfrac{3}{2}$。`,
          ],
          retry: [
            tex`Make $y$ the subject and read the coefficient of $x$. What is the gradient of a parallel line?`,
            tex`先变形为 $y$ 单独在等号一边的形式，再读 $x$ 的系数。平行线的斜率是什么？`,
          ],
          optionRetry: [
            [tex`After moving $3x$, the other side contains $-3x$. Check the sign when dividing by $-2$.`,
              tex`移项后另一边含 $-3x$。检查除以 $-2$ 后的符号。`],
            ['A parallel line keeps the gradient. There is no reciprocal step.',
              '平行线的斜率相同，直接保留原斜率。'],
            null,
            [tex`This is the intercept on the vertical axis. The coefficient of $x$ is the gradient.`,
              tex`这是纵截距。斜率是 $x$ 的系数。`],
          ],
        },
        {
          id: 'ig0580-foundation-3-take-negative-reciprocal',
          number: 8,
          skill: ['Find a perpendicular gradient as a negative reciprocal', '用负倒数求垂线斜率'],
          context: tex`A line is perpendicular to a line with gradient $-\dfrac{1}{3}$.`,
          prompt: 'Find the gradient of the perpendicular line.',
          answer: {
            type: 'choice', correct: 1,
            options: [tex`$-3$`, tex`$3$`, tex`$\dfrac{1}{3}$`, tex`$-\dfrac{1}{3}$`],
          },
          marks: 1,
          seconds: 35,
          solution: [
            tex`The two gradients multiply to $-1$.
With one gradient $-\dfrac{1}{3}$, the other is $-1\div\left(-\dfrac{1}{3}\right)=3$.`,
            tex`两条斜直线互相垂直时，它们的斜率乘积为 $-1$。
一个斜率为 $-\dfrac{1}{3}$，另一个为 $-1\div\left(-\dfrac{1}{3}\right)=3$。`,
          ],
          retry: ['Check that the product of your gradient and the given gradient is negative one.',
            '检查所求斜率与已知斜率的乘积是否为负一。'],
          optionRetry: [
            ['You took the reciprocal. Change its sign as well so the product of the gradients is negative.',
              '你已取倒数。还要改变符号，使两个斜率的乘积为负。'],
            null,
            ['You changed the sign. Now check how much the gradient must change for the product to be negative one.',
              '你已改变符号。再核对斜率的大小，使两个斜率的乘积为负一。'],
            ['Keeping the same gradient gives parallel lines. Use the negative reciprocal for perpendicular lines.',
              '保留相同斜率会得到平行线。垂线的斜率要取原斜率的负倒数。'],
          ],
        },
        {
          id: 'ig0580-foundation-3-form-perpendicular-bisector',
          number: 9,
          skill: ['Form the equation of a perpendicular bisector', '求线段垂直平分线的方程'],
          context: tex`The endpoints of a line segment are $A=(-4,-1)$ and $B=(2,3)$.`,
          prompt: tex`Find the equation of the perpendicular bisector of $AB$.`,
          answer: { type: 'line', expected: 'y=-3x/2-1/2' },
          solutionFigure: {
            type: 'coordinate-grid', xBounds: [-5, 4], yBounds: [-6, 5],
            points: [{ x: -4, y: -1, label: 'A' }, { x: 2, y: 3, label: 'B' }, { x: -1, y: 1, label: 'M' }],
            segments: [[[-4, -1], [2, 3]], [[-3, 4], [3, -5]]],
          },
          marks: 3,
          seconds: 90,
          solution: [
            tex`The midpoint of $AB$ is $M=\left(\dfrac{-4+2}{2},\dfrac{-1+3}{2}\right)=(-1,1)$.
The gradient of $AB$ is $\dfrac{3-(-1)}{2-(-4)}=\dfrac{2}{3}$, so the perpendicular gradient is $-\dfrac{3}{2}$.
Use this gradient and the midpoint: $y-1=-\dfrac{3}{2}(x+1)$.
The equation is $y=-\dfrac{3}{2}x-\dfrac{1}{2}$, or $3x+2y=-1$.`,
            tex`$AB$ 的中点为 $M=\left(\dfrac{-4+2}{2},\dfrac{-1+3}{2}\right)=(-1,1)$。
$AB$ 的斜率为 $\dfrac{3-(-1)}{2-(-4)}=\dfrac{2}{3}$，垂直平分线的斜率为 $-\dfrac{3}{2}$。
用中点和垂直斜率列式：$y-1=-\dfrac{3}{2}(x+1)$。
所求方程为 $y=-\dfrac{3}{2}x-\dfrac{1}{2}$，也可写成 $3x+2y=-1$。`,
          ],
          retry: [
            tex`Find the midpoint first. Then find the gradient of $AB$ and take its negative reciprocal. Use the midpoint in the new line equation.`,
            tex`先求中点，再求 $AB$ 斜率的负倒数。用中点坐标和垂直斜率确定所求直线的方程。`,
          ],
        },
      ],
    },
    {
      id: 'draw-linear-graphs',
      title: ['Drawing straight-line graphs', '绘制直线图像'],
      notePage: 1,
      questions: [
        {
          id: 'ig0580-foundation-3-identify-vertical-line',
          number: 10,
          skill: ['Recognise a vertical line equation', '识别竖直直线方程'],
          prompt: 'Find the equation of the vertical line shown.',
          answer: { type: 'choice', correct: 3, options: ['$y=-2$', '$x=2$', '$y=2$', '$x=-2$'] },
          figure: {"type":"coordinate-grid","xBounds":[-4,5],"yBounds":[-4,5],"segments":[[[-2,-4],[-2,5]]]},
          marks: 1, seconds: 45,
          solution: [
            '$x=-2$ at every point of the line, so the equation is $x=-2$.',
            '这条直线上每个点的横坐标均为 $-2$，所以方程为 $x=-2$。',
          ],
          retry: ['Read where the line crosses the horizontal axis.', '读出直线与横轴的交点。'],
          optionRetry: [
            ['A constant y gives a horizontal line.', '纵坐标恒定时，直线是水平的。'],
            ['The line is on the negative side of the x-axis scale.', '直线经过横轴负半轴。'],
            ['A vertical line fixes the x-coordinate.', '竖直直线的横坐标不变。'],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-3-choose-two-points-to-draw-line',
          number: 11,
          skill: ['Choose two plotting points', '选择画直线所需的两个点'],
          prompt: 'Which pair of points can you plot to draw $3x+y=6$?',
          answer: { type: 'choice', correct: 1, options: ['$(0,6)$ and $(3,0)$', '$(0,6)$ and $(2,0)$', '$(0,2)$ and $(6,0)$', '$(0,6)$ and $(1,6)$'] },
          solutionFigure: {"type":"coordinate-grid","xBounds":[-1,4],"yBounds":[-3,7],"segments":[[[-0.3333333333333333,7],[3,-3]]],"points":[{"x":0,"y":6,"label":"P"},{"x":2,"y":0,"label":"Q"}]},
          marks: 1, seconds: 45,
          solution: [
            tex`At $x=0$, $y=6$. At $y=0$, $3x=6\implies x=2$. Join $(0,6)$ and $(2,0)$ and extend the line.`,
            tex`$x=0$ 时 $y=6$。$y=0$ 时 $3x=6\implies x=2$。连接 $(0,6)$ 与 $(2,0)$ 并延长。`,
          ],
          retry: ['Set one coordinate to zero at a time.', '分别令一个坐标为零，找出两个截点。'],
          optionRetry: [
            ['At y = 0, divide 6 by 3.', '当 y = 0 时，用 6 除以 3。'],
            null,
            ['Keep the x-intercept and y-intercept in their proper positions.', '注意横截点与纵截点的坐标顺序。'],
            ['Check the second pair by substitution.', '把第二个点代入原式检验。'],
          ],
        },
        {
          id: 'ig0580-foundation-3-calculate-point-for-plotting',
          number: 12,
          skill: ['Calculate a point for plotting', '求出作图需要的坐标'],
          prompt: 'The line is $y=1-2x$. Find the coordinates of the point on the line with $x=2$.',
          answer: {"type":"point","expected":[2,-3]},
          solutionFigure: {"type":"coordinate-grid","xBounds":[-4,5],"yBounds":[-4,6],"segments":[[[-2.5,6],[2.5,-4]]],"points":[{"x":0,"y":1,"label":"P"},{"x":2,"y":-3,"label":"Q"}]},
          marks: 1, seconds: 45,
          solution: [
            '$y=1-2(2)=1-4=-3$. Plot $(2,-3)$, then join it to another point on the line.',
            '$y=1-2(2)=1-4=-3$。绘制 $(2,-3)$，再与直线上的另一点连线。',
          ],
          retry: ['Substitute 2 for x and use the calculated value as the second coordinate.', '将 2 代入 x，算出的值是第二个坐标。'],
        },
      ],
    },
    {
      id: 'intercepts-and-parallel-lines',
      title: ['Intercepts and parallel lines', '截点与平行直线'],
      notePage: 2,
      questions: [
        {
          id: 'ig0580-foundation-3-recognise-horizontal-gradient',
          number: 13,
          skill: ['Identify the gradient of a horizontal line', '判断水平直线的斜率'],
          prompt: 'What is the gradient of the line $y=4$?',
          answer: { type: 'choice', correct: 3, options: ['4', '1', 'Undefined', '0'] },
          marks: 1, seconds: 45,
          solution: [
            tex`The vertical change is zero for any two points with different x-coordinates. Therefore $m=\dfrac0{\Delta x}=0$.`,
            tex`在横坐标不同的两点之间，纵坐标变化为零。所以 $m=\dfrac0{\Delta x}=0$。`,
          ],
          retry: ['Does the y-coordinate change as x changes?', '当 x 改变时，y 会改变吗？'],
          optionRetry: [
            ['4 gives the y-intercept.', '4 是纵截距。'],
            ['The rise is zero for a horizontal line.', '水平线的纵坐标变化为零。'],
            ['A vertical line has an undefined gradient.', '竖直线的斜率无定义。'],
            null,
          ],
        },
        {
          id: 'ig0580-foundation-3-find-intercept-in-standard-equation',
          number: 14,
          skill: ['Read a y-intercept from a line equation', '从直线方程求纵截距'],
          prompt: 'Find the y-intercept of $3x+2y=10$.',
          answer: { type: 'choice', correct: 2, options: ['2', '3', '5', '10'] },
          marks: 1, seconds: 45,
          solution: [
            tex`At the y-intercept, $x=0$. $2y=10\implies y=5$.`,
            tex`在纵截点处 $x=0$。$2y=10\implies y=5$。`,
          ],
          retry: ['At the y-axis the horizontal coordinate is zero.', '纵轴上的点横坐标为零。'],
          optionRetry: [
            ['2 is the coefficient of y before rearranging.', '2 是移项前 y 的系数。'],
            ['3 is the coefficient of x.', '3 是 x 的系数。'],
            null,
            ['Divide the remaining equation by 2.', '把剩下的等式两边同时除以 2。'],
          ],
        },
        {
          id: 'ig0580-foundation-3-write-parallel-line-through-point',
          number: 15,
          skill: ['Write a parallel line through a point', '写出经过指定点的平行线方程'],
          prompt: 'Find the equation of the line parallel to $3x+2y=10$ that passes through $(4,1)$.',
          answer: {"type":"line","expected":"3x+2y=14"},
          marks: 2, seconds: 80,
          solution: [
            'A parallel line has the same gradient, so it can be written as $3x+2y=k$.\nSubstitute $(4,1)$: $k=3(4)+2(1)=14$.\nThe equation is $3x+2y=14$.',
            '平行线斜率相同，可以写成 $3x+2y=k$。\n代入 $(4,1)$ 得 $k=3(4)+2(1)=14$。\n所以方程为 $3x+2y=14$。',
          ],
          retry: ['Keep the ratio of the x- and y-coefficients and use the given point to find the new constant.', '保留 x 与 y 的系数之比，用给出的点确定新常数。'],
        },
      ],
    },
  ],
}
