import { redirect } from 'next/navigation';

// Fallback for direct route rendering; public requests use the configured 301.
export default function NotesPage() {
  redirect('/harmonium-notes');
}
