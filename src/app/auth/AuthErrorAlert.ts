import { createElement } from 'react';

export function AuthErrorAlert({ message, action }: { message: string; action?: { href: string; label: string } }) {
  return createElement(
    'div',
    { className: 'auth-error mb-3 rounded-2xl border p-3 text-sm leading-relaxed', role: 'alert' },
    message,
    action ? createElement('a', { href: action.href, className: 'mt-2 block font-bold underline' }, action.label) : null,
  );
}
