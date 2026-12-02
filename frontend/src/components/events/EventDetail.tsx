import { Link } from 'react-router-dom';
import type { CampusEvent } from '../../types/campus-event';
import { formatDate } from '../../utils/format-date';

interface EventDetailProps {
  event: CampusEvent;
}

function EventDetail({ event }: EventDetailProps) {
  return (
    <article className="detail-container">
      {event.image && (
        <img src={event.image} alt={event.title} className="detail-banner" />
      )}

      <div className="detail-content">
        <div className="detail-header">
          <h2>{event.title}</h2>
          <span className={`category-tag tag-${event.category}`}>
            {event.category}
          </span>
        </div>

        <div className="detail-meta-grid">
          <div className="meta-box">
            <span className="meta-box-label">Tarih</span>
            <span className="meta-box-val">📅 {formatDate(event.date)}</span>
          </div>

          <div className="meta-box">
            <span className="meta-box-label">Saat</span>
            <span className="meta-box-val">⏰ {event.time}</span>
          </div>

          <div className="meta-box">
            <span className="meta-box-label">Mekan / Salon</span>
            <span className="meta-box-val">📍 {event.location}</span>
          </div>

          <div className="meta-box">
            <span className="meta-box-label">Kontenjan</span>
            <span className="meta-box-val">👥 {event.capacity} Katılımcı</span>
          </div>

          <div className="meta-box">
            <span className="meta-box-label">Düzenleyen Topluluk</span>
            <span className="meta-box-val">🏛️ {event.organizer}</span>
          </div>

          <div className="meta-box">
            <span className="meta-box-label">Kayıt Durumu</span>
            <span className="meta-box-val" style={{ color: 'var(--renk-basari)' }}>
              🟢 Kayıtlar Açık
            </span>
          </div>
        </div>

        <div className="detail-description">
          <h3 style={{ marginBottom: '0.75rem', color: 'var(--renk-ana-koyu)' }}>
            Etkinlik Hakkında
          </h3>
          <p>{event.description}</p>
        </div>

        <div className="detail-actions">
          <Link to="/events" className="btn btn-secondary">
            ← Listeye dön
          </Link>
          <Link to={`/admin/${event.id}/edit`} className="btn btn-primary">
            Bu etkinliği güncelle
          </Link>
        </div>
      </div>
    </article>
  );
}

export default EventDetail;
