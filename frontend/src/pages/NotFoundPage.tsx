import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">🧭</div>
      <h2>Sayfa bulunamadı</h2>
      <p>Aradığınız adres ya da etkinlik mevcut değil.</p>
      <Link to="/" className="btn btn-primary">
        Ana Sayfaya dön
      </Link>
    </div>
  );
}

export default NotFoundPage;
