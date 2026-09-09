# Legacy audit and migration map

## Architecture and obsolete behavior

- `src/index.js`, `src/app/App.js`, and `src/pages/*` were a single React 17/Create React App anchor-style application. They are no longer imported; the old source is retained under `legacy-src/` for history and comparison.
- Material UI v4, React Router v5, React Helmet, `react-snapshot`, `react-typical`, Popmotion, SweetAlert2, Three.js/shader background code, and client-side EmailJS were removed from the shipped application.
- The old illustrated frame, type-decryption/typewriter presentation, fake laptop/social graphics, decorative skateboards/laurels, template metadata, placeholder resume data, `.me` URL, and client EmailJS success flow were excluded.

## Facts preserved

| Legacy source | Preserved destination |
| --- | --- |
| `src/settings/resume.json` basics name and Nepali name | `lib/content.ts`, Supabase `site_settings` |
| Engineering graduate; Panauti Hydropower; eco-brick production | `/about`, `site_settings.biography`, project seed |
| WL Foods, Marketing Manager, part-time | Experience seed and `/experience` |
| Kattel Construction, full-time | Experience seed and `/experience` |
| Local programs | Projects seed and `/projects/local-programs` |
| Para Cycling Association Nepal, Treasurer since 2080 | Leadership seed and `/leadership` |
| Bagmati Skating & Skateboarding Association, Vice-President since 2080 | Leadership seed and `/leadership` |
| Food content, politics, futsal/cricket interests | About copy; no unsupported metrics or achievements added |
| LinkedIn, Facebook, Instagram URLs | Supabase `social_links` seed and footer fallback |
| Public email selected for migration: `sumankattel62@gmail.com` | `site_settings.public_email` and contact page |

The legacy resume also contained template placeholders (Company, University, fake award/reference, fake skills/languages, `markcmtan@gmail.com`, `sumankattel.me`, and `XXXXX` postal code). Those were intentionally not migrated as facts.

## Assets

The old files in `legacy-assets/` are composite illustrations. Clean crops were extracted into `public/media/` for temporary use:

- `profile/suman-kattel-portrait-crop.png`: portrait area crop; still requires the original standalone portrait.
- `projects/surveying-fieldwork.png`: fieldwork/surveying photo area.
- `projects/local-program.png`: local program/event photo area.
- `leadership/para-cycling.png`: cycling-related photo area; replace with an original crop when supplied.
- `leadership/skating-association.png`: Bagmati association photo area.
- `media/inspiring-youth-thumbnail.png`: legacy media thumbnail crop.

The original PDF, template project screenshots, cartoon frames, and old static `index.html`, manifest, sitemap, and robots files are not served. The admin media library documents the staged-to-public Supabase Storage migration (`profile/`, `projects/`, `leadership/`, `blog/`, `media/`) and requires alt text before publication.

## Manual input still required

Provide original standalone photographs, any verified YouTube/media URLs, and the production Supabase project reference/credentials. No achievements, dates, clients, metrics, testimonials, or qualifications were invented to fill those gaps.
