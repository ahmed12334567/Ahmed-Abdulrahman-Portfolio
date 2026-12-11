# Ahmed Abdulrahman — Portfolio

A responsive backend developer portfolio built with the existing Vite and TypeScript setup. The redesign uses plain TypeScript, CSS, and Three.js; it does not require a React migration.

## Development

```sh
npm install
npm run dev
npm run build
npm run preview
```

`build` runs TypeScript checks and generates `dist/`. Deploy with the existing Vite defaults: build command `npm run build`, output directory `dist`. `preview` serves the production output locally.

## Source map

| File | Responsibility |
| --- | --- |
| `index.html` | Page structure, accessible landmarks, contact form, CV dialog, and SEO metadata |
| `src/script.ts` | Project rendering, stack tabs, navigation, reveals, card interactions, and lazy scene initialization |
| `src/data.ts` | Personal links, project content, technology groups, and engineering principles |
| `src/scene.ts` | Three.js backend architecture scene, animation lifecycle, and GPU resource cleanup |
| `src/contact.ts` | Contact validation, EmailJS delivery, submission state, and accessible feedback |
| `src/style.css` | Visual system, responsive layouts, CSS diagrams, animation, and reduced-motion rules |
| `public/` | Static assets, social preview, robots policy, and sitemap |

## Content and CV

Project content preserves the three original repositories: `Real-time-chat`, `Library-Management`, and `B2B-Store`. No live demo URLs were available, so the project cards link to their actual source repositories. Update verified project facts and links in `src/data.ts`.

The original `/Ahmed-Abdulrahman-CV.pdf` link had no corresponding PDF. The Download CV button now opens an email request dialog. When a real CV is provided, place it in `public/`, replace the button with a download link, and remove the unused dialog and `initCV()` behavior.

## Contact configuration

The form preserves these existing Vite environment variable names; set them in a local `.env` file and the deployment environment without committing their values:

```dotenv
VITE_service_27e817g=
VITE_template_9stpdwi=
VITE_sFVIWSevJiTAalYxk=
```

They supply the EmailJS service ID, template ID, and public key, respectively. The template receives `from_name`, `from_email`, `message`, and `reply_to`. Successful feedback appears only after the service confirms the request. Missing configuration or delivery errors retain the message and offer direct email contact. Actual email delivery has not been tested; verify the configured template and allowed origins before relying on production delivery.

## Motion and fallback

The Three.js bundle loads separately after initial page work. Devices reporting two or fewer logical processors use the CSS architecture fallback; WebGL initialization or context failures also retain a fallback. The scene pauses when hidden or offscreen and supports a manual pause control. `prefers-reduced-motion` disables continuous scene animation and reduces interface motion while keeping content accessible.
