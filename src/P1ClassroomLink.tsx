const classroomUrl = 'https://mushroom-lab-p1.wbw07007.chatgpt.site/MushroomLab-P1'

export function P1ClassroomLink({ t }: { t: (en: string, zh: string) => string }) {
  return <a className="p1-classroom" href={classroomUrl} target="_blank" rel="noopener noreferrer"
    title={t('Opens in a new tab', '在新标签页打开')}>
    <span>
      <strong>{t('P1 practice by level · 8 chapters', 'P1 分层练习 · 8 章')}</strong>
      <small>{t('171 questions · Progress saved separately', '171 道题 · 进度单独保存')}</small>
    </span>
    <span aria-hidden="true">↗</span>
  </a>
}
