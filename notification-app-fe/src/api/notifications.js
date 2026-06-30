export async function fetchNotifications() {
  const response = await fetch(
    "http://4.224.186.213/evaluation-service/notifications",
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMzAzMDMxMjQwMDYwQHBhcnVsdW5pdmVyc2l0eS5hYy5pbiIsImV4cCI6MTc4MjgwOTEyMSwiaWF0IjoxNzgyODA4MjIxLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMTQwMGM1ODktNzQwNS00ZTNlLTkwNDMtYTdlYWRhMWY2ZTRiIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoia2FwYWxhIHNhaSBzYW5kZWVwIiwic3ViIjoiYjliMWVkZmItMzZlZC00OWMzLWJkY2QtMjcwZDc5NzFhZTQwIn0sImVtYWlsIjoiMjMwMzAzMTI0MDA2MEBwYXJ1bHVuaXZlcnNpdHkuYWMuaW4iLCJuYW1lIjoia2FwYWxhIHNhaSBzYW5kZWVwIiwicm9sbE5vIjoiMjMwMzAzMTI0MDA2MCIsImFjY2Vzc0NvZGUiOiJjSnFhRUIiLCJjbGllbnRJRCI6ImI5YjFlZGZiLTM2ZWQtNDljMy1iZGNkLTI3MGQ3OTcxYWU0MCIsImNsaWVudFNlY3JldCI6InlSWXlqelZRSlB2c0JkelYifQ.dEkGwRYxXJpdxJ-wBTEVQxZhVcxzDUo-guibfgZoXBs",
      },
    }
  );

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  return response.json();
}