import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';

interface LoginErrors {
  email?: string;
  password?: string;
}

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found: LoginErrors = {};
    if (!email.includes('@')) found.email = 'Geçerli bir e-posta adresi girin.';
    if (password.length < 6) found.password = 'Şifre en az 6 karakter olmalıdır.';
    setErrors(found);
    setSent(Object.keys(found).length === 0);
  }

  return (
    <div className="form-container auth-card">
      <div className="auth-card-header">
        <span className="auth-card-icon" aria-hidden="true">
          🔐
        </span>
        <h2>Giriş Yap</h2>
        <p>Hesabınıza giriş yaparak etkinlikleri görüntüleyin.</p>
      </div>

      {sent && (
        <div className="auth-alert auth-alert-success" role="status">
          Bilgiler geçerli. Gerçek giriş Sprint 10'da.
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="auth-field">
          <label className="auth-label" htmlFor="login-email">
            E-posta <span aria-hidden="true">*</span>
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            className={`auth-input ${errors.email ? 'has-error' : ''}`}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ornek@kampus.edu.tr"
            autoComplete="email"
            aria-invalid={errors.email ? true : undefined}
          />
          {errors.email && <span className="auth-error" role="alert">{errors.email}</span>}
        </div>

        <div className="auth-field">
          <label className="auth-label" htmlFor="login-password">
            Şifre <span aria-hidden="true">*</span>
          </label>
          <div className="auth-input-group">
            <input
              id="login-password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              className={`auth-input ${errors.password ? 'has-error' : ''}`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="En az 6 karakter"
              autoComplete="current-password"
              aria-invalid={errors.password ? true : undefined}
            />
            <button
              type="button"
              className="auth-input-toggle"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Şifreyi gizle' : 'Şifreyi göster'}
            >
              {showPassword ? 'Gizle' : 'Göster'}
            </button>
          </div>
          {errors.password && <span className="auth-error" role="alert">{errors.password}</span>}
        </div>

        <button type="submit" className="btn btn-primary btn-block">
          Giriş Yap
        </button>
      </form>

      <p className="auth-switch">
        <Link to="/forgot-password" className="auth-link">
          Şifremi unuttum
        </Link>
        {' · '}
        <Link to="/register" className="auth-link">
          Hesabın yok mu? Kayıt ol
        </Link>
      </p>
    </div>
  );
}

export default LoginPage;
