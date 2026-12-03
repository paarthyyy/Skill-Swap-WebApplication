# Skill Swap Web Application

## Project overview
Skill Swap is a student-focused platform where users can discover students, share skills they can teach, and learn skills from others.

## Technology stack
- React and TypeScript
- TanStack Start
- Vite
- Tailwind CSS
- Supabase for authentication and database services
- Ollama for locally hosted AI inference

## Project rules

### Authentication and database
- Supabase is the authentication and database provider.
- Keep authentication logic consistent with the existing Supabase integration.
- User profiles and trial information belong in Supabase.
- Preserve Row Level Security (RLS) policies and ownership checks.
- Never expose Supabase secret or service-role keys in browser code.
- Never commit `.env` files or other credentials.
- Do not ask users to share passwords, tokens, or secret keys.

### AI assistant
- The AI assistant is called Swappy.
- The chat route is `src/routes/api/chat.ts`.
- Server-side AI logic lives in `src/lib/ai/*.server.ts`.
- Local AI inference uses Ollama with an OpenAI-compatible API.
- Keep AI requests and sensitive configuration on the server.
- Do not expose the Ollama service directly to the public internet.

### Generated files and dependencies
- Do not manually edit generated files unless the relevant tool requires it.
- Keep `package.json` and `package-lock.json` in sync when changing dependencies.
- Avoid adding unnecessary dependencies.
- Run the production build after significant configuration or application changes.

### UI and design
- Shared UI components live in `src/components`.
- Shared navigation is managed through the root route and existing navigation components.
- Preserve the existing light theme and design tokens in `styles.css`.
- The visual style uses a cream background, lavender buttons, and deep green accents.
- Do not introduce a dark theme unless explicitly requested.
- Preserve existing motion and scroll-reveal behavior in `src/components/Motion.tsx` and `styles.css`.

### Code quality
- Prefer small, reusable components.
- Use TypeScript types instead of unnecessary `any`.
- Keep server-only code separate from browser code.
- Handle loading, empty, and error states in user-facing features.
- Do not remove existing functionality without checking its dependencies.
