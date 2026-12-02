import { useNavigate } from 'react-router-dom';
import { useEvents } from '../context/EventsContext';
import type { EventFormData } from '../types/campus-event';
import EventForm from '../components/forms/EventForm';

const emptyForm: EventFormData = {
  title: '',
  description: '',
  date: '',
  time: '',
  location: '',
  category: '',
  organizer: '',
  capacity: '',
};

function AddEventPage() {
  const { addEvent } = useEvents();
  const navigate = useNavigate();

  return (
    <div className="form-container">
      <div className="form-header">
        <h2>Etkinlik Ekle</h2>
        <p>Yeni bir kampüs etkinliği ekleyin.</p>
      </div>
      <EventForm
        initialData={emptyForm}
        submitText="Kaydet"
        onSubmit={(data) => {
          addEvent(data);
          navigate('/admin');
        }}
      />
    </div>
  );
}

export default AddEventPage;
