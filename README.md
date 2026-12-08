# GoRental

Frontend-only rental marketplace demo built with React, Vite, JavaScript, CSS, React Router, and Lucide icons.

## Demo limitations

- Authentication is simulated with browser LocalStorage and is not production security.
- Do not store real passwords, National IDs, or other sensitive documents.
- Messaging and video calls are UI demonstrations only and do not communicate between devices.
- A production system requires a secure backend, database, private file storage, and server-side authorization.

## Local admin demo setup

Create a `.env.local` file in the project root and set `VITE_ADMIN_EMAIL`, `VITE_ADMIN_PASSWORD`, `VITE_OWNER_EMAIL`, and `VITE_OWNER_PASSWORD` for local admin and owner demo logins. Restart Vite after changing the file. Customer accounts are created on the registration page with the customer's own email and password.

Frontend environment values are included in browser code and are not secure authentication. Do not use real or production credentials here. This setup is only suitable for a local demo; production authentication must validate credentials on a secure backend.

## Install and run

```bash
cd gorental
npm install
npm install react-router-dom lucide-react
npm run dev
```

## Build

```bash
npm run build
npm run preview
```
