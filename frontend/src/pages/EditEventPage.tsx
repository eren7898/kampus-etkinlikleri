import { useNavigate, useParams } from 'react-router-dom';
import { useEvents } from '../context/EventsContext';
import { findEventById } from '../utils/filter-events';
import EventForm from '../components/forms/EventForm';
import NotFoundPage from './NotFoundPage';

function EditEventPage() {
  const { id } = useParams();
  const { events, updateEvent } = useEvents();
  const navigate = useNavigate();
  const event = findEventById(events, id ?? '');

  if (!event) return <NotFoundPage />;

  return (
    <div className="form-container">
      <div className="form-header">
        <h2>Etkinliği Güncelle</h2>
        <p>Etkinlik bilgilerini güncelleyin.</p>
      </div>
      <EventForm
        initialData={{ ...event, capacity: String(event.capacity) }}
        submitText="Güncelle"
        onSubmit={(data) => {
          updateEvent(event.id, data);
          navigate('/admin');
        }}
      />
    </div>
  );
}

export default EditEventPage;
