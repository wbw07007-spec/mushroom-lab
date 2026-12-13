import { algebraTerms } from './algebra-terms.ts'
import { calculusTerms, functionTerms, geometryTerms, trigTerms } from './geometry-function-terms.ts'
import { statisticsTerms } from './statistics-terms.ts'
import { vectorMotionTerms } from './vector-motion-terms.ts'

export type StudySubject = 'general' | 'functions' | 'trigonometry' | 'integration' | 'statistics' | 'vectors' | 'motion'

export function studySubject(page: string): StudySubject {
  if (/^(?:m1|mechanics)/.test(page)) return 'motion'
  if (/^(?:vector-lab|p3-vectors|foundation\/(?:p3\/9|ig0580\/7)\b)/.test(page)) return 'vectors'
  if (/^foundation\/(?:s1\b|ig0580\/[89]\b)/.test(page)) return 'statistics'
  if (/^(?:(?:learn|foundation)\/p1\/9\b|foundation\/p3\/(?:5|8|10)\b|integration\b)/.test(page)) return 'integration'
  if (/^(?:(?:learn|foundation)\/p1\/5\b|foundation\/(?:p3\/3|ig0580\/6)\b|trigonometry\b)/.test(page)) return 'trigonometry'
  if (/^(?:(?:learn|foundation)\/p1\/2\b|foundation\/ig0580\/2\b|library|function-lab|functions\b)/.test(page)) return 'functions'
  return 'general'
}

type Vocabulary = Readonly<Record<string, string>>
const common: Vocabulary = {
  ...algebraTerms, ...functionTerms, ...geometryTerms, ...trigTerms, ...calculusTerms,
  '直角坐标形式': 'Cartesian form', '方程': 'equation', '非零常数': 'non-zero constant',
  '方程组': 'system of equations', '相切': 'tangency', '相交': 'intersect', '平行': 'parallel', '垂直': 'perpendicular',
  '夹角': 'included angle', '参数': 'parameter', '自变量': 'independent variable', '因变量': 'dependent variable',
  '纵向分量': 'vertical component', '横向分量': 'horizontal component', '竖直分量': 'vertical component',
  '水平分量': 'horizontal component', '位移': 'displacement', '水平位移': 'horizontal displacement',
  '竖直位移': 'vertical displacement', '方向向量': 'direction vector', '位置向量': 'position vector',
  '位移向量': 'displacement vector', '列向量': 'column vector', '向量': 'vector',
  '向量方程': 'vector equation', '三维向量': '3D vectors', '直线向量方程': 'vector equation of a line',
  '函数变换': 'function transformations', '梯度': 'gradient', '函数绘图': 'function graphs',
  '运动图像': 'motion graphs', '受力图': 'free-body diagram', '力学': 'mechanics',
  '概率与统计': 'probability and statistics', '数据分析': 'data analysis', '概率分布': 'probability distribution',
  '统计': 'statistics', '微积分': 'calculus', '进阶微积分': 'further calculus',
  '图形': 'figure', '变换与向量': 'transformations and vectors', '代数与图像': 'algebra and graphs',
  '网格交点': 'grid intersection', '标准草图': 'reference sketch',
  '表达式': 'expression', '代数式': 'algebraic expression', '根号': 'radical sign',
  '几何级数': 'geometric series', '弦': 'chord', '圆': 'circle', '角': 'angle', '弧': 'arc',
  '交集': 'intersection', '并集': 'union', '概率': 'probability', '勾股定理': 'Pythagoras’ theorem',
  '转折点': 'turning point', '横轴交点': 'x-intercept', '纵轴交点': 'y-intercept',
  '根': 'root', '平方项': 'squared term', '水平伸缩因子': 'horizontal scale factor',
  '实数集': 'set of real numbers', '实数根': 'real root', '正根': 'positive root', '负根': 'negative root',
  '自变量的值': 'input value', '函数输入': 'function input', '一次式的幂': 'power of a linear expression',
  '平方': 'square', '开平方': 'taking square roots', '分数次幂': 'fractional power', '乘方': 'power',
  '坐标网格': 'coordinate grid', '坐标辅助线': 'coordinate guides', '偶函数': 'even function', '奇函数': 'odd function',
  '梯度函数': 'gradient function', '驻点坐标': 'coordinates of a stationary point',
  '扇形面积': 'area of a sector', '弓形面积': 'area of a segment', '扇形周长': 'perimeter of a sector',
  '垂直高': 'perpendicular height', '圆周': 'circumference', '圆面': 'circular face', '平面图形': 'plane shape',
  '同旁内角': 'co-interior angles', '一周角': 'full turn', '半周角': 'half turn', '三角算式': 'trigonometric expression',
  '指定项': 'specified term', '已知项': 'known term', '缺项': 'missing term', '换元': 'substitution',
  '积分式': 'integral', '对数真数': 'argument of a logarithm', '数据': 'data',
  '度量': 'mensuration', '数列与级数': 'sequences and series', '二次函数与方程': 'quadratics',
  '几何术语': 'geometrical terms', '旋转对称': 'rotational symmetry', '三角形面积': 'area of a triangle',
  '竖直高度': 'vertical height', '垂直高度': 'perpendicular height', '垂直距离': 'perpendicular distance',
  '面积比': 'area ratio', '体积比': 'volume ratio', '线面夹角': 'angle between a line and a plane',
  '棱长': 'edge length', '球面': 'spherical surface', '球': 'sphere',
  '最小公倍数': 'lowest common multiple', '负平方根': 'negative square root', '正平方根': 'positive square root',
}

