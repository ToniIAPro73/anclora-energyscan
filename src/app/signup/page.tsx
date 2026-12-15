import { redirect } from 'next/navigation';

/** Identity returns open EnergyScan registrations here; keep one canonical local signup form. */
export default function SignupPage() {
  redirect('/auth?mode=signup');
}
