import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';

function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = email.includes('@') ? '' : 'Geçerli bir e-posta adresi girin.';
    setError(found);
    setSent(found === '');
  }

  return (
    <div className="form-container auth-card">
      <div className="auth-card-header">
        <span className="auth-card-icon" aria-hidden="true">
          🔑
        </span>
        <h2>Şifremi Unuttum</h2>
        <p>Kayıtlı e-posta adresinizi yazın, şifre yenileme bağlantısı gönderelim.</p>
      </div>

      {sent && (
        <div className="auth-alert auth-alert-success" role="status">
          Bağlantı {email} adresine gönderildi (demo).
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="auth-field">
          <label className="auth-label" htmlFor="forgot-email">
            E-posta <span aria-hidden="true">*</span>
          </label>
          <input
            id="forgot-email"
            name="email"
            type="email"
            className={`auth-input ${error ? 'has-error' : ''}`}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ornek@kampus.edu.tr"
            autoComplete="email"
            aria-invalid={error ? true : undefined}
          />
          {error && <span className="auth-error" role="alert">{error}</span>}
        </div>

        <button type="submit" className="btn btn-primary btn-block">
          Bağlantı gönder
        </button>
      </form>

      <p className="auth-switch">
        <Link to="/login" className="auth-link">
          ← Girişe dön
        </Link>
      </p>
    </div>
  );
}

export default ForgotPasswordPage;
