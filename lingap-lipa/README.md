# Lingap Lipa - Resident Portal

Open `index.html` (internet is needed for the icons and fonts).
Demo login: `Maria Dela Cruz` / `LL-0001`.

| Page                | HTML                  | CSS                       |
| ------------------- | --------------------- | ------------------------- |
| Dashboard           | index.html            | css/dashboard.css         |
| Request Medicine    | request-medicine.html | css/request-medicine.css  |
| My Requests         | my-requests.html      | css/my-requests.css       |
| Request Details     | request-details.html  | css/request-details.css   |
| Request History     | request-history.html  | css/request-history.css   |
| Notifications       | notifications.html    | css/notifications.css     |
| My Profile          | profile.html          | css/profile.css           |
| Register an Account | register.html         | css/register.css          |
| Account Settings    | account-settings.html | css/account-settings.css  |
| Help & Information  | help.html             | css/help.css              |

- Every page also loads `css/base.css` (shared design). Keep it first.
- The login and account tracking screens appear on top of any page.
- Scripts: `js/theme.js`, `js/common.js`, `js/data.js`, `js/portal.js`.
- Except on the Help page, `js/portal.js` redraws the content inside `<section class="pg">`
  with live data. To change that content, edit `js/portal.js`.