const special: Record<StudySubject, Vocabulary> = {
  general: {},
  functions: { '原函数': 'original function', '原输入': 'original input' },
  integration: { '原函数': 'antiderivative', '微分': 'differential', '上限': 'upper limit', '下限': 'lower limit', '上下限': 'limits of integration' },
  trigonometry: { '内角': 'inner angle', '内角度': 'inner angle' },
  statistics: { ...statisticsTerms, '统计': 'statistics', '分数': 'score', '积分': 'points', '周期': 'cycle' },
  vectors: { ...vectorMotionTerms, '两个向量的夹角': 'angle between two vectors' },
  motion: vectorMotionTerms,
}

// Do not translate pieces of a non-mathematical phrase or an input instruction.
const protectedPhrases = [
  '根据', '根本', '这对数', '根插条', '根柱', '考试分数', '练习分数', '分数记录',
  '确定', '从距离', '边角料', '水平移至', '垂直向下', '其余数据', '草本配方', '水果配方', '同一组配方',
  '输入框', '输入法', '输入格式', '输入答案', '请输入', '只输入', '先输入', '直接输入', '输入关于', '输入数值',
  '角落', '视角', '角色', '三角板', '视觉', '足球', '篮球', '网球', '乒乓球', '气球', '彩球',
  '红球', '白球', '蓝球', '黄球', '黑球', '绿球', '小球', '抽球', '球袋', '球员', '球赛',
  '圆整', '重新输入', '重新计算', '点击', '点按', '每次', '积分榜', '部分数字', '重新排列',
]
const protectedSet = new Set(protectedPhrases)
const patterns = new Map<StudySubject, RegExp>()

function pattern(subject: StudySubject) {
  let result = patterns.get(subject)
  if (!result) {
    const phrases = new Set([...protectedPhrases, ...Object.keys(common), ...Object.keys(special[subject])])
    const alternatives = [...phrases].sort((a, b) => b.length - a.length)
      .map(key => key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    // Do not consume part of a longer term starting one character later.
    result = new RegExp('(' + alternatives.map(key => {
      if (key === '求导') return '求导(?!函数|数)'
      if (key === '展开图') return '展开图(?!像)'
      if (key === '角落') return '角落(?!在)'
      if (key === '对数') return '对数(?!据)'
      if (key === '面积比') return '面积比(?!较)'
      return key
    }).join('|') + ')', 'gu')
    patterns.set(subject, result)
  }
  return result
}

export type StudyToken = string | { zh: string; en: string }

// Only plain prose goes here. MathText separates KaTeX spans before looking up terms.
export function studyTokens(text: string, subject: StudySubject): StudyToken[] {
  if (!/\p{Script=Han}/u.test(text)) return [text]
  const result: StudyToken[] = []
  let start = 0
  for (const match of text.matchAll(pattern(subject))) {
    const zh = match[0]
    const index = match.index
    if (protectedSet.has(zh)) continue
    if (zh === '输入' && ((subject !== 'functions' && !text.includes('输出')) ||
      /^(一个|分数|精确|负号|直线|原函数|表达式|不等式|数值)/.test(text.slice(index + 2)))) continue
    if (zh === '对数' && text[index - 1] === '两' && !text.startsWith('对数相减', index)) continue
    if (subject === 'statistics' && (zh === '配方' || zh === '根')) continue
    if (zh === '球' && (subject === 'statistics' || subject === 'motion')) continue
    const en = zh === '分数' && /占总人数|输入|数值或|小数|百分数|写成|化为/.test(text) ? 'fraction'
      : zh === '原函数' && text.slice(0, index).endsWith('一个') ? 'antiderivative'
      : zh === '角度' && /弧度|角度表示|角度换算/.test(text) ? 'degrees'
      : special[subject][zh] ?? common[zh]
    if (index > start) result.push(text.slice(start, index))
    result.push({ zh, en })
    start = index + zh.length
  }
  if (start < text.length) result.push(text.slice(start))
  return result
}
