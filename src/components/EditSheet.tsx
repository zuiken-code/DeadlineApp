import { useState } from 'react'
import { getMaximumDeadline, MAX_DEADLINE_YEARS } from '../data/appStorage'
import type { Goal, ListKind } from '../data/appStorage'
import { ChevronIcon, CloseIcon } from './Icons'
import { GlassDateReel } from './liquid-glass/glass-date-reel'
import { SaveActionButton } from './SaveActionButton'

export type SheetMode = ListKind | 'goal' | null

type EditSheetProps = {
  mode: Exclude<SheetMode, null>
  todayKey: string
  draft: string
  goalDraft: Goal
  onDraftChange: (value: string) => void
  onGoalDraftChange: (goal: Goal) => void
  onAddItem: () => boolean
  onUpdateGoal: () => boolean
  onClose: () => void
  errorMessage?: string
}

export function EditSheet({
  mode,
  todayKey,
  draft,
  goalDraft,
  onDraftChange,
  onGoalDraftChange,
  onAddItem,
  onUpdateGoal,
  onClose,
  errorMessage,
}: EditSheetProps) {
  const isGoal = mode === 'goal'
  const maximumDeadline = getMaximumDeadline(todayKey)
  const [datePickerOpen, setDatePickerOpen] = useState(false)
  const selectedDate = goalDraft.deadline || todayKey
  const dateLabel = new Intl.DateTimeFormat('ja-JP', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' }).format(new Date(`${selectedDate}T00:00:00`))

  return (
    <div className="sheet-layer" role="presentation" onMouseDown={onClose}>
      <section className="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="sheet-handle" />
        <div className="sheet-header">
          <div>
            <span className="eyebrow">{isGoal ? 'DEADLINE' : mode === 'todo' ? 'TO DO' : 'DAILY ROUTINE'}</span>
            <h2 id="sheet-title">{isGoal ? '目標を編集' : mode === 'todo' ? 'TODOを追加' : '習慣を追加'}</h2>
          </div>
          <button className="close-button" onClick={onClose} aria-label="閉じる"><CloseIcon /></button>
        </div>

        {isGoal ? (
          <form onSubmit={(event) => event.preventDefault()}>
            <label>
              <span>目標の名前</span>
              <input autoFocus maxLength={80} value={goalDraft.title} onChange={(event) => onGoalDraftChange({ ...goalDraft, title: event.target.value })} placeholder="例：資格試験に合格する" />
            </label>
            <div className="date-reel-field">
              <span>期限</span>
              <button type="button" className="date-reel-trigger" aria-expanded={datePickerOpen} aria-controls="deadline-date-picker" onClick={() => setDatePickerOpen((open) => !open)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M7 3v4M17 3v4M3 10h18" /></svg>
                <strong>{dateLabel}</strong>
                <ChevronIcon />
              </button>
              {datePickerOpen && (
                <div id="deadline-date-picker" className="date-reel-panel">
                  <GlassDateReel className="deadline-date-reel" mode="date" locale="ja-JP" aria-label="目標の期限" value={selectedDate} min={todayKey} max={maximumDeadline} onValueChange={(value) => onGoalDraftChange({ ...goalDraft, deadline: value ?? '' })} />
                  <button type="button" className="date-reel-done" onClick={() => setDatePickerOpen(false)}>選択完了</button>
                </div>
              )}
              <small>期限は今日から{MAX_DEADLINE_YEARS}年以内で設定できます。</small>
            </div>
            {errorMessage && <p className="sheet-form-error" role="alert">{errorMessage}</p>}
            <SaveActionButton label="保存する" disabled={!goalDraft.title.trim()} onSave={onUpdateGoal} onSaved={onClose} />
          </form>
        ) : (
          <form onSubmit={(event) => event.preventDefault()}>
            <label>
              <span>{mode === 'todo' ? '具体的にやること' : '毎日続けたいこと'}</span>
              <input autoFocus value={draft} onChange={(event) => onDraftChange(event.target.value)} placeholder={mode === 'todo' ? '例：模擬問題を1回解く' : '例：朝30分勉強する'} />
            </label>
            {errorMessage && <p className="sheet-form-error" role="alert">{errorMessage}</p>}
            <SaveActionButton label="追加する" disabled={!draft.trim()} onSave={onAddItem} onSaved={onClose} />
          </form>
        )}
      </section>
    </div>
  )
}
