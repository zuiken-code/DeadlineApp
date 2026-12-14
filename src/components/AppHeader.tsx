import { EditIcon, HelpIcon } from './Icons';
import { GlassButton } from './liquid-glass/glass-button';

type AppHeaderProps = {
  onEditGoal: () => void;
  onOpenTutorial: () => void;
};

export function AppHeader({ onEditGoal, onOpenTutorial }: AppHeaderProps) {
  return (
    <header className="topbar">
      <div>
        <h1>期限くん</h1>
      </div>
      <div className="topbar-actions">
        <GlassButton material="tinted" size="md" className="glass-help-action bg-[#e8f7f4] text-[#147a70]" icon={<HelpIcon />} iconPosition="start" onClick={onOpenTutorial}>
          使い方
        </GlassButton>
        <GlassButton material="tinted" size="md" className="glass-icon-action bg-[#e8f7f4] text-[#147a70]" onClick={onEditGoal} aria-label="目標と期限を編集">
          <EditIcon />
        </GlassButton>
      </div>
    </header>
  );
}
