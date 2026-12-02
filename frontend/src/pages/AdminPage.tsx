import { Link } from 'react-router-dom';
import { useEvents } from '../context/EventsContext';
import { formatDate } from '../utils/format-date';

function AdminPage() {
  const { events, deleteEvent } = useEvents();

  function handleDelete(id: string, title: string) {
    if (window.confirm(`"${title}" silinsin mi?`)) {
      deleteEvent(id);
    }
  }

  return (
    <section aria-label="Etkinlik Yönetimi">
      <div className="section-header">
        <h2>Etkinlik Yönetimi</h2>
        <Link to="/admin/new" className="btn btn-primary btn-sm">
          + Yeni etkinlik
        </Link>
      </div>

      {events.length === 0 ? (
        <p className="sonuc">Henüz etkinlik yok.</p>
      ) : (
        <table className="tablo">
          <thead>
            <tr>
              <th>Etkinlik</th>
              <th>Tarih</th>
              <th>Kategori</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event.id}>
                <td data-baslik="Etkinlik">{event.title}</td>
                <td data-baslik="Tarih">{formatDate(event.date)}</td>
                <td data-baslik="Kategori">{event.category}</td>
                <td className="islemler">
                  <Link to={`/admin/${event.id}/edit`} className="btn btn-secondary btn-sm">
                    Düzenle
                  </Link>
                  <button
                    type="button"
                    className="btn btn-sm buton-sil"
                    onClick={() => handleDelete(event.id, event.title)}
                  >
                    Sil
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default AdminPage;
