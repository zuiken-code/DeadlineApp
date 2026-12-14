import { useEffect, useRef } from 'react'
import { GlassActionButton } from './liquid-glass/glass-action-button'

type SaveActionButtonProps = {
  label: string
  disabled?: boolean
  onSave: () => boolean
  onSaved: () => void
}

export function SaveActionButton({ label, disabled, onSave, onSaved }: SaveActionButtonProps) {
  const closeTimer = useRef<number | null>(null)
  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current)
    }
  }, [])

  return (
    <GlassActionButton
      type="submit"
      material="tinted"
      size="lg"
      className="glass-primary-action bg-[#26a79a] text-white"
      disabled={disabled}
      pendingLabel="保存中…"
      successLabel={label === '追加する' ? '追加しました' : '保存しました'}
      errorLabel="再試行する"
      onAction={async () => {
        if (!onSave()) throw new Error('保存できませんでした')
        await new Promise((resolve) => window.setTimeout(resolve, 350))
        if (mounted.current) closeTimer.current = window.setTimeout(onSaved, 1400)
      }}
    >
      {label}
    </GlassActionButton>
  )
}
