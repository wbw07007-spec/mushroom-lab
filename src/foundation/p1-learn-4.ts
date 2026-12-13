import type { P1LearningGroup } from './p1-learning-types.ts'
import type { QuestionTranslation } from './types.ts'

const tex = String.raw

// Keep the same radii and angle while changing the boundary or region under study.
const circle = { type: 'circle', centralAngle: 2 * Math.PI / 3, radius: '12 cm', angle: '2π/3' } as const

export const groups: readonly P1LearningGroup[] = [
  {
    title: ['4.1–4.2 · Radians, arc and perimeter', '4.1–4.2 · 弧度、弧长与扇形周长'],
    lessons: [
      {
        id: 'degrees-and-radians',
        title: ['Degrees and radians', '角度与弧度'],
        objective: ['Convert an angle between degrees and radians exactly.', '在角度与弧度之间换算，并保留精确值。'],
        rule: [
          tex`A half turn is $180^\circ=\pi\,\mathrm{rad}$. Multiply degrees by $\dfrac{\pi}{180}$ to get radians, or radians by $\dfrac{180}{\pi}$ to get degrees.`,
          tex`半周角为 $180^\circ=\pi\,\mathrm{rad}$。角度数乘以 $\dfrac{\pi}{180}$ 得到弧度数，弧度数乘以 $\dfrac{180}{\pi}$ 得到角度数。`,
        ],
        notePage: 9,
        example: {
          prompt: [tex`Express $120^\circ$ in radians in terms of $\pi$.`, tex`将 $120^\circ$ 换算成弧度，用含 $\pi$ 的式子表示。`],
          steps: [
            { math: tex`\dfrac{120^\circ}{180^\circ}=\dfrac23`, reason: ['Find the fraction of a half turn.', '先求这个角占半周角的几分之几。'] },
            { math: tex`120^\circ=\dfrac{2\pi}{3}\,\mathrm{rad}`, reason: [tex`Take the same fraction of $\pi$ radians.`, tex`取 $\pi$ 弧度的三分之二。`] },
          ],
        },
        practice: ['p1-foundation-4-degrees-to-radians', 'p1-foundation-4-radians-to-degrees'],
      },
      {
        id: 'arc-length',
        title: ['Arc length', '弧长'],
        objective: ['Find a missing arc length, radius or central angle from the other two quantities.', '已知弧长、半径和圆心角中的两个量，求第三个量。'],
        rule: [
          tex`For an angle $\theta$ in radians, $s=r\theta$. Rearrange to get $r=\dfrac{s}{\theta}$ or $\theta=\dfrac{s}{r}$. The arc and the radius use the same length unit.`,
          tex`圆心角 $\theta$ 用弧度表示时，$s=r\theta$。变形得 $r=\dfrac{s}{\theta}$ 或 $\theta=\dfrac{s}{r}$。弧长与半径的长度单位相同。`,
        ],
        notePage: 9,
        example: {
          prompt: [
            tex`A circle has centre $O$ and radius $12\,\mathrm{cm}$. The smaller angle $AOB$ is $\dfrac{2\pi}{3}$ radians. Find the length of the minor arc $AB$.`,
            tex`圆心为 $O$，半径为 $12\,\mathrm{cm}$，较小的圆心角 $AOB$ 为 $\dfrac{2\pi}{3}$ 弧度。求劣弧 $AB$ 的长度。`,
          ],
          steps: [
            { math: tex`r=12\,\mathrm{cm},\qquad\theta=\dfrac{2\pi}{3}`, reason: ['The minor arc corresponds to the smaller central angle, already in radians.', '劣弧对应较小的圆心角，题中已给出弧度数。'] },
            { math: tex`s=12\times\dfrac{2\pi}{3}=8\pi\,\mathrm{cm}`, reason: [tex`Multiply the radius by the angle to get the length along the curve.`, tex`用半径乘以弧度数，得到沿圆周量出的弧长。`] },
          ],
          diagram: {
            afterStep: 1,
            prediction: [tex`Which path from $A$ to $B$ follows the circle? Which is the chord?`, tex`从 $A$ 到 $B$，哪条路径沿着圆周，哪条是弦？`],
            figure: { ...circle, highlight: 'minor-sector' },
          },
        },
        practice: ['p1-foundation-4-arc-length', 'p1-foundation-4-angle-from-arc', 'p1-foundation-4-radius-from-arc'],
      },
      {
        id: 'sector-perimeter',
        title: ['Major arc and sector perimeter', '优弧与扇形周长'],
        objective: ['Choose the correct arc and include both radii in the perimeter.', '选取对应的弧，再加上两条半径求扇形周长。'],
        rule: [
          tex`If the smaller angle is $\theta$ radians, the reflex angle is $2\pi-\theta$. For either sector, its perimeter is $P=s+2r$ using its own arc length $s$.`,
          tex`较小的圆心角为 $\theta$ 弧度时，优角为 $2\pi-\theta$ 弧度。选取所求扇形对应的弧长 $s$，再用 $P=s+2r$ 求周长。`,
        ],
        notePage: 9,
        example: {
          prompt: [
            tex`Two radii of length $12\,\mathrm{cm}$ enclose a smaller angle of $\dfrac{2\pi}{3}$ radians. Find the perimeter of the major sector.`,
            tex`两条长为 $12\,\mathrm{cm}$ 的半径所夹的较小角为 $\dfrac{2\pi}{3}$ 弧度。求大扇形的周长。`,
          ],
          steps: [
            { math: tex`\theta_{\mathrm{major}}=2\pi-\dfrac{2\pi}{3}=\dfrac{4\pi}{3}`, reason: ['Subtract the smaller angle from one full turn.', '从一周角中减去较小的圆心角，得到优角的弧度数。'] },
            { math: tex`s=12\times\dfrac{4\pi}{3}=16\pi\,\mathrm{cm}`, reason: ['Use the reflex angle to measure the longer arc.', '用优角的弧度数求较长的弧长。'] },
            { math: tex`P=(16\pi+24)\,\mathrm{cm}`, reason: [tex`The two straight edges add $2\times12=24$ centimetres.`, tex`两条直边共长 $2\times12=24$ 厘米，也要计入周长。`] },
          ],
        },
        practice: ['p1-foundation-4-reflex-angle', 'p1-foundation-4-sector-perimeter'],
      },
    ],
  },
  {
    title: ['4.3 · Sector and segment area', '4.3 · 扇形与弓形面积'],
    lessons: [
      {
        id: 'sector-area',
        title: ['Area of a sector', '扇形面积'],
        objective: ['Use the sector area formula to find the area, angle or radius.', '利用扇形面积公式求面积、圆心角或半径。'],
        rule: [
          tex`In radians, $A=\dfrac12r^2\theta$. To reverse the calculation use $\theta=\dfrac{2A}{r^2}$ or $r=\sqrt{\dfrac{2A}{\theta}}$.`,
          tex`圆心角用弧度表示时，$A=\dfrac12r^2\theta$。反求圆心角或半径时，用 $\theta=\dfrac{2A}{r^2}$ 或 $r=\sqrt{\dfrac{2A}{\theta}}$。`,
        ],
        notePage: 10,
        example: {
          prompt: [
            tex`Find the area of a sector of radius $12\,\mathrm{cm}$ with angle $\dfrac{2\pi}{3}$ radians.`,
            tex`扇形半径为 $12\,\mathrm{cm}$，圆心角为 $\dfrac{2\pi}{3}$ 弧度。求扇形面积。`,
          ],
          steps: [
            { math: tex`A=\dfrac12(12)^2\left(\dfrac{2\pi}{3}\right)`, reason: ['Square the radius and use the angle in radians.', '半径要平方，角用弧度表示。'] },
            { math: tex`A=48\pi\,\mathrm{cm}^2`, reason: [tex`The angle is one third of a full turn, so the area is one third of $144\pi\,\mathrm{cm}^2$.`, tex`圆心角占一周角的三分之一，面积也应是整圆面积 $144\pi\,\mathrm{cm}^2$ 的三分之一。`] },
          ],
          diagram: {
            afterStep: 1,
            prediction: ['What fraction of the whole circle is shaded?', '阴影部分占整个圆的几分之几？'],
            figure: { ...circle, highlight: 'minor-sector' },
          },
        },
        practice: ['p1-foundation-4-sector-area', 'p1-foundation-4-angle-from-sector-area', 'p1-foundation-4-radius-from-sector-area'],
      },
      {
        id: 'segment-area',
        title: ['Area of a circular segment', '弓形面积'],
        objective: ['Identify the triangle inside a minor sector and subtract its area to find the minor segment.', '找出小扇形里的三角形，减去它的面积得到小弓形面积。'],
        rule: [
          tex`For $0<\theta<\pi$, subtract the triangle area $\dfrac12r^2\sin\theta$ from the sector area. Subtract the minor segment from the whole circle for the major segment.`,
          tex`当 $0<\theta<\pi$ 时，用小扇形面积减去三角形面积 $\dfrac12r^2\sin\theta$ 得小弓形面积。整圆面积减去小弓形面积得大弓形面积。`,
        ],
        notePage: 10,
        example: {
          prompt: [
            tex`A chord $AB$ subtends an angle of $\dfrac{2\pi}{3}$ radians at the centre $O$ of a circle of radius $12\,\mathrm{cm}$. Find the exact area of the minor segment.`,
            tex`半径为 $12\,\mathrm{cm}$ 的圆中，弦 $AB$ 在圆心 $O$ 处所对的角为 $\dfrac{2\pi}{3}$ 弧度。求小弓形面积的精确值。`,
          ],
          steps: [
            { math: tex`A_{\mathrm{sector}}=\dfrac12(12)^2\dfrac{2\pi}{3}=48\pi`, reason: [tex`First find the area in square centimetres of the whole minor sector.`, tex`先求整个小扇形的面积，面积单位用平方厘米。`] },
            { math: tex`A_{\triangle AOB}=\dfrac12(12)^2\sin\dfrac{2\pi}{3}`, reason: [tex`The two sides enclosing the angle are both radii. Use the sine of the included angle for the triangle.`, tex`夹角两侧的边都是半径。求三角形面积时用夹角的正弦。`] },
            { math: tex`A_{\triangle AOB}=72\times\dfrac{\sqrt3}{2}=36\sqrt3`, reason: [tex`The angle $\dfrac{2\pi}{3}$ has the same sine as $\dfrac{\pi}{3}$.`, tex`$\dfrac{2\pi}{3}$ 与 $\dfrac{\pi}{3}$ 互补，正弦值相等。`] },
            { math: tex`A_{\mathrm{minor}}=(48\pi-36\sqrt3)\,\mathrm{cm}^2`, reason: ['Remove the triangle to leave the region between the chord and the shorter arc.', '减去三角形的面积，余下的就是弦与劣弧之间的区域的面积。'] },
          ],
          diagram: {
            afterStep: 1,
            prediction: ['Which part of the sector must be removed to leave only the shaded region?', '从小扇形中去掉哪一部分，才会只剩阴影区域？'],
            figure: { ...circle, highlight: 'minor-segment', compare: true },
          },
        },
        practice: ['p1-foundation-4-triangle-between-radii', 'p1-foundation-4-major-segment-area', 'p1-foundation-4-minor-segment-area'],
      },
      {
        id: 'chord-length',
        title: ['Chord length and the half-angle', '弦长与半角'],
        objective: ['Use a right-angled triangle to relate the chord to the smaller central angle.', '用直角三角形建立弦长与较小圆心角之间的关系。'],
        rule: [
          tex`The perpendicular from the centre bisects the chord and the smaller central angle $\theta$. Hence $AB=2r\sin\left(\dfrac{\theta}{2}\right)$.`,
          tex`从圆心向弦作垂线，垂线同时平分弦和较小的圆心角 $\theta$。所以 $AB=2r\sin\left(\dfrac{\theta}{2}\right)$。`,
        ],
        notePage: 10,
        example: {
          prompt: [
            tex`In a circle of radius $12\,\mathrm{cm}$ with centre $O$, angle $AOB$ is $\dfrac{2\pi}{3}$ radians. Find the length of chord $AB$.`,
            tex`圆心为 $O$，半径为 $12\,\mathrm{cm}$，圆心角 $AOB$ 为 $\dfrac{2\pi}{3}$ 弧度。求弦 $AB$ 的长。`,
          ],
          steps: [
            { math: tex`OM\perp AB,\qquad AM=MB`, reason: [tex`Drop a perpendicular from $O$ to the chord at $M$. The two right-angled triangles are congruent.`, tex`从 $O$ 向弦作垂线，垂足为 $M$。得到的两个直角三角形全等。`] },
            { math: tex`\angle AOM=\dfrac12\times\dfrac{2\pi}{3}=\dfrac{\pi}{3}`, reason: ['The perpendicular halves the angle at the centre.', '垂线把圆心角平分。'] },
            { math: tex`AM=12\sin\dfrac{\pi}{3}=6\sqrt3\,\mathrm{cm}`, reason: [tex`In triangle $AOM$, $AM$ is opposite the half-angle and $OA$ is the hypotenuse.`, tex`在三角形 $AOM$ 中，$AM$ 是半角的对边，$OA$ 是斜边。`] },
            { math: tex`AB=2AM=12\sqrt3\,\mathrm{cm}`, reason: ['Double the half-chord to obtain the full length.', '把半弦长乘以 2，得到整条弦的长度。'] },
          ],
          diagram: {
            afterStep: 1,
            prediction: [tex`Which angle belongs in the sine ratio for triangle $AOM$?`, tex`在直角三角形 $AOM$ 中，求半弦长应使用哪个角的正弦？`],
            figure: { ...circle, highlight: 'chord', bisect: true },
          },
        },
        practice: ['p1-foundation-4-angle-from-chord', 'p1-foundation-4-chord-length'],
      },
    ],
  },
]

