# Mentorio Pirojpur

Mentorio Pirojpur is a modern tutoring marketplace and informational website designed to connect students and parents with qualified tutors. The app presents a polished marketing site, searchable tutor listings, tuition request workflows, and a lightweight admin/content management experience backed by Supabase.

## Live demo

- Production website: https://next-gen-tutors-eight.vercel.app

## Features

- Responsive tutoring website for student enquiries and lead generation
- Tutor directory with featured and searchable listings
- Tuition request form for parents and students
- CMS-driven content loaded from Supabase
- Admin panel for managing content and site configuration
- Contact and social CTA sections for WhatsApp, email, Facebook, and phone
- Vercel-ready frontend deployment

## Tech stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Supabase
- ESLint
- Lucide React icons

## Project structure

```text
mentorio-pirojpur/
├── public/                  # Static assets
├── src/                     # Application source code
│   ├── components/          # Reusable UI sections and pages
│   ├── hooks/               # Data fetching hooks
│   ├── lib/                 # Shared libraries and Supabase client
│   ├── types/               # TypeScript types
│   ├── App.tsx              # App routing and page composition
│   ├── index.css            # Tailwind/global styles
│   └── main.tsx             # App entry point
├── supabase/                # Supabase-related config and schema
├── .env                     # Local environment variables (not committed in some setups)
├── .gitignore
├── eslint.config.js
├── index.html
├── netlify.toml
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
├── vercel.json
└── README.md
```

## Getting started

### 1. Clone the repository

```bash
git clone https://github.com/miros-scarface-lab/mentorio-pirojpur.git
cd mentorio-pirojpur
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root and add your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

The app uses these values in `src/lib/supabase.ts` to connect to Supabase.

### Admin access

Admin login uses Supabase Auth email/password accounts; there is no built-in admin password.
In Supabase Authentication, create an admin user and confirm its email. Then grant that
user CMS access from the SQL Editor, replacing the email below:

```sql
INSERT INTO public.site_admins (user_id)
SELECT id FROM auth.users WHERE email = 'admin@example.com'
ON CONFLICT (user_id) DO NOTHING;
```

Sign in at `/admin` using that exact email and the password set in Supabase Auth.

### 4. Run the development server

```bash
npm run dev
```

The app should start locally via Vite and be available at the default local port (typically `http://localhost:5173`).

## Available scripts

```bash
npm run dev      # Start the local Vite dev server
npm run build    # Production build
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint checks
npm run typecheck # Run TypeScript validation
```

## Deployment

This project is set up for deployment on Vercel, and the repository includes a `vercel.json` configuration. For production deployments, make sure the required environment variables are added in the hosting dashboard.

## Notes

- Public content is loaded from Supabase tables such as `site_settings`, `tutors`, `testimonials`, and `quick_questions`.
- After deploying, apply `supabase/migrations/20261215100000_bangla_cms_content.sql` in the Supabase SQL Editor. It seeds Bangla copy and editable page options while retaining existing custom text values.
- Sign in at `/admin` to manage public content. In **Settings**, admins can upload, replace, paste a URL for, or remove the site logo, hero image, and step images; use **Save Settings** to publish changes. Tutor profile and project images can be uploaded, replaced, or removed in **Tutors**.
- **Settings → Advanced Text Customizations** also manages public copy, filters, tuition form choices, and other section text. Testimonials and quick questions are managed in their corresponding admin tabs.
- The public tuition feed shows Supabase records only; it does not display sample/demo requests.

## License

This repository does not currently include a license file. If you plan to distribute or reuse the project publicly, consider adding an appropriate open-source license such as MIT.
