import { MathText } from '../MathText'
import { angle, complex, eq, fmt, op, pi, poly } from './format'
import { angleOf, circleRay, dot, extrema, inclusive, norm, operate, sub, type State, type T } from './model'

type Row = [formula: string, explanation: string]
const tex = String.raw
const value = (n: number) => eq(n) + fmt(n)
const angularValue = (v: string) => v.startsWith('\\approx') ? v : '=' + v

function numbers(s: State, t: T): Row[] {
  const { z, b: w, operation } = s
  const result = operate(z, w, operation)
  if (operation === 'polar') {
    const rows: Row[] = [
    [tex`|z|=\sqrt{x^2+y^2}${value(norm(z))}`, t('Use the two perpendicular components to find the distance from the origin.', '用两个互相垂直的分量求点到原点的距离。')],
    norm(z) === 0
      ? ['z=0', t('At the origin there is no direction, so the argument is undefined.', '原点处没有方向，因此辐角无定义。')]
      : [tex`\arg z${angularValue(angle(angleOf(z)))}`, t('Measure from the positive real axis. Choose the angle in $(-\\pi,\\pi]$.', '从正实轴量起，按象限取 $(-\\pi,\\pi]$ 内的角。')],
    ]
    if (norm(z)) rows.push(['z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}',
      t('Use $r=|z|$ and $\\theta=\\arg z$ to write the same point in polar form.', '用 $r=|z|$ 和 $\\theta=\\arg z$ 写出同一个点的极形式。')])
    return rows
  }
  if (operation === 'conjugate') return [
    ['z^*=x-iy=' + complex({ x: z.x, y: -z.y }), t('Reflect in the real axis. Only the imaginary part changes sign.', '关于实轴对称，只有虚部变号。')],
    ['|z^*|=|z|' + value(norm(z)), t('Reflection preserves the distance from the origin.', '对称前后，到原点的距离相等。')],
  ]
  if (operation === 'add' || operation === 'subtract') {
    const sign = operation === 'add' ? '+' : '-'
    return [
      [tex`z=x+iy,\quad w=u+iv`, t('Read the real and imaginary components separately.', '分别读出实部与虚部。')],
      [tex`z${sign}w=(x${sign}u)+i(y${sign}v)`, operation === 'add'
        ? t('Start at $z$ and move by the vector representing $w$.', '从 $z$ 出发，沿表示 $w$ 的向量平移。')
        : t('Start at $z$ and move by the vector representing $-w$.', '从 $z$ 出发，沿表示 $-w$ 的向量平移。')],
    ]
  }
  const divide = operation === 'divide'
  if (!result) return [
    ['w=0', t('The divisor is at the origin.', '除数对应原点。')],
    [tex`|w|^2=0`, t('Division by zero is undefined. Move $w$ away from the origin.', '除数不能为零。请把 $w$ 移离原点。')],
  ]
  const q = divide ? 'q' : 'zw'
  return [
    [divide ? tex`|q|=\frac{|z|}{|w|}${value(norm(result))}` : tex`|zw|=|z||w|${value(norm(result))}`,
      divide ? t('Divide the length by the modulus of $w$.', '把原长度除以 $w$ 的模。') : t('Scale the length by the modulus of $w$.', '用 $w$ 的模乘原长度。')],
    norm(result) === 0
      ? [q + '=0', t('The result lies at the origin and has no argument.', '结果在原点，辐角无定义。')]
      : [tex`\arg(${q})\equiv\arg z${divide ? '-' : '+'}\arg w`,
        t('Rotate about the origin. Reduce the angle modulo $2\\pi$ to $(-\\pi,\\pi]$.', '绕原点旋转，再加减 $2\\pi$ 的整数倍，使角落在 $(-\\pi,\\pi]$ 内。')],
  ]
}

