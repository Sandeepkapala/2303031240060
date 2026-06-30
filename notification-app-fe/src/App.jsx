import { useNotifications } from "./hooks/useNotifications";

export default function App() {
  const { notifications } = useNotifications();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Notifications App</h1>

      {notifications.length === 0 ? (
        <p>No notifications found.</p>
      ) : (
        <ul>
          {notifications.map((notification) => (
            <li key={notification.ID}>
              <strong>{notification.Type}</strong> - {notification.Message}
              <br />
              <small>{notification.Timestamp}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}