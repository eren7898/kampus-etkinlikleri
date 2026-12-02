import { Link } from 'react-router-dom';
import { useEvents } from '../context/EventsContext';
import EventList from '../components/events/EventList';

function HomePage() {
  const { events } = useEvents();
  const upcoming = [...events].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 2);

  return (
    <section className="home-view" aria-label="Ana Sayfa">
      <div className="section-header">
        <h2>Yaklaşan 2 Etkinlik</h2>
        <Link to="/events" className="btn btn-secondary btn-sm">
          Tüm etkinlikleri gör
        </Link>
      </div>
      <EventList events={upcoming} />
    </section>
  );
}

export default HomePage;
