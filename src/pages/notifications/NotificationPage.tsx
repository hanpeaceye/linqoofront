import { Link } from 'react-router-dom'

import { Badge } from '@/components/common/Badge'
import { PageLoading } from '@/components/common/Loading'
import { EmptyState } from '@/components/ui/empty-state'
import { useNotificationsQuery } from '@/hooks/notifications/useNotificationsQuery'
import { formatRelativeTime } from '@/utils/formatRelativeTime'

export function NotificationPage() {
  const { data: notifications, isLoading, isError } = useNotificationsQuery()

  if (isLoading) {
    return <PageLoading label="알림을 불러오는 중..." />
  }

  if (isError || !notifications) {
    return (
      <EmptyState
        title="알림을 불러오지 못했습니다"
        description="잠시 후 다시 시도해 주세요."
      />
    )
  }

  return (
    <section aria-label="알림" className="divide-y divide-border/70">
      {notifications.map((notification) => {
        const content = (
          <>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <p className="text-body-md text-foreground">{notification.title}</p>
                {notification.body ? (
                  <p className="text-body-sm text-muted-foreground">{notification.body}</p>
                ) : null}
              </div>
              {!notification.read ? (
                <Badge variant="brand" size="sm" dot>
                  새 알림
                </Badge>
              ) : null}
            </div>
            <p className="mt-1 text-caption text-muted-foreground">
              {formatRelativeTime(notification.createdAt)}
            </p>
          </>
        )

        return notification.targetUrl ? (
          <Link
            key={notification.id}
            to={notification.targetUrl}
            className={`block px-page-x py-4 hover:bg-muted/30 ${
              !notification.read ? 'bg-brand-muted/40' : ''
            }`}
          >
            {content}
          </Link>
        ) : (
          <article
            key={notification.id}
            className={`px-page-x py-4 ${!notification.read ? 'bg-brand-muted/40' : ''}`}
          >
            {content}
          </article>
        )
      })}
    </section>
  )
}
