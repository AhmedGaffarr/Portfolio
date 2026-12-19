# Ahmed Hassan — Personal Portfolio

A modern, bilingual personal portfolio website designed to showcase my professional experience, technical skills, projects, education, and certifications as a Computer Science graduate.

## Technology Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- Web3Forms

## Key Features

- Responsive design across desktop and mobile devices.
- Bilingual support for English and Arabic.
- Right-to-left (RTL) support for Arabic.
- Dark and light themes with persistent user preferences.
- Automatic language detection.
- Reusable UI components and a consistent design system.
- Centralized portfolio content management.
- Contact form integration.
- Accessibility support, including reduced-motion preferences.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/AhmedGaffarr/REPOSITORY-NAME.git
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Project Structure

```text
src/
├── app/          # Pages, layouts and global styles
├── components/   # Reusable UI and layout components
├── i18n/         # English and Arabic translations
├── lib/          # Application utilities
├── data/         # Portfolio content
├── fonts/        # Self-hosted fonts
└── proxy.ts      # Language-based routing

public/brand/     # Branding assets
```

## Environment Configuration

To enable the contact form, create a `.env.local` file and configure your Web3Forms access key:

```env
NEXT_PUBLIC_WEB3FORMS_KEY=your-key-here
```

## Author

**Ahmed Hassan**

Computer Science Graduate | Data Engineering | Artificial Intelligence

[GitHub](https://github.com/AhmedGaffarr)
