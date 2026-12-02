import { Link } from 'react-router-dom';
import type { CampusEvent } from '../../types/campus-event';
import { formatDate } from '../../utils/format-date';

interface EventCardProps {
  event: CampusEvent;
}

function EventCard({ event }: EventCardProps) {
  return (
    <article className="event-card" aria-label={event.title}>
      <div className="card-top">
        <img
          src={event.image || '/afis.svg'}
          alt={event.title}
          className="card-top-bg"
          loading="lazy"
        />
        <span className={`category-tag tag-${event.category}`}>
          {event.category}
        </span>
      </div>

      <div className="card-body">
        <h3 className="card-title">{event.title}</h3>
        <p className="card-desc">{event.description}</p>

        <ul className="card-meta-list">
          <li className="card-meta-item">
            <span>📅</span>
            <span>{formatDate(event.date)} — {event.time}</span>
          </li>
          <li className="card-meta-item">
            <span>📍</span>
            <span>{event.location}</span>
          </li>
          <li className="card-meta-item">
            <span>👥</span>
            <span>Kontenjan: {event.capacity} kişi</span>
          </li>
          <li className="card-meta-item">
            <span>🏛️</span>
            <span>{event.organizer}</span>
          </li>
        </ul>

        <div className="card-actions">
          <Link to={`/events/${event.id}`} className="btn btn-primary btn-sm">
            Detayları Gör
          </Link>
        </div>
      </div>
    </article>
  );
}

export default EventCard;
