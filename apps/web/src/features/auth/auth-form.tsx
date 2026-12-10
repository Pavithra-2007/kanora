'use client';

import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';

import { safeNextPath } from './redirect';
import { useAuth } from './auth-provider';
import styles from './auth-form.module.css';

type FieldErrors = Partial<Record<'name' | 'email' | 'password', string>>;

export function AuthForm({ kind, nextPath }: { kind: 'login' | 'register'; nextPath: string | null }) {
  const register = kind === 'register';
  const { login, register: createAccount } = useAuth();
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function validate() {
    const nextErrors: FieldErrors = {};
    if (register && (name.trim().length < 2 || name.trim().length > 60)) nextErrors.name = 'Name must be between 2 and 60 characters.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || email.trim().length > 254) nextErrors.email = 'Enter a valid email address.';
    const passwordBytes = new TextEncoder().encode(password).length;
    if (register && password.length < 8) nextErrors.password = 'Password must be at least 8 characters.';
    else if (password.length < 1 || password.length > 72) nextErrors.password = 'Enter a password of 1 to 72 characters.';
    else if (register && passwordBytes > 72) nextErrors.password = 'Password must be 72 bytes or fewer.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    if (!validate()) return;
    setSubmitting(true);
    try {
      if (register) await createAccount({ name: name.trim(), email: email.trim(), password });
      else await login({ email: email.trim(), password });
      router.replace(safeNextPath(nextPath) === '/' ? '/lessons' : safeNextPath(nextPath));
      router.refresh();
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Please check your details and try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className={styles.page}>
      <section className={styles.panel} aria-labelledby="auth-title">
        <div className={styles.heading}>
          <span className={styles.kicker}>KANORA · 日本語</span>
          <h1 id="auth-title">{register ? 'Begin your journey' : 'Welcome back'}</h1>
          <p>{register ? 'A little Japanese, at your pace.' : 'Continue your Japanese learning journey.'}</p>
        </div>
        <form className={styles.form} onSubmit={onSubmit} noValidate>
          {register ? <div className={styles.field}>
            <label htmlFor="name">Full name</label>
            <input autoComplete="name" id="name" maxLength={60} onChange={(event) => setName(event.target.value)} value={name} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
            {errors.name ? <span className={styles.fieldError} id="name-error">{errors.name}</span> : null}
          </div> : null}
          <div className={styles.field}>
            <label htmlFor="email">Email address</label>
            <input autoComplete="email" id="email" inputMode="email" maxLength={254} onChange={(event) => setEmail(event.target.value)} type="email" value={email} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />
            {errors.email ? <span className={styles.fieldError} id="email-error">{errors.email}</span> : null}
          </div>
          <div className={styles.field}>
            <label htmlFor="password">Password</label>
            <div className={styles.passwordField}>
              <input autoComplete={register ? 'new-password' : 'current-password'} id="password" onChange={(event) => setPassword(event.target.value)} type={showPassword ? 'text' : 'password'} value={password} aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? 'password-error' : undefined} />
              <button aria-label={showPassword ? 'Hide password' : 'Show password'} className={styles.visibility} onClick={() => setShowPassword((value) => !value)} type="button">
                {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
              </button>
            </div>
            {errors.password ? <span className={styles.fieldError} id="password-error">{errors.password}</span> : null}
          </div>
          {formError ? <p className={styles.formError} role="alert">{formError}</p> : null}
          <button className="auth-primary" disabled={submitting} type="submit">
            {submitting ? 'Please wait…' : register ? 'Create account' : 'Sign in'}
          </button>
        </form>
        <p className={styles.switch}>{register ? 'Already have an account?' : 'New to KANORA?'}{' '}
          <Link className="auth-text-link" href={register ? `/login${nextPath ? `?next=${encodeURIComponent(safeNextPath(nextPath))}` : ''}` : `/register${nextPath ? `?next=${encodeURIComponent(safeNextPath(nextPath))}` : ''}`}>
            {register ? 'Sign in' : 'Create account'}
          </Link>
        </p>
      </section>
    </main>
  );
}