function tangentAngles({a, radius}: State, t: T): Row {
  const {tangents:[first,second]} = extrema(a,radius)
  const lo = angleOf(first)!, hi = angleOf(second)!
  const formula = '\\arg T_1'+angularValue(angle(lo))+',\\quad \\arg T_2'+angularValue(angle(hi))
  return [formula,lo > hi
    ? t('The directions cross the cut at $\\pi$. Use $( -\\pi,\\arg T_2]$ and $[\\arg T_1,\\pi]$ separately.',
        '方向跨过主辐角的分界，分成 $(-\\pi,\\arg T_2]$ 和 $[\\arg T_1,\\pi]$ 两段。')
    : t('The extreme arguments occur at the two contacts. Subtract and add $\\beta$ to $\\arg a$.',
        '两个切点给出最小与最大辐角。分别用 $\\arg a$ 减去和加上 $\\beta$。')]
}

function steps(s: State, t: T): Row[] {
  const { a, b, z, radius: r, relation, reverse } = s
  switch (s.mode) {
    case 'number': return numbers(s, t)
    case 'quadratic': {
      const d = s.linear ** 2 - 4 * s.constant
      return [
        [tex`\Delta=b^2-4c${value(d)}`, t('Read $b$ and $c$ from $z^2+bz+c=0$, including their signs.', '对照 $z^2+bz+c=0$，读出带符号的 $b$ 和 $c$。')],
        d < 0
          ? [tex`z=\frac{-b\pm i\sqrt{-\Delta}}{2}`, t('The roots have opposite imaginary parts and the same real part. Reflect one in the real axis.', '两根实部相同，虚部互为相反数，在图上关于实轴对称。')]
          : d === 0
            ? [tex`z=-\frac{b}{2}`, t('The two roots coincide at one point on the real axis.', '二重根在实轴上对应同一个点。')]
            : [tex`z=\frac{-b\pm\sqrt{\Delta}}{2}`, t('Both roots lie on the real axis, equally far from $-\\frac{b}{2}$.', '两根都在实轴上，到 $-\\frac{b}{2}$ 的距离相等。')],
      ]
    }
    case 'cubic': return [
      ['u^*=' + complex({ x: z.x, y: -z.y }), z.y === 0
        ? t('Here $u$ is real. The two chosen factors coincide.', '此时 $u$ 为实数，这里选取的两个因式相同。')
        : t('With real coefficients, a non-real root brings its conjugate. Reflect $u$ in the real axis.', '实系数多项式的非实根成共轭对。把 $u$ 关于实轴对称。')],
      ['(z-u)(z-u^*)=' + poly([1, -2*z.x, dot(z,z)]), t('The sum $u+u^*$ and product $uu^*$ are both real.', '两根之和 $u+u^*$ 与积 $uu^*$ 都是实数。')],
      ['f(z)=(z-r)(z-u)(z-u^*)', t('Include the factor for the real root $r$. Each distinct root gives one point.', '再乘上实根 $r$ 对应的因式。不同的根各对应一个点。')],
    ]
    case 'square': return [
      [tex`x^2-y^2=${fmt(z.x)},\quad 2xy=${fmt(z.y)}`, t('Write $z=x+iy$. Expand $z^2=w$ and equate real and imaginary parts.', '设 $z=x+iy$，展开 $z^2=w$，分别比较实部与虚部。')],
      [tex`x^2+y^2=|w|${value(norm(z))}`, t('Take moduli. Add this equation to the first to obtain $2x^2$.', '两边取模。将此式与第一式相加，得到 $2x^2$。')],
      norm(z) === 0
        ? ['x=y=0', t('Both roots coincide at the origin.', '两个根在原点重合。')]
        : ['z_2=-z_1', t('Check the signs using $2xy$. The two roots are opposite through the origin.', '用 $2xy$ 核对符号。两根互为相反数，关于原点对称。')],
    ]
    case 'cube': return [
      [tex`h=\sqrt[3]{${fmt(s.constant)}}${value(Math.cbrt(s.constant))}`, t('Find the real cube root first. It lies on the real axis.', '先求实立方根，在实轴上标出它。')],
      ['(z-h)(z^2+hz+h^2)=0', t('Factor the difference of cubes $z^3-h^3$.', '将立方差 $z^3-h^3$ 分解因式。')],
      s.constant === 0
        ? ['z=0', t('All three roots coincide at the origin.', '三个根在原点重合。')]
        : [tex`z=h,\quad z=h\frac{-1\pm i\sqrt{3}}{2}`, t('Solve the quadratic factor. The roots lie on a circle of radius $|h|$, spaced by $\\frac{2\\pi}{3}$.', '解二次因式对应的方程。三个根都在半径为 $|h|$ 的圆上，相邻夹角为 $\\frac{2\\pi}{3}$。')],
    ]
    case 'circle': {
      const d = norm(a)
      if (r === 0) return [
        ['|z-a|=0\\iff z=a', t('Only the centre is at zero distance from $a$.', '只有圆心到 $a$ 的距离为零。')],
        [relation === '<' ? '\\varnothing' : relation === '>' ? '\\mathbb C\\setminus\\{a\\}' : relation === '≥' ? '\\mathbb C' : '\\{a\\}',
          t('A distance cannot be negative. Check whether equality is allowed.', '距离不能为负数，再看是否允许取等号。')],
      ]
      if (s.bounds && relation === '=') {
        const limits: Row[] = [
        [tex`\min|z|=\big||a|-r\big|${value(Math.abs(d-r))}`, t('The nearest point is on the side facing the origin. If $a=0$, every point is equally near.', '靠近原点的一侧给出最小值。若 $a=0$，圆周各点到原点等距。')],
        [tex`\max|z|=|a|+r${value(d+r)}`, t('The greatest distance is the distance to the centre plus the radius.', '最远距离等于原点到圆心的距离加半径。')],
        d > r
          ? [tex`\sin\beta=\frac{r}{|a|}`, t('The radius is perpendicular to the tangent at contact. Measure $\\beta$ at the origin between the tangent and the line to the centre.', '切点处的半径垂直于切线。$\\beta$ 是切线与原点到圆心的连线所成的锐角。')]
          : ['|a|' + (d === r ? '=' : '<') + 'r', d === r
            ? t('The circle passes through the origin. Its tangent there is perpendicular to the radius.', '圆经过原点，该点处的切线与半径垂直。')
            : t('The origin lies inside the circle, so no tangent passes through it.', '原点在圆内，不能从原点向圆作切线。')],
        ]
        if (d > r) limits.push(tangentAngles(s,t))
        return limits
      }
      return [
        [tex`|z-a|^2=(x${offset(a.x)})^2+(y${offset(a.y)})^2`, t('Read $|z-a|$ as the distance from $z=x+iy$ to the centre $a$.', '把 $|z-a|$ 看作 $z=x+iy$ 到圆心 $a$ 的距离。')],
        ['|z-a|' + op(relation) + fmt(r), relation === '='
          ? t('Keep only the circumference. Every point on it is one radius from $a$.', '只取圆周。圆周上的点到 $a$ 的距离都等于半径。')
          : region(relation === '<' || relation === '≤', inclusive(relation), t)],
      ]
    }
    case 'bisector': {
      const delta = sub(b,a)
      if (!norm(delta)) return [
        ['a=b', t('Both distances are equal for every $z$.', '对任意 $z$，两个距离都相等。')],
        [inclusive(relation) ? '\\mathbb C' : '\\varnothing', t('Equality gives the whole plane. A strict inequality gives no points.', '允许等号时取整个平面，严格不等式无解。')],
      ]
      const x = 2*delta.x, y = 2*delta.y
      const lhs = (x ? poly([x,0],'x') : '') + (x && y>0 ? '+' : '') + (y ? poly([y,0],'y') : '')
      return [
        ['|z-a|^2' + op(relation) + '|z-b|^2', t('Square the non-negative distances. Equal distances give the perpendicular bisector.', '两边距离非负，可以直接平方。等距点组成垂直平分线。')],
        [lhs + op(relation) + fmt(dot(b,b)-dot(a,a)), t('Substitute $z=x+iy$. The $x^2+y^2$ terms cancel.', '代入 $z=x+iy$，消去两边的 $x^2+y^2$。')],
        [tex`m=\frac{a+b}{2}`, relation === '='
          ? t('Draw the line through the midpoint $m$ perpendicular to the segment joining $a$ and $b$.', '过中点 $m$ 作垂直于 $a,b$ 连线的直线。')
          : region(relation === '<' || relation === '≤', inclusive(relation), t, true)],
      ]
    }
    case 'ray': return [
      [tex`\theta${angularValue(pi(s.angle))}`, reverse
        ? t('The orange arrow points from $z$ to $a$. The blue ray from $a$ must point opposite to the given direction.', '橙色箭头从 $z$ 指向 $a$。从 $a$ 画蓝色射线时，要取给定角的反方向。')
        : t('Draw the blue ray from $a$ at this angle. Compare it with the orange arrow from $a$ to $z$.', '从 $a$ 出发画给定角的蓝色射线，再与从 $a$ 指向 $z$ 的橙色箭头比较。')],
      [tex`u=\cos\theta+i\sin\theta`, t('A unit step has horizontal component $\\cos\\theta$ and vertical component $\\sin\\theta$.', '沿这个角的方向走一个单位，水平与竖直分量分别为 $\\cos\\theta$ 和 $\\sin\\theta$。')],
      [tex`z=a${reverse ? '-' : '+'}tu,\quad t>0`, t('The distance $t$ must be positive. At $z=a$ the argument is undefined.', '距离 $t$ 必须为正。$z=a$ 时辐角无定义，因此端点不取。')],
    ]
    case 'intersection': {
      const { parameters, points } = circleRay(s)
      const sign = reverse ? '-' : '+'
      return [
        [tex`z=b${sign}tu,\quad t>0`, t('For the given angle $\\theta$, set $u=\\cos\\theta+i\\sin\\theta$. Measure $t$ from $b$.', '用给定辐角 $\\theta$ 写出 $u=\\cos\\theta+i\\sin\\theta$。从端点 $b$ 量出距离 $t$。')],
        [tex`|b-a${sign}tu|^2=${fmt(r*r)}`, t('Substitute into the circle equation. Expand the squared modulus to form a quadratic in $t$.', '代入圆的方程。展开模的平方，得到关于 $t$ 的二次方程。')],
        [parameters.length ? 't' + eq(...parameters) + parameters.map(fmt).join(',\\;') : '\\Delta<0',
          !parameters.length ? t('No real parameter exists. Even the extended line misses the circle.', '没有实数解。射线所在直线也与圆无交点。')
          : t('Discard $t\\le 0$ and substitute the remaining values. Intersections: ', '舍去 $t\\le 0$ 的解，再将保留的值代回。交点数为 ') + points.length + t('.', '。')],
      ]
    }
    case 'sector': return [
      [tex`0${op(s.lower?'≤':'<')}\arg(z-a)${op(s.edge?'≤':'<')}${s.angle}^\circ`, t('Measure from the positive real direction at $a$. A solid edge permits equality.', '在 $a$ 处从正实轴方向量角。实线边界表示可以取等号。')],
      ['|z-a|' + op(s.arc?'≤':'<') + fmt(r), s.arc
        ? t('Include points on the arc only where the angle condition also holds.', '圆弧上还要满足角度条件的点才取到。')
        : t('Keep points strictly inside the circle. Exclude the entire arc.', '只取圆内的点，整段圆弧都不取。')],
      [r ? 'z\\ne a' : '\\varnothing', t('Both conditions must hold. The vertex is always excluded because zero has no argument.', '两个条件必须同时满足。零的辐角无定义，因此顶点始终不取。')],
    ]
  }
}

function offset(n: number) {
  return n === 0 ? '' : (n < 0 ? '+' : '-') + fmt(Math.abs(n))
}

function region(first: boolean, closed: boolean, t: T, bisector = false) {
  const side = bisector
    ? (first ? t('Take the side containing $a$. ', '取含 $a$ 的一侧。') : t('Take the side containing $b$. ', '取含 $b$ 的一侧。'))
    : (first ? t('Take the interior. ', '取圆内。') : t('Take the exterior. ', '取圆外。'))
  return side + (closed ? t('Include the solid boundary.', '实线边界取到。') : t('Exclude the dashed boundary.', '虚线边界不取。'))
}

export function Explanation({ s, t }: { s: State; t: T }) {
  return <>{steps(s, t).map(([formula, reason], i) => <div key={i}>
    <p><MathText value={'$\\displaystyle ' + formula + '$'} translate component="p3" /></p>
    <p><MathText value={reason} translate component="p3" /></p>
  </div>)}</>
}
