import type { FoundationChapter } from './types.ts'

const tex = String.raw

export const ig0580Chapter4: FoundationChapter = {
  number: 4,
  title: ["Geometry", "几何"],
  sections: [
    {
      id: "shapes-and-geometry-language",
      title: ["Shapes and geometrical terms", "图形与几何术语"],
      notePage: 1,
      questions: [
        {
          id: "ig0580-foundation-4-name-a-quadrilateral",
          number: 1,
          skill: ["Recognise a rhombus from its properties", "根据边与角的性质识别菱形"],
          prompt: "Which name applies to a quadrilateral with four equal sides and no right angles?",
          answer: {
            type: 'choice',
            options: [
              "Rectangle",
              "Kite with two different side lengths",
              "Rhombus",
              "Square",
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 40,
          solution: [
            "A quadrilateral with four equal sides is a rhombus. The absence of a right angle rules out a square.",
            "四边等长的四边形是菱形。因为没有直角，所以它也不是正方形。",
          ],
          retry: [
            "Use both the side information and the lack of any right angle.",
            "同时考虑四边的长度和没有直角这两个条件。",
          ],
          optionRetry: [
            ["A rectangle has four right angles. Use the given information about the sides.", "矩形有四个直角。请根据已知边长特点判断。"],
            ["Here all four side lengths are equal. Compare that with two different lengths.", "这里四边等长，比较一下它与具有两种不同边长的四边形。"],
            null,
            ["A square has four right angles. The given figure has none.", "正方形有四个直角。题中图形没有直角。"],
          ],
        },
        {
          id: "ig0580-foundation-4-recognise-perpendicular-bisector",
          number: 2,
          skill: ["Identify a perpendicular bisector", "识别垂直平分线"],
          prompt: tex`Which term describes the straight line through the midpoint of $AB$ at $90^\circ$ to $AB$?`,
          answer: {
            type: 'choice',
            options: [
              "Perpendicular bisector",
              "Parallel line",
              "Angle bisector",
              "Line through an endpoint",
            ],
            correct: 0,
          },
          marks: 1,
          seconds: 40,
          solution: [
            "The right angle gives perpendicularity. Passing through the midpoint bisects the segment. Together these define the perpendicular bisector.",
            "成直角表示垂直，经过中点表示平分线段。两个条件合起来定义了垂直平分线。",
          ],
          retry: [
            "Name the angle condition and the midpoint condition separately.",
            "分别判断角度条件和中点条件表示什么。",
          ],
          optionRetry: [
            null,
            ["The given lines meet. Parallel lines in the same plane stay apart.", "题中两条直线相交。同一平面内的平行线不相交。"],
            ["The condition halves a line segment. An angle bisector halves an angle.", "这里把线段平分。角平分线把一个角平分。"],
            ["The line passes through the midpoint, halfway between the endpoints.", "这条线经过中点，也就是两个端点之间的正中位置。"],
          ],
        },
        {
          id: "ig0580-foundation-4-count-prism-faces",
          number: 3,
          skill: ["Count the faces of a triangular prism", "数出三棱柱的面数"],
          prompt: "How many faces does a triangular prism have?",
          answer: { type: "exact", expected: "5" },
          marks: 1,
          seconds: 35,
          solution: [
            tex`It has two triangular ends and one lateral face for each side of a triangle.
There are $2+3=5$ faces.`,
            tex`有两个三角形底面，每条底边对应一个侧面。
共有 $2+3=5$ 个面。`,
          ],
          retry: [
            "Count both congruent ends, then the faces along the length.",
            "先数两个全等底面，再数连接底面的侧面。",
          ],
        },
      ],
    },
    {
      id: "symmetry-of-shapes-and-solids",
      title: ["Line, rotational and solid symmetry", "轴对称、旋转对称与立体对称"],
      notePage: 1,
      questions: [
        {
          id: "ig0580-foundation-4-count-rectangle-lines-of-symmetry",
          number: 4,
          skill: ["Recognise the lines of symmetry of a non-square rectangle", "识别非正方形矩形的对称轴"],
          prompt: "Which pair gives all the lines of symmetry of a rectangle whose length is greater than its width?",
          answer: {
            type: 'choice',
            options: [
              "The two diagonals",
              "A long side and a short side",
              "The two lines through the midpoints of opposite sides",
              "A diagonal and the line through the midpoints of the longer sides",
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 40,
          solution: [
            "Each line through the midpoints of a pair of opposite sides reflects the rectangle onto itself. A diagonal would interchange unequal sides.",
            "分别连接两组对边的中点，得到两条对称轴。沿对角线反射会把长边和短边互换。",
          ],
          retry: [
            "Imagine folding along each proposed line. Which edges would have to match?",
            "想象沿所给直线对折，检查哪些边需要互相重合。",
          ],
          optionRetry: [
            ["Reflect a long edge across a diagonal. It would have to match a short edge.", "把一条长边沿对角线反射，它需要和一条短边重合。"],
            ["A reflection in a side line sends the interior outside the rectangle.", "沿某条边所在的直线反射，会把矩形内部翻到矩形外。"],
            null,
            ["The midpoint line works. Check whether the lengths match across the diagonal.", "过中点的那条线可行。检查沿对角线反射后边长能否匹配。"],
          ],
        },
        {
          id: "ig0580-foundation-4-identify-cone-symmetry-plane",
          number: 5,
          skill: ["Identify a plane of symmetry of a right circular cone", "识别直圆锥的对称平面"],
          prompt: "Which plane is a plane of symmetry of a right circular cone?",
          answer: {
            type: 'choice',
            options: [
              "The plane containing its circular base",
              "Any plane parallel to the base",
              "Any plane containing the central axis",
              "A plane through the apex that misses the base centre",
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 40,
          solution: [
            "A plane containing the central axis fixes the apex and base centre. It divides both the base and the cone into mirror halves.",
            "包含中心轴的平面固定顶点和底面圆心，同时把底面和整个圆锥分成互为镜像的两半。",
          ],
          retry: [
            "Identify the points that must stay fixed under reflection.",
            "找出反射时必须保持不动的点。",
          ],
          optionRetry: [
            ["Reflection in the base plane would put the apex on the other side of the base.", "以底面所在平面作镜面，顶点会被反射到底面的另一侧。"],
            ["For a reflection to preserve the cone, the single apex must stay fixed.", "若反射后圆锥与自身重合，唯一的顶点必须保持不动。"],
            null,
            ["A symmetry plane fixes the base centre and splits the base into mirror halves.", "对称平面固定底面圆心，并把底面分成互为镜像的两半。"],
          ],
        },
        {
          id: "ig0580-foundation-4-find-octagon-rotation-order",
          number: 6,
          skill: ["Find the order of rotational symmetry", "求旋转对称阶数"],
          prompt: "Find the order of rotational symmetry of a regular octagon.",
          answer: { type: "exact", expected: "8" },
          marks: 1,
          seconds: 35,
          solution: [
            tex`The smallest matching rotation is $\dfrac{360^\circ}{8}=45^\circ$.
A full turn contains eight of these steps, so the order is $8$.`,
            tex`最小重合转角是 $\dfrac{360^\circ}{8}=45^\circ$。
一周包含八次这样的旋转，所以旋转对称阶数为 $8$。`,
          ],
          retry: [
            "Count how many copies of the smallest matching turn fit into one full turn.",
            "先找最小重合转角，再数一周能转多少次。",
          ],
        },
      ],
    },
    {
      id: "angles-and-polygons",
      title: ["Angles and polygons", "角与多边形"],
      notePage: 2,
      questions: [
        {
          id: "ig0580-foundation-4-select-co-interior-reason",
          number: 7,
          skill: ["Use the co-interior angle rule with parallel lines", "用同旁内角互补求角"],
          prompt: tex`The lines $\ell$ and $m$ are parallel. What is $x$ and why?`,
          answer: {
            type: 'choice',
            options: [
              tex`$53^\circ$, corresponding angles`,
              tex`$127^\circ$, co-interior angles sum to $180^\circ$`,
              tex`$53^\circ$, alternate angles`,
              tex`$127^\circ$, vertically opposite angles`,
            ],
            correct: 1,
          },
          figure: {
            type: "geometry-diagram",
            label: ["A transversal crosses two parallel lines. The angle x is below the upper line and the 53-degree angle is above the lower line. Both are to the right of the transversal.", "截线穿过两条平行线。角 x 在上方直线下侧，53 度角在下方直线上侧。两个角都在截线右侧。"],
            bounds: [-5, 5, -4.5, 4.5],
            segments: [
              { from: [-4.7, 2], to: [4.7, 2] },
              { from: [-4.7, -2], to: [4.7, -2] },
              { from: [-3.014216200411177, -4], to: [3.014216200411177, 4] },
            ],
            labels: [
              { at: [2.5, -1.4], text: "53°" },
              { at: [2, 1.1], text: "x" },
              { at: [-4.4, 2.48], text: "ℓ" },
              { at: [-4.4, -1.52], text: "m" },
            ],
            arcs: [
              { center: [-1.5071081002055886, -2], radius: 0.75, start: 0, end: 53 },
              { center: [1.5071081002055886, 2], radius: 0.75, start: 233, end: 360 },
            ],
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Co-interior angles sum to $180^\circ$, so $x=180^\circ-53^\circ=127^\circ$.`,
            tex`同旁内角和为 $180^\circ$，所以 $x=180^\circ-53^\circ=127^\circ$。`,
          ],
          retry: [
            "Check which side of the transversal each marked angle is on.",
            "判断两个角分别位于截线的哪一侧。",
          ],
          optionRetry: [
            ["Corresponding angles occupy the same position at two intersections. Both marked angles are between the parallels.", "同位角在两个交点处的位置相同。题中两个角都在平行线之间。"],
            null,
            ["Alternate interior angles lie on opposite sides of the transversal. These are on the same side.", "内错角在截线两侧。题中两个角在截线同侧。"],
            ["Vertically opposite angles form at one intersection. The marked angles are at different intersections.", "对顶角位于同一个交点。题中两个角位于不同交点。"],
          ],
        },
        {
          id: "ig0580-foundation-4-use-triangle-exterior-angle",
          number: 8,
          skill: ["Find a triangle exterior angle from the non-adjacent angles", "用不相邻的两个内角求三角形外角"],
          prompt: tex`In triangle $ABC$, $\angle BAC=38^\circ$ and $\angle ABC=65^\circ$. The side $BC$ is extended through $C$ to $D$. Which calculation gives $\angle ACD$ in degrees?`,
          answer: {
            type: 'choice',
            options: [
              "$180-38-65$",
              "$65-38$",
              "$38+65$",
              "$180+38+65$",
            ],
            correct: 2,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`An exterior angle equals the sum of the two non-adjacent interior angles.
$\angle ACD=38^\circ+65^\circ=103^\circ$.`,
            tex`三角形的一个外角等于与它不相邻的两个内角之和。
$\angle ACD=38^\circ+65^\circ=103^\circ$。`,
          ],
          retry: [
            "Identify the vertex of the exterior angle before choosing which interior angles to use.",
            "先找出外角的顶点，再判断应该使用哪两个内角。",
          ],
          optionRetry: [
            ["That calculation finds the interior angle at C. The exterior angle and interior angle form a straight angle.", "这个算式求出的是 C 点的内角。该内角与相邻的外角加起来是平角。"],
            ["The exterior angle combines the two non-adjacent interior angles by addition.", "外角等于与它不相邻的两个内角之和。"],
            null,
            ["The exterior angle and the interior angle at C together form a straight angle.", "外角与 C 点的内角加起来是平角。"],
          ],
        },
        {
          id: "ig0580-foundation-4-find-sides-from-interior-angle",
          number: 9,
          skill: ["Find side count from a regular polygon’s interior angle", "由正多边形内角求边数"],
          prompt: tex`Each interior angle of a regular polygon is $156^\circ$. Find the number of sides.`,
          answer: { type: "exact", expected: "15" },
          marks: 2,
          seconds: 60,
          solution: [
            tex`The exterior angle is $180^\circ-156^\circ=24^\circ$.
The exterior angles sum to $360^\circ$, so the number of sides is $\dfrac{360}{24}=15$.`,
            tex`每个外角是 $180^\circ-156^\circ=24^\circ$。
外角和为 $360^\circ$，所以边数为 $\dfrac{360}{24}=15$。`,
          ],
          retry: [
            "Find the angle through which you turn at one vertex, then divide a full turn by that angle.",
            "先找经过一个顶点时的转角，再用一周的角度除以它。",
          ],
        },
      ],
    },
    {
      id: "similarity",
      title: ["Similar shapes and solids", "相似平面图形与立体"],
      notePage: 3,
      questions: [
        {
          id: "ig0580-foundation-4-prove-triangles-similar-from-angles",
          number: 10,
          skill: ["Recognise when two angle pairs prove similarity", "判断两组角何时足以证明相似"],
          prompt: tex`In triangles $ABC$ and $DEF$, $\angle A=\angle D=42^\circ$ and $\angle B=\angle E=68^\circ$. Which conclusion follows?`,
          answer: {
            type: 'choice',
            options: [
              "The triangles must have equal corresponding side lengths.",
              "The triangles are similar with C corresponding to F.",
              "The triangles are similar with A corresponding to E.",
              "The triangles are similar only if their perimeters are equal.",
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 40,
          solution: [
            "Two pairs of corresponding angles are equal, so the third pair is also equal by the triangle angle sum. Hence $ABC$ is similar to $DEF$, with $C$ corresponding to $F$.",
            "两组对应角分别相等，根据三角形内角和，第三组对应角也相等。因此 $ABC$ 与 $DEF$ 相似，$C$ 对应 $F$。",
          ],
          retry: [
            "Match the vertices using the two given angle pairs first.",
            "先根据已知的两组角确定顶点对应关系。",
          ],
          optionRetry: [
            ["Equal angles determine the shape. The two sizes may differ.", "对应角相等决定的是形状，两三角形的大小仍可以不同。"],
            null,
            ["A has the same angle as D. E has the same angle as B.", "A 与 D 的角相等，E 与 B 的角相等。"],
            ["The perimeters can differ by a common scale factor. Two corresponding equal angles already prove similarity.", "周长可以按同一个比例缩放。两组对应角相等就足以证明相似。"],
          ],
        },
        {
          id: "ig0580-foundation-4-scale-an-area",
          number: 11,
          skill: ["Square a length scale factor to obtain an area scale factor", "把长度比平方得到面积比"],
          prompt: "Two similar tiles have corresponding lengths in the ratio $2:5$, smaller to larger. What is the ratio of their areas in the same order?",
          answer: {
            type: 'choice',
            options: [
              "$2:5$",
              "$8:125$",
              "$25:4$",
              "$4:25$",
            ],
            correct: 3,
          },
          marks: 1,
          seconds: 40,
          solution: [
            "Square the length ratio to get $2^2:5^2=4:25$.",
            "将长度比平方，得到面积比 $2^2:5^2=4:25$。",
          ],
          retry: [
            "Keep the order smaller to larger and use one factor for each dimension of area.",
            "保留从小到大的顺序，并对面积的两个方向分别使用长度比。",
          ],
          optionRetry: [
            ["That is the length ratio. The area uses two dimensions.", "这是长度比。面积要考虑两个方向的长度。"],
            ["Cubing compares volumes. For areas multiply the length factor in two dimensions.", "立方用于比较体积。面积要在两个方向上使用长度比例。"],
            ["The squared entries are right. The question asks for smaller to larger.", "平方后的数正确。注意题目要求从小到大的顺序。"],
            null,
          ],
        },
        {
          id: "ig0580-foundation-4-recover-length-from-volume-ratio",
          number: 12,
          skill: ["Take a cube root to recover a length scale factor", "用立方根从体积比求长度比"],
          prompt: tex`Two similar solids have volumes $54\,\mathrm{cm^3}$ and $250\,\mathrm{cm^3}$. A corresponding edge on the smaller solid is $9\,\mathrm{cm}$. Find the length of the matching edge on the larger solid.`,
          answer: { type: "exact", expected: "15", unit: "cm" },
          marks: 3,
          seconds: 70,
          solution: [
            tex`The volume ratio, smaller to larger, is $54:250=27:125$.
Taking cube roots gives the length ratio $3:5$.
The larger edge is $9\times\dfrac53=15\,\mathrm{cm}$.`,
            tex`从小到大的体积比为 $54:250=27:125$。
两项分别开立方，得长度比 $3:5$。
较大的对应棱长为 $9\times\dfrac53=15\,\mathrm{cm}$。`,
          ],
          retry: [
            "Reduce the ratio before taking its cube roots. Keep the order of the two solids.",
            "先将体积比化为最简比，再分别开立方。保持两个立体的顺序。",
          ],
        },
      ],
    },
    {
      id: "scale-drawings-and-bearings",
      title: ["Scale drawings and three-figure bearings", "比例图与三位数方位角"],
      notePage: 3,
      questions: [
        {
          id: "ig0580-foundation-4-turn-clockwise-from-north",
          number: 13,
          skill: ["Convert a direction west of north to a bearing", "由北偏西方向求方位角"],
          prompt: tex`The direction from $A$ to $B$ is $36^\circ$ west of north. What is the bearing of $B$ from $A$?`,
          answer: {
            type: 'choice',
            options: [
              tex`$036^\circ$`,
              tex`$324^\circ$`,
              tex`$306^\circ$`,
              tex`$216^\circ$`,
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The given direction is $36^\circ$ anticlockwise from north. The clockwise bearing is $360^\circ-36^\circ=324^\circ$.`,
            tex`北偏西 $36^\circ$ 是从正北逆时针转 $36^\circ$。顺时针方位角为 $360^\circ-36^\circ=324^\circ$。`,
          ],
          retry: [
            "Start at north and decide which way the smaller turn goes.",
            "从正北出发，先判断小于一周的那个已知转角转向哪一边。",
          ],
          optionRetry: [
            ["A clockwise turn through 36 degrees from north points east of north.", "从正北顺时针转 36 度会指向北偏东。"],
            null,
            ["West is at 270 degrees. Moving closer to north adds 54 degrees to that bearing.", "正西的方位角是 270 度。从正西向正北转，还要加 54 度。"],
            ["That direction is southwest. The stated direction is in the northwest quadrant.", "这个方向在西南象限。题中方向在西北象限。"],
          ],
        },
        {
          id: "ig0580-foundation-4-find-three-figure-reverse-bearing",
          number: 14,
          skill: ["Find a reverse bearing and display three digits", "求反向方位角并写成三位数"],
          prompt: tex`The bearing of $P$ from $Q$ is $236^\circ$. Which is the three-figure bearing of $Q$ from $P$?`,
          answer: {
            type: 'choice',
            options: [
              tex`$056^\circ$`,
              tex`$124^\circ$`,
              tex`$56^\circ$`,
              tex`$236^\circ$`,
            ],
            correct: 0,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The opposite direction differs by $180^\circ$. Subtract to get $236^\circ-180^\circ=56^\circ$, then write the three-figure bearing $056^\circ$.`,
            tex`反方向相差 $180^\circ$。用 $236^\circ-180^\circ=56^\circ$，再写成三位数方位角 $056^\circ$。`,
          ],
          retry: [
            "Reverse the direction by half a turn, then write the bearing using three digits.",
            "转半周得到反方向，再写成三位数方位角。",
          ],
          optionRetry: [
            null,
            ["Taking the clockwise turn out of a full turn reflects the direction. A reverse bearing points directly back.", "用一周减去原角，得到的是镜像方向。反向方位角要沿原路线往回。"],
            ["The angle is right. Write it as a three-figure bearing by adding a leading zero.", "角度数值正确。要写成三位数方位角，需在前面补一个零。"],
            ["This is the forward bearing. The reverse direction is half a turn away.", "这个是原方位角。反向要转半周。"],
          ],
        },
        {
          id: "ig0580-foundation-4-interpret-drawing-scale",
          number: 15,
          skill: ["Convert a drawing distance to an actual distance", "由比例图上的距离求实际距离"],
          prompt: tex`On a plan with scale $1:2500$, a path is $7.4\,\mathrm{cm}$ long. Find the actual length. Enter the number of metres.`,
          answer: { type: "exact", expected: "185" },
          marks: 2,
          seconds: 60,
          solution: [
            tex`Multiply the drawing length by $2500$: $7.4\times2500=18\,500\,\mathrm{cm}$.
Convert to metres: $18\,500\div100=185\,\mathrm m$.`,
            tex`图上长度乘 $2500$，得到实际长度 $7.4\times2500=18\,500\,\mathrm{cm}$。
换算成米：$18\,500\div100=185\,\mathrm m$。`,
          ],
          retry: [
            "Use the scale in one unit first, then convert the result to metres.",
            "先按比例换算，保持单位不变，再把结果换算成米。",
          ],
        },
      ],
    },
    {
      id: "constructions-and-nets",
      title: ["Geometrical constructions and nets", "几何作图与展开图"],
      notePage: 3,
      questions: [
        {
          id: "ig0580-foundation-4-choose-compass-arcs-for-sss",
          number: 16,
          skill: ["Identify the two construction arcs from three side lengths", "由三边长度确定两条作图弧"],
          prompt: tex`To construct triangle $ABC$, you have drawn $AB=8\,\mathrm{cm}$. Which pair of arcs locates $C$ if $AC=7\,\mathrm{cm}$ and $BC=5\,\mathrm{cm}$?`,
          answer: {
            type: 'choice',
            options: [
              "Centre A, radius 5 cm and centre B, radius 7 cm",
              "Centre A, radius 8 cm and centre B, radius 7 cm",
              "Centre A, radius 7 cm and centre B, radius 5 cm",
              "Centre A, radius 7 cm and centre B, radius 7 cm",
            ],
            correct: 2,
          },
          solutionFigure: {
            type: "geometry-diagram",
            label: ["The side AB is drawn first. Two construction arcs meet at C.", "先画边 AB，两条作图弧相交于 C。"],
            bounds: [-0.7, 8.7, -0.8, 5.5],
            segments: [
              { from: [0, 0], to: [8, 0] },
              { from: [0, 0], to: [5.5, 4.330127018922194] },
              { from: [8, 0], to: [5.5, 4.330127018922194] },
            ],
            labels: [
              { at: [-0.3, -0.25], text: "A" },
              { at: [8.3, -0.25], text: "B" },
              { at: [5.55, 4.75], text: "C" },
            ],
            arcs: [
              { center: [0, 0], radius: 7, start: 27, end: 48, dashed: true },
              { center: [8, 0], radius: 5, start: 106, end: 135, dashed: true },
            ],
            points: [[0, 0], [8, 0], [5.5, 4.330127018922194]],
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`Draw an arc of radius $7\,\mathrm{cm}$ centred at $A$, and one of radius $5\,\mathrm{cm}$ centred at $B$.
Choose an intersection as $C$, draw $AC$ and $BC$ with a ruler, and keep the construction arcs visible.`,
            tex`分别以 $A$ 和 $B$ 为圆心，画半径为 $7\,\mathrm{cm}$ 和 $5\,\mathrm{cm}$ 的两条弧。
取其中一个交点为 $C$，用直尺连接 $AC$ 和 $BC$，保留作图弧。`,
          ],
          retry: [
            "Each arc represents points at a fixed distance from its centre.",
            "每条弧上的点到圆心的距离都等于该弧的半径。",
          ],
          optionRetry: [
            ["An arc centred at A must have radius AC. Check which length starts from A.", "以 A 为圆心的弧半径应为 AC。检查哪条长度从 A 开始。"],
            ["AB is already drawn. Use only distances from the two endpoints to C.", "AB 已经画好。只用两个端点到 C 的距离画弧。"],
            null,
            ["The centres are right. The arc centred at B needs radius BC.", "两个圆心正确。以 B 为圆心的弧半径应为 BC。"],
          ],
        },
        {
          id: "ig0580-foundation-4-fold-a-cube-net",
          number: 17,
          skill: ["Identify opposite faces on a cube net", "从展开图识别正方体相对的面"],
          prompt: "When the net is folded into a cube, which face is opposite $A$?",
          answer: {
            type: 'choice',
            options: [
              "$B$",
              "$C$",
              "$D$",
              "$E$",
            ],
            correct: 1,
          },
          figure: {
            type: "geometry-diagram",
            label: ["A cube net. Squares A, B, C and D are in a row. E is above B and F is below C.", "正方体展开图。A、B、C、D 横向排列，E 在 B 上方，F 在 C 下方。"],
            bounds: [-0.35, 4.35, -1.4, 2.4],
            segments: [
              { from: [0, 0], to: [1, 0] },
              { from: [1, 0], to: [1, 1] },
              { from: [0, 1], to: [1, 1] },
              { from: [0, 0], to: [0, 1] },
              { from: [1, 0], to: [2, 0] },
              { from: [2, 0], to: [2, 1] },
              { from: [1, 1], to: [2, 1] },
              { from: [2, 0], to: [3, 0] },
              { from: [3, 0], to: [3, 1] },
              { from: [2, 1], to: [3, 1] },
              { from: [3, 0], to: [4, 0] },
              { from: [4, 0], to: [4, 1] },
              { from: [3, 1], to: [4, 1] },
              { from: [2, 1], to: [2, 2] },
              { from: [1, 2], to: [2, 2] },
              { from: [1, 1], to: [1, 2] },
              { from: [2, -1], to: [3, -1] },
              { from: [3, -1], to: [3, 0] },
              { from: [2, -1], to: [2, 0] },
            ],
            labels: [
              { at: [0.5, 0.5], text: "A" },
              { at: [1.5, 0.5], text: "B" },
              { at: [2.5, 0.5], text: "C" },
              { at: [3.5, 0.5], text: "D" },
              { at: [1.5, 1.5], text: "E" },
              { at: [2.5, -0.5], text: "F" },
            ],
          },
          marks: 1,
          seconds: 40,
          solution: [
            "The row $A,B,C,D$ wraps around to form the four side faces. Starting from $A$, moving two faces around gives $C$, the opposite face.",
            "横排 $A,B,C,D$ 围成四个侧面。从 $A$ 沿环绕方向走过两个面到达 $C$，所以 $C$ 是相对面。",
          ],
          retry: [
            "Imagine folding the row of four squares around into the four side faces.",
            "想象把横向的四个正方形围成一圈，成为四个侧面。",
          ],
          optionRetry: [
            ["A and B share an edge in the net, so they are adjacent after folding.", "A 和 B 在展开图中共用一条边，折叠后相邻。"],
            null,
            ["The four squares in the row wrap around. The first and last then share an edge.", "横向的四个正方形围成一圈。最左和最右两个面折叠后会共用一条边。"],
            ["E caps one end of the tube formed by the row. The opposite face to A is another side face.", "E 封住横排围成的一端。A 的相对面仍在横排侧面中。"],
          ],
        },
        {
          id: "ig0580-foundation-4-read-a-protractor-scale",
          number: 18,
          skill: ["Select the correct scale of a protractor by its zero", "根据零刻度选择量角器读数"],
          prompt: tex`One ray of an angle lines up with the $0^\circ$ mark of the inner scale of a protractor. The other ray crosses at inner $67^\circ$ and outer $113^\circ$. Find the angle in degrees.`,
          answer: { type: "exact", expected: "67", unit: "degree" },
          marks: 1,
          seconds: 32,
          solution: [
            tex`Read the scale that starts at zero on the first ray. This is the inner scale, so the angle is $67^\circ$.`,
            tex`要读从第一条射线上的零刻度开始的那一圈。这里是内圈，所以角度为 $67^\circ$。`,
          ],
          retry: [
            "Find which scale starts at zero on the first ray.",
            "找出在第一条射线所在方向从零开始的那一圈刻度。",
          ],
        },
      ],
    },
    {
      id: "circle-vocabulary-and-circle-angles",
      title: ["Circle vocabulary and circle angles", "圆的术语与圆周角定理"],
      notePage: 4,
      questions: [
        {
          id: "ig0580-foundation-4-name-the-minor-segment",
          number: 19,
          skill: ["Recognise the region bounded by a chord and an arc", "识别由弦和弧围成的区域"],
          prompt: "What is the name of the smaller shaded region?",
          answer: {
            type: 'choice',
            options: [
              "Minor sector",
              "Minor arc",
              "Minor segment",
              "Semicircle",
            ],
            correct: 2,
          },
          figure: {
            type: "circle",
            centralAngle: 7 * Math.PI / 15,
            highlight: "minor-segment",
            schematic: true,
          },
          marks: 1,
          seconds: 40,
          solution: [
            "The straight edge is a chord. The chord and its shorter arc bound the minor segment.",
            "直线边是一条弦。这条弦与对应的较短弧围成小弓形。",
          ],
          retry: [
            "Decide whether the straight boundary is a chord or two radii.",
            "判断直线边界是一条弦，还是两条半径。",
          ],
          optionRetry: [
            ["A sector is bounded by two radii and an arc. Look for the straight boundary of the shaded region.", "扇形由两条半径和一段弧围成。观察阴影区域的直线边界是什么。"],
            ["An arc is only a curved line on the circumference. The shaded part has an area.", "弧只是圆周上的一段曲线。阴影是有面积的区域。"],
            null,
            ["A semicircle is cut off by a diameter. Here the chord does not pass through the centre.", "半圆由直径分开。图中的弦没有经过圆心。"],
          ],
        },
        {
          id: "ig0580-foundation-4-justify-angle-in-semicircle",
          number: 20,
          skill: ["Recognise why an angle subtended by a diameter is a right angle", "识别直径所对的圆周角为直角的理由"],
          prompt: tex`$UV$ is a diameter of a circle. $W$ is another point on the circumference. Which fact justifies $\angle UWV=90^\circ$?`,
          answer: {
            type: 'choice',
            options: [
              "Opposite angles of a cyclic quadrilateral sum to 180 degrees.",
              "The angle in a semicircle is a right angle.",
              "The tangent is perpendicular to the radius.",
              "Two radii of a circle are equal.",
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`The endpoints of the diameter $UV$ and the point $W$ form an angle in a semicircle. Hence $\angle UWV=90^\circ$.`,
            tex`以直径 $UV$ 的两端为端点，在圆周点 $W$ 所成的角是半圆所对的圆周角。因此 $\angle UWV=90^\circ$。`,
          ],
          retry: [
            "Look at the chord joining the two endpoints of the angle.",
            "看一看连接该角两端点的弦有什么特殊性质。",
          ],
          optionRetry: [
            ["No cyclic quadrilateral is needed. Use the chord UV passing through the centre.", "这里不需要圆内接四边形。利用经过圆心的弦 UV。"],
            null,
            ["There is no tangent in the given configuration. Use the diameter and the point on the circumference.", "题中没有切线。用已知直径和圆周上的点判断。"],
            ["Equal radii alone give equal base angles of an isosceles triangle. The special feature here is the diameter.", "仅凭半径相等能得到等腰三角形的底角相等。这里用到的特殊条件是直径。"],
          ],
        },
        {
          id: "ig0580-foundation-4-halve-the-central-angle",
          number: 21,
          skill: ["Use the same arc to relate the central and inscribed angles", "用同弧所对的圆心角求圆周角"],
          prompt: tex`Find $\angle ACB$.`,
          answer: { type: "exact", expected: "46", unit: "degree" },
          figure: {
            type: "geometry-diagram",
            label: ["Circle with centre O, and chords CA and CB. The marked central angle AOB is 92 degrees.", "以 O 为圆心的圆，画出弦 CA 与 CB，标出的圆心角 AOB 为 92 度。"],
            bounds: [-3.75, 3.75, -3.75, 3.75],
            segments: [
              { from: [-2.457456, -1.720729], to: [0, 0] },
              { from: [0, 0], to: [1.805445, -2.395907] },
              { from: [-2.457456, -1.720729], to: [-1.02606, 2.819078] },
              { from: [1.805445, -2.395907], to: [-1.02606, 2.819078] },
            ],
            labels: [
              { at: [-2.744159, -1.921481], text: "A" },
              { at: [2.028117, -2.691402], text: "B" },
              { at: [-1.035207, 3.186039], text: "C" },
              { at: [0, 0.44], text: "O" },
              { at: [-0.21588, -1.36301], text: "92°" },
            ],
            arcs: [
              { center: [0, 0], radius: 3, start: 0, end: 360 },
              { center: [0, 0], radius: 0.74, start: 215, end: 307 },
            ],
            points: [[0, 0], [-2.457456, -1.720729], [1.805445, -2.395907], [-1.02606, 2.819078]],
          },
          marks: 2,
          seconds: 60,
          solution: [
            tex`$\angle AOB$ and $\angle ACB$ stand on the same arc $AB$.
The angle at the centre is twice the angle at the circumference, so $\angle ACB=\dfrac{92^\circ}{2}=46^\circ$.`,
            tex`$\angle AOB$ 和 $\angle ACB$ 对着同一段弧 $AB$。
同弧所对的圆心角是圆周角的两倍，所以 $\angle ACB=\dfrac{92^\circ}{2}=46^\circ$。`,
          ],
          retry: [
            "Find both vertices and identify the arc shared by the two angles.",
            "找出两角的顶点，并确认它们对着同一段弧。",
          ],
        },
        {
          id: "ig0580-foundation-4-use-opposite-angles-of-cyclic-quadrilateral",
          number: 22,
          skill: ["Find the supplementary angle in a cyclic quadrilateral", "用圆内接四边形对角互补求角"],
          prompt: tex`$A,B,C,D$ lie in that order on a circle and $\angle ABC=68^\circ$. Find $\angle CDA$.`,
          answer: { type: "exact", expected: "112", unit: "degree" },
          marks: 1,
          seconds: 35,
          solution: [
            tex`In a cyclic quadrilateral, opposite angles sum to $180^\circ$. Therefore $\angle CDA=180^\circ-68^\circ=112^\circ$.`,
            tex`圆内接四边形的对角和为 $180^\circ$。所以 $\angle CDA=180^\circ-68^\circ=112^\circ$。`,
          ],
          retry: [
            "The middle letters of the two angle names are the opposite vertices.",
            "两个角记号的中间字母分别是四边形相对的两个顶点。",
          ],
        },
      ],
    },
    {
      id: "tangents-and-chords",
      title: ["Tangents, chords and circle reasoning", "切线、弦与圆的几何推理"],
      notePage: 5,
      questions: [
        {
          id: "ig0580-foundation-4-apply-alternate-segment",
          number: 23,
          skill: ["Match the tangent–chord angle to the alternate segment angle", "用切线弦定理找对应的圆周角"],
          prompt: tex`$AT$ is tangent to the circle at $A$. Find $\angle ACB$.`,
          answer: {
            type: 'choice',
            options: [
              tex`$40^\circ$`,
              tex`$100^\circ$`,
              tex`$130^\circ$`,
              tex`$50^\circ$`,
            ],
            correct: 3,
          },
          figure: {
            type: "geometry-diagram",
            label: ["A circle with chord AB, point C on the opposite arc and a tangent ray AT. The angle BAT is 50 degrees.", "圆中画出弦 AB、另一段弧上的点 C 和切线射线 AT。角 BAT 为 50 度。"],
            bounds: [-3.7, 4.1, -3.65, 3.7],
            segments: [
              { from: [0, -3], to: [2.954423, 0.520945] },
              { from: [2.954423, 0.520945], to: [-2.598076, 1.5] },
              { from: [-2.598076, 1.5], to: [0, -3] },
              { from: [0, -3], to: [3.55, -3] },
            ],
            labels: [
              { at: [-0.13, -3.35], text: "A" },
              { at: [3.269562, 0.576512], text: "B" },
              { at: [-2.875204, 1.66], text: "C" },
              { at: [3.57, -3.3], text: "T" },
              { at: [1.1, -2.52], text: "50°" },
            ],
            arcs: [
              { center: [0, 0], radius: 3, start: 0, end: 360 },
              { center: [0, -3], radius: 0.71, start: 0, end: 50 },
            ],
            points: [[0, -3], [2.954423, 0.520945], [-2.598076, 1.5]],
          },
          marks: 1,
          seconds: 40,
          solution: [
            tex`By the alternate segment theorem, the angle between tangent $AT$ and chord $AB$ equals the angle subtended by $AB$ in the alternate segment.
Thus $\angle ACB=\angle BAT=50^\circ$.`,
            tex`根据切线弦定理，切线 $AT$ 与弦 $AB$ 的夹角，等于弦 $AB$ 在对侧弓形中所对的圆周角。
因此 $\angle ACB=\angle BAT=50^\circ$。`,
          ],
          retry: [
            "Look for the chord shared by the tangent angle and the requested circle angle.",
            "找出切线弦角与所求圆周角公用的弦。",
          ],
          optionRetry: [
            ["A radius is perpendicular to the tangent, but the angle at C is related to the chord AB.", "半径与切线互相垂直，但 C 点的角由弦 AB 所对。"],
            ["Doubling relates a central angle to an angle on the circumference. The marked angle uses a tangent.", "二倍关系适用于圆心角和圆周角。图中已标的角由切线与弦构成。"],
            ["Check which tangent ray makes the marked angle. The angle at C lies in the opposite segment defined by AB.", "检查哪条切线射线参与构成标出的角。C 点在弦 AB 对面的弓形里。"],
            null,
          ],
        },
        {
          id: "ig0580-foundation-4-identify-equal-chord-distances",
          number: 24,
          skill: ["Recognise that equal chords are equidistant from the centre", "识别等长的弦到圆心的距离相等"],
          prompt: "$AB$ and $CD$ are chords of the same circle and $AB=CD$. $OM$ and $ON$ are the perpendicular distances from the centre to the chords. Which conclusion must be true?",
          answer: {
            type: 'choice',
            options: [
              "$OM+ON=AB$",
              "$OM=ON$",
              "$OM=AB$",
              "$OM$ and $ON$ are both radii",
            ],
            correct: 1,
          },
          marks: 1,
          seconds: 40,
          solution: [
            "Equal chords in the same circle are equidistant from the centre, where each distance is measured perpendicularly. So $OM=ON$.",
            "同一个圆中，等长的弦到圆心的垂直距离相等。所以 $OM=ON$。",
          ],
          retry: [
            "Use the theorem involving the perpendicular distance of a chord from the centre.",
            "想一想弦到圆心的垂直距离满足什么定理。",
          ],
          optionRetry: [
            ["The chord length and distance to the centre satisfy a right-triangle relation. Their sums are not fixed this way.", "弦长和弦到圆心的距离满足直角三角形关系，这样相加没有固定的结果。"],
            null,
            ["A chord and the distance from its centre are different quantities. Compare the distances to the two equal chords.", "弦长与弦到圆心的距离是不同的量。应比较两条等长弦到圆心的距离。"],
            ["M and N are feet on the chords, inside the circle. A radius ends on the circumference.", "M、N 是弦上的垂足，位于圆内。半径的端点要在圆周上。"],
          ],
        },
        {
          id: "ig0580-foundation-4-calculate-whole-chord-length",
          number: 25,
          skill: ["Find a whole chord from its radius and perpendicular distance", "由半径与圆心到弦的垂直距离求整条弦长"],
          prompt: tex`The radius of the circle is $17\,\mathrm{cm}$ and $OM=8\,\mathrm{cm}$. Find the length of chord $AB$.`,
          answer: { type: "exact", expected: "30", unit: "cm" },
          figure: {
            type: "geometry-diagram",
            label: ["Circle with centre O, radius OA, chord AB and its midpoint M. OM meets AB at a right angle.", "圆中标出圆心 O、半径 OA、弦 AB 及其中点 M。OM 与 AB 垂直。"],
            bounds: [-19, 19, -18, 18.5],
            segments: [
              { from: [-15, -8], to: [15, -8] },
              { from: [0, 0], to: [0, -8] },
              { from: [0, 0], to: [-15, -8] },
              { from: [-1.9, -8], to: [-1.9, -6.1] },
              { from: [-1.9, -6.1], to: [0, -6.1] },
            ],
            labels: [
              { at: [-16.4, -9.9], text: "A" },
              { at: [16.4, -9.9], text: "B" },
              { at: [0, -10.15], text: "M" },
              { at: [0, 1.8], text: "O" },
              { at: [2, -3.5], text: "8 cm" },
              { at: [-7, -2.1], text: "17 cm" },
            ],
            arcs: [
              { center: [0, 0], radius: 17, start: 0, end: 360 },
            ],
            points: [[0, 0], [0, -8], [-15, -8], [15, -8]],
          },
          marks: 3,
          seconds: 70,
          solution: [
            tex`The perpendicular from the centre bisects the chord, so $AM=MB$.
In the right triangle $OMA$, $AM=\sqrt{17^2-8^2}=\sqrt{225}=15\,\mathrm{cm}$.
Hence $AB=2\times15=30\,\mathrm{cm}$.`,
            tex`圆心向弦所作的垂线平分弦，所以 $AM=MB$。
在直角三角形 $OMA$ 中，$AM=\sqrt{17^2-8^2}=\sqrt{225}=15\,\mathrm{cm}$。
所以 $AB=2\times15=30\,\mathrm{cm}$。`,
          ],
          retry: [
            "Identify the hypotenuse of the right triangle. Decide whether its horizontal leg is all of the chord or only part of it.",
            "先确定直角三角形的斜边，再判断算出的直角边是整条弦还是其中一部分。",
          ],
        },
        {
          id: "ig0580-foundation-4-equate-tangent-lengths",
          number: 26,
          skill: ["Equate tangent segments drawn from one external point", "用同一外点所引的两条切线段长度相等列式"],
          prompt: "The tangents from $P$ touch a circle at $A$ and $B$. Their lengths in centimetres are $PA=3x-4$ and $PB=x+8$. Find $x$.",
          answer: { type: "exact", expected: "6" },
          marks: 2,
          seconds: 60,
          solution: [
            tex`Tangents from the same external point have equal lengths.
Hence $3x-4=x+8$, so $2x=12$ and $x=6$.`,
            tex`从同一个圆外点引出的两条切线段长度相等。
所以 $3x-4=x+8$，得 $2x=12$，即 $x=6$。`,
          ],
          retry: [
            "Compare the two lengths from P directly.",
            "直接比较从 P 出发的两条切线段的长度。",
          ],
        },
      ],
    },
  ],
}
