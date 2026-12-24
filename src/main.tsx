import { lazy, Suspense, useEffect, useLayoutEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import 'katex/dist/katex.min.css'
import './styles.css'
import mushroomMark from './mushroom-mark.svg'
import { LabCard, LabEntrances } from './LabEntrances'
import { P1ClassroomLink } from './P1ClassroomLink'
import { StudyLanguage, StudyTerms } from './StudyTerms'
import { studySubject } from './content/study-terms'
import { homeworkHref, homeworkSolutions } from './content/homework-solutions'
import { practiceTopicCatalog } from './content/practice-topic-catalog'
import { foundationCourseForRoute, readLastFoundationQuestion } from './foundation/learning-navigation'
import { isP1LearningRoute, p1StudyHome } from './foundation/p1-learning-routes'
import type { FoundationRouteProps } from './foundation/FoundationPractice'
import type { FoundationCourse } from './foundation/types'
import { getPracticeGraph } from './function-lab/practice-graphs'
import { isVectorExplore, vectorExploreRoute, vectorMode, vectorRoute, vectorScenes } from './vector-lab/vector-routes'
import { isMechanicsRoute } from './mechanics/m1-routes'

const VectorLab = lazy(() => import('./vector-lab/VectorLab').then(module => ({ default: module.VectorLab })))
const VectorExplore = lazy(() => import('./vector-lab/VectorExplore').then(module => ({ default: module.VectorExplore })))
const FunctionLab = lazy(() => import('./function-lab/FunctionLab').then(module => ({ default: module.FunctionLab })))
const ArgandLab = lazy(() => import('./argand-lab/ArgandLab').then(module => ({ default: module.ArgandLab })))
const MotionPractice = lazy(() => import('./mechanics/MotionPractice').then(module => ({ default: module.MotionPractice })))

const LegacyPractice = lazy(() => import('./LegacyPractice').then(module => ({ default: module.LegacyPractice })))
const TeacherPractice = lazy(() => import('./TeacherPractice').then(module => ({ default: module.TeacherPractice })))

const loadFoundationBank = {
  p1: async () => {
    const [bank, learning] = await Promise.all([import('./foundation/chapters'), import('./foundation/p1-study')])
    return {
      chapters: bank.foundationChapters, checks: bank.foundationChecks,
      learningGroups: learning.p1LearningGroups, questionTranslations: learning.p1QuestionTranslations,
    }
  },
  p3: () => import('./foundation/p3-chapters').then(module => ({ chapters: module.p3Chapters })),
  s1: () => import('./foundation/s1-chapters').then(module => ({ chapters: module.s1Chapters })),
  ig0580: () => import('./foundation/ig0580-chapters').then(module => ({ chapters: module.ig0580Chapters })),
}
function foundationPracticeFor(course: FoundationCourse) {
  return lazy(async () => {
    const [{ FoundationPractice }, bank] = await Promise.all([
      import('./foundation/FoundationPractice'), loadFoundationBank[course](),
    ])
    return {
      default: (props: FoundationRouteProps) => <FoundationPractice {...props} course={course} {...bank} />,
    }
  })
}
const foundationPractices = {
  p1: foundationPracticeFor('p1'), p3: foundationPracticeFor('p3'), s1: foundationPracticeFor('s1'),
  ig0580: foundationPracticeFor('ig0580'),
}

const pages = [
  ['home', 'Home', '首页'], ['academy', 'Academy', '课程'],
  ['practice', 'Practice', '练习'], ['math-lab', 'Math Lab', '数学实验室'], ['library', 'Resource Library', '资源库'],
  ['about', 'About', '关于本站'],
]
const standardRoutes = new Set([...pages.map(([id]) => id), 'teacher', 'past-papers', 'p3', 'p3-vectors'])
const foundationDirectory = '#foundation/p1'
const p3FoundationDirectory = '#foundation/p3'
const s1FoundationDirectory = '#foundation/s1'
const ig0580FoundationDirectory = '#foundation/ig0580'
const syllabus = 'https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf'
const studyNotes = [
  { course: '9709 · P1', practiceHref: foundationDirectory, files: [
    ['p1-chapters-1-9.pdf', 'Chapters 1–9 · 29 pages', '第 1–9 章 · 29 页'],
  ] },
  { course: '9709 · P3', practiceHref: p3FoundationDirectory, files: [
    ['p3-chapters-1-11.pdf', 'Chapters 1–11 · 69 pages', '第 1–11 章 · 69 页'],
  ] },
  { course: '9709 · M1', practiceHref: '#m1', files: [
    ['m1-chapters-1-9.pdf', 'Chapters 1–9 · 37 pages', '第 1–9 章 · 37 页'],
  ] },
  { course: '0580 · Extended', practiceHref: ig0580FoundationDirectory, files: [
    ['Number', '数与运算'], ['Algebra and graphs', '代数与图像'], ['Coordinate geometry', '坐标几何'],
    ['Geometry', '几何'], ['Mensuration', '度量'], ['Trigonometry', '三角学'],
    ['Transformations and vectors', '变换与向量'], ['Probability', '概率'], ['Statistics', '统计'],
  ].map(([en, cn], index) => ['ig0580-' + String(index + 1).padStart(2, '0') + '.pdf', en, cn] as const) },
] as const

type Navigation = { page: string; origin?: { page: string; scroll: number }; restoreScroll?: number }

// Keep unsent work mounted during a lab visit, even when switching 3D scenes.
function useNavigation() {
  const [view, setView] = useState<Navigation>(() => ({ page: location.hash.slice(1) || 'home' }))
  useEffect(() => {
    function navigate() {
      const page = location.hash.slice(1) || 'home'
      const scroll = window.scrollY
      const lab = page === 'argand-lab' || page === 'function-lab' || getPracticeGraph(page) || vectorMode(page) || isVectorExplore(page)
      setView(previous => {
        const study = foundationCourseForRoute(previous.page) || isP1LearningRoute(previous.page) ||
          previous.page === 'library' || practiceTopicCatalog.some(topic => topic.id === previous.page) ||
          (page === 'argand-lab' && (previous.page === 'academy' || previous.page === 'p3'))
        const origin = study ? { page: previous.page, scroll } : previous.origin
        return { page, origin: lab ? origin : undefined, restoreScroll: previous.origin?.page === page ? previous.origin.scroll : 0 }
      })
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])
  useLayoutEffect(() => {
    if (view.restoreScroll !== undefined) window.scrollTo(0, view.restoreScroll)
  }, [view])
  return view
}

function App() {
  const { page, origin } = useNavigation()
  const studyPage = origin?.page ?? page
  const backHref = origin && '#' + origin.page
  const practiceTopic = practiceTopicCatalog.find(topic => topic.id === studyPage)
  const labMode = vectorMode(page)
  const exploringVectors = isVectorExplore(page)
  const practiceGraph = getPracticeGraph(page)
  const drawingFunctions = page === 'function-lab' || Boolean(practiceGraph)
  const drawingComplex = page === 'argand-lab'
  const motionPage = isMechanicsRoute(page)
  const learningPage = isP1LearningRoute(page)
  const foundationRoute = foundationCourseForRoute(studyPage) || isP1LearningRoute(studyPage) ? studyPage : undefined
  const foundationCourse = foundationCourseForRoute(foundationRoute ?? '') ?? 'p1'
  const FoundationPractice = foundationPractices[foundationCourse]
  const lastQuestion = page === 'home' ? readLastFoundationQuestion() : null
  const lastP3Question = page === 'p3' ? readLastFoundationQuestion('p3') : null
  const knownRoute = standardRoutes.has(page) || practiceTopic || foundationRoute ||
    labMode || exploringVectors || drawingFunctions || drawingComplex || motionPage
  const practiceHome = motionPage ? '#m1'
    : foundationCourse === 'ig0580' ? ig0580FoundationDirectory
    : foundationCourse === 's1' ? s1FoundationDirectory
    : foundationCourse === 'p3' || page === 'p3' || page === 'p3-vectors' || drawingComplex ? p3FoundationDirectory : foundationDirectory
  const [zh, setZh] = useState(() => new URLSearchParams(window.location.search).get('lang') === 'zh')
  const t = (en: string, cn: string) => zh ? cn : en
  useEffect(() => { document.documentElement.lang = zh ? 'zh-CN' : 'en' }, [zh])

  return <>
    <header><div className="nav">
      <a className="brand" href="#home"><img className="logo" src={mushroomMark} alt="" width="40" height="40" /><span>Mushroom Lab</span></a>
      <nav aria-label={t('Main navigation', '主导航')}>{pages.map(([id,en,cn]) =>
        <a key={id} href={id === 'practice' ? practiceHome : '#' + id}
          aria-current={page === id || (id === 'practice' && !origin && (practiceTopic || (foundationRoute && !learningPage) || motionPage)) ? 'page' :
          (id === 'math-lab' && (labMode || exploringVectors || drawingFunctions || drawingComplex)) ||
          (id === 'academy' && (learningPage || page === 'p3' || page === 'p3-vectors')) ? 'location' : undefined}>{t(en,cn)}</a>)}</nav>
      <button className="language" onClick={() => setZh(!zh)} lang={zh ? 'en' : 'zh-CN'}>{zh ? 'English' : '中文'}</button>
    </div></header>
    <StudyLanguage.Provider value={zh && page !== 'teacher' ? studySubject(page) : null}>
    <main>
    {page === 'home' && <>
      <section className="hero">
        <div><p className="eyebrow">{t('Independent mathematics education', '国际课程数学学习平台')}</p>
        <h1>{t('Explore Mathematics', '用不同的方式')} <em>{t('Differently.', '探索数学。')}</em></h1>
        <p><StudyTerms>{t('Learn one skill at a time with worked examples, practice and interactive graphs for Cambridge IGCSE and A Level.',
          '从一个知识点开始，学例题、做练习，用图像验证想法。适用于 Cambridge IGCSE 和 A Level 数学。')}</StudyTerms></p>
        <div className="actions">
          <a className="button" href={lastQuestion?.href ?? foundationDirectory}>
            {lastQuestion ? t('Continue P1 practice', '继续 P1 练习') : t('P1 basics · 9 chapters', 'P1 基础练习 · 9 章')} →
          </a>
          <a href={p1StudyHome}>{t('P1 self-study', 'P1 自学')}</a>
          {lastQuestion ? <a href={foundationDirectory}>{t('Choose a chapter', '选择章节')}</a>
            : <a href="#academy">{t('Browse courses', '浏览课程')}</a>}
        </div>
        {lastQuestion && <p className="hero-resume"><StudyTerms>{t(...lastQuestion.chapter)}</StudyTerms> · <StudyTerms>{t(...lastQuestion.section)}</StudyTerms> · <StudyTerms>{t(...lastQuestion.question)}</StudyTerms></p>}
        <P1ClassroomLink t={t} />
        </div>
        <LabEntrances t={t} />
      </section>
      <section className="cards home-links">{[['academy','Academy','课程中心','Choose a course and chapter.','按课程和章节开始学习。'],['library','Resource Library','资源库','Study notes and homework solutions.','查看知识点讲义与作业详解。'],['about','About Mushroom Lab','关于本站','How to use the lab for independent study.','了解怎样用 Mushroom Lab 自主学习。']].map(([id,en,cn,desc,cd]) =>
        <a className="card" key={id} href={'#'+id}><h2>{t(en,cn)}</h2><p>{t(desc,cd)}</p><span aria-hidden="true">↗</span></a>)}</section>
    </>}
    {page === 'academy' && <div className="academy">
      <div className="academy-title">
        <h1 className="practice-title">{t('Mushroom Academy','课程中心')}</h1>
        <a href={syllabus}>{t('9709 official syllabus', '9709 官方考纲')} ↗</a>
      </div>
      <div className="academy-pure">
        <article className="card">
          <p className="eyebrow">9709 · P1</p><h2>Pure Mathematics 1</h2>
          <LabCard tool="graph" t={t} compact />
          <a href={p1StudyHome}>{t('Self-study · Chapters 1–9', '按知识点自学 · 第 1–9 章')}</a>
          <a href={foundationDirectory}>{t('Foundation Practice · Chapters 1–9', '基础练习 · 第 1–9 章')}</a>
          <P1ClassroomLink t={t} />
          <details>
            <summary>{t('More practice by topic', '更多分专题练习')}</summary>
            <ul>
              {practiceTopicCatalog.map(topic => <li key={topic.id}>
                <a href={'#'+topic.id}><StudyTerms passive english={topic.title[0]}>{t(...topic.title)}</StudyTerms></a> · {topic.exerciseCount}
              </li>)}
            </ul>
          </details>
        </article>
        <article className="card">
          <p className="eyebrow">9709 · P3</p><h2>Pure Mathematics 3</h2>
          <LabCard tool="vector" t={t} compact />
          <a href="#p3-vectors"><StudyTerms passive>{t('Chapter 9 · Vector demonstrations', '第九章 · 向量课堂演示')}</StudyTerms></a>
          <a href="#argand-lab"><StudyTerms passive>{t('Chapter 11 · Argand diagram', '第十一章 · 复平面')}</StudyTerms></a>
          <a href={p3FoundationDirectory}>{t('Foundation Practice · Chapters 1–11', '基础练习 · 第 1–11 章')}</a>
          <a href="#p3">{t('P3 course page', 'P3 课程页')} →</a>
        </article>
      </div>
      <div className="cards academy-other">
      <a className="card" href="#m1"><p className="eyebrow">9709 · M1</p><h2><StudyTerms passive english="Mechanics">{t('Mechanics', '力学')}</StudyTerms></h2>
        <p><StudyTerms passive>{t('Chapters 1–4 practice with motion graphs and force diagrams', '第 1–4 章练习，配有运动图像和受力图')}</StudyTerms></p></a>
      <a className="card" href={s1FoundationDirectory}><p className="eyebrow">9709 · S1</p>
        <h2><StudyTerms passive english="Probability & Statistics 1">{t('Probability & Statistics 1', '概率与统计 1')}</StudyTerms></h2>
        <p><StudyTerms passive>{t('Data, probability and distributions', '数据分析、概率与概率分布')}</StudyTerms></p></a>
      <a className="card" href={ig0580FoundationDirectory}><p className="eyebrow">0580 · Extended</p>
        <h2>{t('IGCSE Mathematics', 'IGCSE 数学')}</h2>
        <p>{t('Practice by topic across all nine Extended syllabus chapters', '按 Extended 考纲的九个专题分节练习')}</p>
      </a>
      <article className="card"><p className="eyebrow">9231</p><h2>Further Mathematics</h2><p>{t('Planned course','规划课程')}</p></article>
      </div>
    </div>}
    {page === 'p3' && <>
      <p><a href="#academy">{t('Academy', '课程中心')}</a></p><h1 className="practice-title">Pure Mathematics 3</h1>
      {lastP3Question && <p><a href={lastP3Question.href}>{t('Continue P3 practice', '继续 P3 练习')}</a> · <StudyTerms>{t(...lastP3Question.question)}</StudyTerms></p>}
      <div className="cards p3-course-links">
        <a className="card" href={p3FoundationDirectory}><h2>{t('Foundation Practice', '基础练习')}</h2>
          <p>{t('Practise by chapter and skill.', '按章节和知识点练习。')}</p></a>
        <a className="card" href="#p3-vectors"><h2><StudyTerms passive>{t('Chapter 9 · Vectors', '第九章 · 向量')}</StudyTerms></h2>
          <p>{t('Explore the four classroom demonstrations.', '查看四个课堂演示场景。')}</p></a>
        <LabCard tool="vector" t={t} compact />
        <LabCard tool="argand" t={t} compact />
      </div>
    </>}
    {page === 'p3-vectors' && <>
      <p><a href="#p3">Pure Mathematics 3</a></p><h1 className="practice-title"><StudyTerms passive>{t('Chapter 9 · Vectors', '第九章 · 向量')}</StudyTerms></h1>
      <div className="cards">
        <a className="card" href={p3FoundationDirectory + '/9'}><h2><StudyTerms passive>{t('Vector practice', '向量练习')}</StudyTerms></h2></a>
        <a className="card" href={vectorExploreRoute}><h2>{t('Free explorer', '自由探索')}</h2></a>
        {vectorScenes.map(scene => <a className="card" key={scene.mode} href={vectorRoute(scene.mode)}><h2><StudyTerms passive english={scene.title[0]}>{t(scene.title[0], scene.title[1])}</StudyTerms></h2></a>)}
      </div>
    </>}
    {page === 'math-lab' && <>
      <h1 className="practice-title">{t('Math Lab', '数学实验室')}</h1>
      <LabEntrances t={t} includeArgand />
    </>}
    {drawingComplex && <Suspense fallback={<p role="status">{t('Loading the Argand diagram…', '正在载入复平面…')}</p>}>
      <ArgandLab t={t} backHref={backHref} onToggleLanguage={() => setZh(value => !value)} />
    </Suspense>}
    {drawingFunctions && <Suspense fallback={<p role="status">{t('Loading function graphs…', '正在载入函数绘图…')}</p>}>
      <FunctionLab key={practiceGraph?.questionId ?? 'free'} t={t} practice={practiceGraph} backHref={backHref} />
    </Suspense>}
    {labMode && <Suspense fallback={<p role="status">{t('Loading Vector Lab…', '正在载入向量实验室…')}</p>}><VectorLab mode={labMode} t={t} backHref={backHref} onToggleLanguage={() => setZh(value => !value)} /></Suspense>}
    {exploringVectors && <Suspense fallback={<p role="status">{t('Loading Vector Lab…', '正在载入向量实验室…')}</p>}><VectorExplore t={t} backHref={backHref} /></Suspense>}
    {studyPage === 'library' && <div hidden={!!origin}>
      <h1>{t('Resource Library','教学资源库')}</h1>
      <div className="library-heading">
        <h2>{t('Study Notes', '知识点讲义')}</h2>
        <button onClick={() => {
          const heading = document.getElementById('homework-solutions')
          heading?.focus({ preventScroll: true })
          heading?.scrollIntoView({ block: 'start' })
        }}>
          {t('Jump to homework solutions', '跳到作业详解')} ↓
        </button>
      </div>
      <section className="cards study-notes" aria-label={t('Downloadable study notes', '可下载知识点整理')}>
        {studyNotes.map(notes => <article className="card" key={notes.course}>
          <h2>{notes.course}</h2>
          <ul>{notes.files.map(([filename, en, cn]) => <li key={filename}>
            <a href={import.meta.env.BASE_URL + 'study-notes/' + filename}><StudyTerms passive>{t(en, cn)}</StudyTerms> (PDF)</a>
          </li>)}</ul>
          {'practiceHref' in notes && <a href={notes.practiceHref}>{t('Go to practice', '进入练习')} →</a>}
          {notes.practiceHref === p3FoundationDirectory && <div className="study-links">
            <a href="#argand-lab"><StudyTerms passive>{t('Chapter 11 · Argand diagram', '第十一章 · 复平面')}</StudyTerms> →</a>
          </div>}
        </article>)}
      </section>
      <section aria-labelledby="homework-solutions">
        <h2 id="homework-solutions" tabIndex={-1}>{t('Homework Worked Solutions', 'Homework 作业详解')}</h2>
        <p className="muted">{t('Open a chapter PDF and match the exercise and question numbers to your homework.', '打开对应章节的 PDF，按练习编号和题号查找解答。')}</p>
        <div className="cards study-notes homework-solutions">
          {Object.entries(homeworkSolutions).map(([course, files]) => <article className="card" key={course}>
            <h3>9709 · {course.toUpperCase()} <small>{t(files.length+' PDFs', files.length+' 份 PDF')}</small></h3>
            <ul>{files.map(solution => <li key={solution.file}>
              <a href={homeworkHref(solution)} target="_blank" rel="noopener">
                <span>{t('Ch. '+solution.chapter, '第 '+solution.chapter+' 章')}</span>
                <span><StudyTerms passive english={solution.title[0]}>{t(...solution.title)}</StudyTerms>
                  {solution.selected && <small>{t('Selected questions', '选题详解')}</small>}
                </span>
                <small>{t(solution.pages+' pages', solution.pages+' 页')} ↗</small>
              </a>
            </li>)}</ul>
          </article>)}
        </div>
      </section>
    </div>}
    {page === 'about' && <section className="reading">
      <p className="eyebrow">{t('About', '关于本站')}</p>
      <h1 className="practice-title">Mushroom Lab</h1>
      <p>{t('Explore Mathematics Differently.', '蘑菇数学实验室')}</p>
      <article className="card">
        <h2>{t('Study one idea at a time', '一次学懂一个知识点')}</h2>
        <p>{t('Choose a topic in Academy. Read a worked example, then try a question on your own. Tap or hover over an underlined term for its Chinese meaning.',
          '在课程中心选择知识点。先看例题，再独立作答。悬停或点按带虚线的英文术语，可以查看中文释义。')}</p>
        <p>{t('In Math Lab, change a value and see what moves on the graph. Predict the result before you try it.',
          '在数学实验室里，先预测改变一个数值会怎样影响图形，再动手验证。')}</p>
        <div className="actions">
          <a className="button" href="#academy">{t('Academy', '课程中心')} →</a>
          <a href="#math-lab">{t('Math Lab', '数学实验室')} →</a>
        </div>
      </article>
    </section>}
    {practiceTopic && <div hidden={!!origin}><Suspense fallback={<p role="status">{t('Loading practice…', '正在载入练习…')}</p>}>
      <LegacyPractice topicId={practiceTopic.id} t={t} />
    </Suspense></div>}
    {foundationRoute && <div hidden={!!origin}>
      <Suspense fallback={<p role="status">{learningPage ? t('Loading lessons…', '正在载入知识点…') : t('Loading practice…', '正在载入练习…')}</p>}>
        <FoundationPractice key={foundationCourse} route={foundationRoute} t={t} />
      </Suspense>
    </div>}
    {motionPage && <Suspense fallback={<p role="status">{t('Loading mechanics practice…', '正在载入力学习题…')}</p>}>
      <MotionPractice page={page} t={t} />
    </Suspense>}
    {page === 'past-papers' && <p><a href="#library">{t('Return to Resource Library','返回教学资源库')}</a></p>}
    {page === 'teacher' && <Suspense fallback={<p role="status">{t('Loading the question builder…', '正在载入题目编辑器…')}</p>}>
      <TeacherPractice t={t} />
    </Suspense>}
    {!knownRoute && <><h1>{t('Page unavailable','页面无法访问')}</h1><a href="#home">{t('Return home','返回首页')}</a></>}
    </main>
    </StudyLanguage.Provider>
    <footer><strong>Mushroom Lab</strong><a href="#teacher">{t('Question Builder','教师题目编辑器')}</a><span>{t('Explore Mathematics Differently.','蘑菇数学实验室')}</span></footer>
  </>
}

createRoot(document.getElementById('root')!).render(<App />)

