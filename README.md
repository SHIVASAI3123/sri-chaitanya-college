# Sri Chaitanya Junior College Website

Responsive static frontend built with React, Vite, Tailwind CSS, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Replace temporary content

- College details: `src/data/collegeData.js`
- Temporary images: `public/images/`
- Main color palette: `tailwind.config.js`
# Sri Chaitanya One — College ERP

Premium public website and frontend-only College ERP for SCJC Korutla.

## Local development

```bash
npm install
npm run dev
```

Validation:

```bash
npm run lint
npm run build
npm run preview
```

## Demo accounts

All demo accounts use the password `SCJC@2026`.

- Student: `student@scjc.demo`
- Parent: `parent@scjc.demo`
- Faculty: `faculty@scjc.demo`
- Admin: `admin@scjc.demo`

These credentials and tokens are frontend placeholders only. They are not
production authentication.

## Backend integration

`src/services/api.js` contains the API client, bearer-token interceptor,
refresh-token placeholder and resource services. Set `VITE_API_URL` when the
Node/Express/MongoDB or Spring Boot API is ready. Replace the mock login in
`src/services/authService.js` with the production authentication endpoints.

The demo inactivity warning is configured in `src/App.jsx` with
`SESSION_WARNING_MS` and `SESSION_LOGOUT_MS`.
