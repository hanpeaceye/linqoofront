import { Bell, Lock, Moon, ChevronRight } from 'lucide-react'

const SETTING_GROUPS = [
  {
    title: '계정',
    items: [
      { id: 'privacy', label: '개인정보', icon: Lock },
      { id: 'notification', label: '알림 설정', icon: Bell },
    ],
  },
  {
    title: '앱',
    items: [{ id: 'theme', label: '다크 모드', icon: Moon }],
  },
] as const

export function SettingPage() {
  return (
    <section className="space-y-6 px-page-x py-page-y">
      {SETTING_GROUPS.map((group) => (
        <div key={group.title} className="space-y-2">
          <h2 className="text-overline px-1">{group.title}</h2>
          <div className="overflow-hidden rounded-xl border border-border/70">
            {group.items.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                className="flex w-full items-center gap-3 border-b border-border/60 px-4 py-3 text-left last:border-b-0 hover:bg-muted/40"
              >
                <Icon className="size-5 text-muted-foreground" aria-hidden />
                <span className="flex-1 text-body-md text-foreground">{label}</span>
                <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
              </button>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}
