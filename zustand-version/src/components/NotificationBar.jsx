import { useEffect } from "react";

export default function NotificationBar({ notification, onDismiss }) {
  useEffect(() => {
    if (!notification) {
      return undefined;
    }

    const timeout = setTimeout(() => onDismiss(), 2600);
    return () => clearTimeout(timeout);
  }, [notification, onDismiss]);

  if (!notification) {
    return null;
  }

  return (
    <div className={`notification ${notification.type}`} role="status">
      <span>{notification.message}</span>
      <button type="button" className="ghost-button" onClick={onDismiss}>
        Dismiss
      </button>
    </div>
  );
}
