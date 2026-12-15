jest.mock('next/navigation', () => ({
  redirect: (href: string) => { throw new Error(`redirect:${href}`); },
}));

import SignupPage from '@/app/signup/page';

describe('open EnergyScan signup route', () => {
  it('sends the Identity registration callback to the existing email-verified signup form', () => {
    expect(() => SignupPage()).toThrow('redirect:/auth?mode=signup');
  });
});
