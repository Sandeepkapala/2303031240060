import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications";

export function useNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchNotifications();

        const priority = {
          Placement: 3,
          Result: 2,
          Event: 1,
        };

        const sorted = (data.notifications ?? []).sort((a, b) => {
          const p1 = priority[a.Type] || 0;
          const p2 = priority[b.Type] || 0;

          if (p1 !== p2) {
            return p2 - p1;
          }

          return new Date(b.Timestamp) - new Date(a.Timestamp);
        });

        setNotifications(sorted.slice(0, 10));
      } catch (err) {
        console.error(err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return {
    notifications,
    total: notifications.length,
    totalPages: 1,
    loading,
    error,
  };
}