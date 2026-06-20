User Dashboard: view-only guidance

- Purpose: Frontend enforces a view-only UX for normal users (hide create/edit/delete controls and disable form inputs). This is a UX convenience — NOT a security boundary.

- REQUIRED: Enforce permissions server-side for all modifying endpoints (POST/PUT/DELETE). Examples:
  - `/contacts` POST/PUT/DELETE: require role `admin` or explicit permission
  - `/events` POST/PUT/DELETE: require role `admin`
  - `/donations` POST: require role `admin`
  - `/admin/*` routes: admin-only

- Recommendation: Use an auth middleware that checks `req.user.role` and returns `403` when unauthorized. Log unauthorized attempts.

- Testing: Verify APIs by calling with a non-admin JWT and ensuring all modifying endpoints return `401/403` as appropriate.

- Frontend notes:
  - Forms are redirected or rendered read-only for non-admin users in `frontend/src/pages/*Form.jsx` and list pages hide create/edit/delete controls.
  - Continue to ensure `AuthContext` stores `user.role` from backend response.
