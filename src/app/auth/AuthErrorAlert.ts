import { createElement } from 'react';

export function AuthErrorAlert({ message }: { message: string }) {
  return createElement(
    'div',
    { className: 'auth-error mb-3 rounded-2xl border p-3 text-sm leading-relaxed', role: 'alert' },
    message,
  );
}
