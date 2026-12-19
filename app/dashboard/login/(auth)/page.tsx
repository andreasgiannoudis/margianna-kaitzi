'use client';

import { useActionState } from 'react';
import { loginAction, type ActionState } from '@/app/dashboard/actions';

const initialState: ActionState = {};

export default function DashboardLoginPage() {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <main className="dash-login">
      <div className="dash-login__card">
        <span className="blog-eyebrow">Ιδιωτική Πρόσβαση</span>
        <h1 className="dash-login__title">Πίνακας Διαχείρισης</h1>
        <p className="dash-login__subtitle">
          Σύνδεση αποκλειστικά για τη Δρ. Μαρία-Ιωάννα Καϊτζή.
        </p>

        <form action={formAction} className="dash-form">
          <label className="dash-field">
            <span>Email</span>
            <input type="email" name="email" required autoComplete="email" />
          </label>

          <label className="dash-field">
            <span>Κωδικός πρόσβασης</span>
            <input
              type="password"
              name="password"
              required
              autoComplete="current-password"
            />
          </label>

          {state.error && <p className="dash-alert dash-alert--error">{state.error}</p>}

          <button type="submit" className="dash-btn dash-btn--primary" disabled={pending}>
            {pending ? 'Σύνδεση…' : 'Σύνδεση'}
          </button>
        </form>
      </div>
    </main>
  );
}