export const translations: Readonly<Record<string, QuestionTranslation>> = {
  'p1-foundation-4-degrees-to-radians': { prompt: tex`将 $135^\circ$ 换算成弧度，用含 $\pi$ 的式子表示答案。` },
  'p1-foundation-4-radians-to-degrees': { prompt: tex`将 $\dfrac{7\pi}{12}$ 弧度换算成度数。` },
  'p1-foundation-4-arc-length': {
    context: tex`扇形半径为 $9\,\mathrm{cm}$，圆心角为 $\dfrac{2\pi}{5}$ 弧度。`,
    prompt: tex`求扇形的弧长，单位为厘米。答案用含 $\pi$ 的式子表示。`,
  },
  'p1-foundation-4-angle-from-arc': {
    context: tex`扇形半径为 $14\,\mathrm{cm}$，弧长为 $\dfrac{7\pi}{3}\,\mathrm{cm}$。`,
    prompt: tex`求扇形的圆心角，用 $\pi$ 的倍数表示弧度数。`,
  },
  'p1-foundation-4-radius-from-arc': {
    context: tex`一条长为 $\dfrac{15\pi}{4}\,\mathrm{cm}$ 的弧所对的圆心角为 $\dfrac{3\pi}{4}$ 弧度。`,
    prompt: '求圆的半径，单位为厘米。',
  },
  'p1-foundation-4-reflex-angle': {
    context: tex`两条半径所夹的较小角为 $\dfrac{5\pi}{9}$ 弧度。`,
    prompt: tex`求这两条半径所夹的优角，用 $\pi$ 的倍数表示弧度数。`,
  },
  'p1-foundation-4-sector-perimeter': {
    context: tex`扇形半径为 $7\,\mathrm{cm}$，弧长为 $\dfrac{5\pi}{2}\,\mathrm{cm}$。`,
    prompt: tex`求扇形的周长，单位为厘米。答案用含 $\pi$ 的式子表示。`,
  },
  'p1-foundation-4-sector-area': {
    context: tex`扇形半径为 $8\,\mathrm{cm}$，圆心角为 $\dfrac{5\pi}{6}$ 弧度。`,
    prompt: tex`求扇形面积，单位为 $\mathrm{cm}^2$。答案用含 $\pi$ 的式子表示。`,
  },
  'p1-foundation-4-angle-from-sector-area': {
    context: tex`扇形面积为 $\dfrac{15\pi}{2}\,\mathrm{cm}^2$，半径为 $5\,\mathrm{cm}$。`,
    prompt: tex`求扇形的圆心角，用 $\pi$ 的倍数表示弧度数。`,
  },
  'p1-foundation-4-radius-from-sector-area': {
    context: tex`扇形面积为 $24\pi\,\mathrm{cm}^2$，圆心角为 $\dfrac{3\pi}{4}$ 弧度。`,
    prompt: '求扇形的半径，单位为厘米。',
  },
  'p1-foundation-4-triangle-between-radii': {
    context: tex`圆心为 $O$，半径为 $10\,\mathrm{cm}$。点 $A$、$B$ 在圆上，圆心角 $AOB=\dfrac{2\pi}{3}$ 弧度。`,
    prompt: tex`求三角形 $AOB$ 的面积，单位为 $\mathrm{cm}^2$。答案用根式表示。`,
  },
  'p1-foundation-4-major-segment-area': {
    context: tex`圆的面积为 $36\pi\,\mathrm{cm}^2$，一条弦截出的小弓形面积为 $(9\pi-18)\,\mathrm{cm}^2$。`,
    prompt: tex`求大弓形面积，单位为 $\mathrm{cm}^2$。答案用含 $\pi$ 的式子表示。`,
  },
  'p1-foundation-4-minor-segment-area': {
    context: tex`在圆心为 $O$ 的圆中，弦 $AB$ 截出一个小弓形。小扇形面积为 $4\pi\,\mathrm{cm}^2$，三角形 $AOB$ 的面积为 $8\,\mathrm{cm}^2$。`,
    prompt: tex`求小弓形面积，单位为 $\mathrm{cm}^2$。答案用含 $\pi$ 的式子表示。`,
  },
  'p1-foundation-4-angle-from-chord': {
    context: tex`圆心为 $O$，半径为 $6\,\mathrm{cm}$，弦 $AB$ 长为 $6\sqrt{3}\,\mathrm{cm}$。`,
    prompt: tex`求较小的圆心角 $AOB$，用 $\pi$ 的倍数表示弧度数。`,
  },
  'p1-foundation-4-chord-length': {
    context: tex`圆心为 $O$，半径为 $8\,\mathrm{cm}$。弦 $AB$ 在 $O$ 处所对的角为 $\dfrac{\pi}{2}$ 弧度。`,
    prompt: tex`求 $AB$ 的长度，单位为厘米。答案用根式表示。`,
  },
}
