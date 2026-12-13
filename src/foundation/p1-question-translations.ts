import type { QuestionTranslation } from './types.ts'

const tex = String.raw

export const p1QuestionTranslations: Readonly<Record<string, QuestionTranslation>> = {
  'p1-learn-standard-form-equivalent-equation': {
    context: '原方程为 $2x^2+3=7x$。',
    prompt: '下列哪个方程与原方程等价，且右边为零？',
  },
  'p1-learn-standard-form-collect-both-sides': {
    context: '已知方程 $3x^2+x-6=2x-4$。',
    prompt: '将方程整理为 $3x^2+bx+c=0$ 的形式。只输入 $3x^2+bx+c$。',
  },
  'p1-foundation-1-monic-roots': {
    context: '对所有实数 $x$，等式 $x^2-3x-18=(x+p)(x+q)$ 都成立。',
    prompt: '求 $p$ 和 $q$。',
  },
  'p1-learn-monic-factorisation-factor-constants': {
    context: '对所有实数 $x$，等式 $x^2+2x-15=(x+p)(x+q)$ 都成立。',
    prompt: '求 $p$ 和 $q$。',
  },
  'p1-foundation-1-select-middle-term-split': {
    prompt: '用分组法对 $6x^2+7x+2$ 进行因式分解时，应将 $7x$ 拆成哪两项？',
  },
  'p1-foundation-1-nonmonic-roots': {
    context: '对所有实数 $x$，等式 $3x^2-x-10=(3x+p)(x+q)$ 都成立，其中 $p$ 和 $q$ 为整数。',
    prompt: '求 $p$ 和 $q$。',
  },
  'p1-learn-zero-product-choose-branches': {
    context: '已知方程 $(x-3)(x+2)=0$。',
    prompt: '下列哪个条件准确描述了方程的所有解？',
    options: ['$x-3=0$ 且 $x+2=0$', '$x-3=0$ 或 $x+2=0$', '只有 $x-3=0$', null],
  },
  'p1-foundation-1-zero-product-roots': {
    prompt: '解方程 $(2x-7)(x+4)=0$。',
  },
  'p1-foundation-1-inside-square-constant': {
    context: '对所有实数 $x$，等式 $x^2-16x+23=(x+p)^2+q$ 都成立。',
    prompt: '求 $p$。',
  },
  'p1-learn-square-inside-constant-find-p': {
    prompt: '已知等式 $x^2+9x+4=(x+p)^2+q$ 对所有实数 $x$ 成立，求 $p$。',
  },
  'p1-foundation-1-outside-constant': {
    prompt: '已知等式 $x^2-14x+15=(x-7)^2+q$ 对所有实数 $x$ 成立，求 $q$。',
  },
  'p1-learn-square-outside-constant-find-q': {
    prompt: '已知等式 $x^2+6x+2=(x+3)^2+q$ 对所有实数 $x$ 成立，求 $q$。',
  },
  'p1-foundation-1-nonmonic-completed-square': {
    prompt: '将 $3x^2+30x+7$ 写成 $3(x+p)^2+q$ 的形式。',
  },
  'p1-foundation-1-complete-square-negative-leading-coefficient': {
    prompt: '将 $-4x^2+12x-1$ 写成 $-4(x+p)^2+q$ 的形式。',
  },
  'p1-foundation-1-maximum-value': {
    prompt: '当 $x$ 为实数时，求 $11-3(x+5)^2$ 的最大值。',
    options: [null, null, null, '没有最大值。'],
  },
  'p1-learn-vertex-from-completed-square-read-point': {
    prompt: '求 $y=4(x-3)^2-7$ 的顶点坐标。',
  },
  'p1-learn-square-root-branches-choose-next-line': {
    context: '已知方程 $2(x-4)^2=10$。',
    prompt: '将平方项单独留在等号一侧并开平方后，得到下列哪一式？',
  },
  'p1-foundation-1-two-square-branches': {
    prompt: '解方程 $3(x+4)^2=12$。',
  },
  'p1-foundation-1-formula-substitution': {
    context: tex`用求根公式解 $5x^2+3x-4=0$。在化简分式或根式之前，两个根可写为 $x=\dfrac{p\pm\sqrt{q}}{10}$。`,
    prompt: '求 $p$ 和 $q$。',
  },
  'p1-foundation-1-formula-exact-roots': {
    prompt: '解方程 $4x^2-4x-1=0$，以精确形式给出两个根。',
  },
  'p1-foundation-1-hidden-real-roots': {
    context: '令 $u=x^2$ 后，方程 $x^4-7x^2-18=0$ 化为 $(u-9)(u+2)=0$。',
    prompt: '求满足原方程的所有实数 $x$。',
    options: ['$x=-9$ 或 $x=9$', '$x=-3$ 或 $x=3$', '只有 $x=3$',
      tex`$x=\pm3$ 或 $x=\pm\sqrt{2}$`],
  },
  'p1-learn-hidden-quadratics-solve-real-roots': {
    prompt: '求满足方程 $x^4-2x^2-35=0$ 的所有实数 $x$，以精确形式给出答案。',
  },
  'p1-foundation-1-upward-strict-interval': {
    prompt: '解不等式 $x^2-3x-10<0$。',
  },
  'p1-foundation-1-read-inequality-from-graph': {
    context: '示意图给出了二次函数 $y=f(x)$ 的图像。',
    prompt: '求使 $f(x)>0$ 的 $x$ 的取值范围。',
    options: [null, tex`$x\le -1$ 或 $x\ge 4$`, '$x<-1$ 或 $x>4$', null],
  },
  'p1-foundation-1-zero-discriminant': {
    context: tex`某二次方程的判别式为 $\Delta=0$。`,
    prompt: '下列哪一项描述了该方程的实根情况？',
    options: ['没有实根。', '有两个不同的实根。', '有一个实数重根。'],
  },
  'p1-learn-discriminant-negative-constant': {
    prompt: '求二次方程 $2x^2-5x-4=0$ 的判别式。',
  },
  'p1-foundation-1-intersection-x-values': {
    context: '直线 $y=x+3$ 与曲线 $y=x^2+4x-7$ 相交于两点。',
    prompt: '求这两个交点的 $x$ 坐标。',
  },
  'p1-learn-line-parabola-intersections-equation': {
    context: '直线 $y=2x-5$ 与抛物线 $y=x^2+3x-7$ 相交。',
    prompt: '下列哪个二次方程可用于求出交点的横坐标？',
  },
  'p1-foundation-1-tangent-parameter': {
    context: '直线 $y=2x+k$ 与曲线 $y=x^2+5$ 相切。两者的交点方程是 $x^2-2x+5-k=0$。',
    prompt: '求 $k$。',
  },
  'p1-foundation-1-point-of-contact': {
    context: '直线 $y=4x-6$ 与曲线 $y=x^2-2$ 相切。交点方程的重根是 $x=2$。',
    prompt: '求切点的坐标。',
  },
}
