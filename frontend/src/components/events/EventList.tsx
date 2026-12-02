import type { CampusEvent } from '../../types/campus-event';
import EventCard from './EventCard';

interface EventListProps {
  events: CampusEvent[];
  emptyText?: string;
}

function EventList({ events, emptyText = 'Aradığınız kriterlere uygun herhangi bir etkinlik bulunmamaktadır.' }: EventListProps) {
  if (events.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">🔍</div>
        <h3>Etkinlik Bulunamadı</h3>
        <p className="sonuc">{emptyText}</p>
      </div>
    );
  }

  return (
    <div className="events-grid">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}

export default EventList;
