import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import type { Category, EventFormData, EventFormErrors } from '../../types/campus-event';
import { validateEvent } from '../../utils/validate-event';

interface EventFormProps {
  initialData: EventFormData;
  submitText: string;
  onSubmit: (data: EventFormData) => void;
}

const CATEGORIES: Category[] = ['Seminer', 'Atölye', 'Söyleşi', 'Yarışma'];

function EventForm({ initialData, submitText, onSubmit }: EventFormProps) {
  const [data, setData] = useState<EventFormData>(initialData);
  const [errors, setErrors] = useState<EventFormErrors>({});

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    setData({ ...data, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validateEvent(data);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      onSubmit(data);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-group full-width">
          <label className="form-label" htmlFor="title">
            Etkinlik Adı *
          </label>
          <input
            id="title"
            name="title"
            type="text"
            className="form-input"
            value={data.title}
            onChange={handleChange}
            placeholder="Örn. Kariyer Günleri 2026"
            aria-invalid={errors.title ? true : undefined}
          />
          {errors.title && <span className="hata-metni">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="category">
            Kategori *
          </label>
          <select
            id="category"
            name="category"
            className="form-select"
            value={data.category}
            onChange={handleChange}
            aria-invalid={errors.category ? true : undefined}
          >
            <option value="">Seçiniz</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && <span className="hata-metni">{errors.category}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="organizer">
            Düzenleyen Topluluk
          </label>
          <input
            id="organizer"
            name="organizer"
            type="text"
            className="form-input"
            value={data.organizer}
            onChange={handleChange}
            placeholder="Örn. Bilişim Kulübü"
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="date">
            Tarih *
          </label>
          <input
            id="date"
            name="date"
            type="date"
            className="form-input"
            value={data.date}
            onChange={handleChange}
            aria-invalid={errors.date ? true : undefined}
          />
          {errors.date && <span className="hata-metni">{errors.date}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="time">
            Saat *
          </label>
          <input
            id="time"
            name="time"
            type="time"
            className="form-input"
            value={data.time}
            onChange={handleChange}
            aria-invalid={errors.time ? true : undefined}
          />
          {errors.time && <span className="hata-metni">{errors.time}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="location">
            Yer *
          </label>
          <input
            id="location"
            name="location"
            type="text"
            className="form-input"
            value={data.location}
            onChange={handleChange}
            placeholder="Örn. A Blok Konferans Salonu"
            aria-invalid={errors.location ? true : undefined}
          />
          {errors.location && <span className="hata-metni">{errors.location}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="capacity">
            Kontenjan *
          </label>
          <input
            id="capacity"
            name="capacity"
            type="number"
            className="form-input"
            value={data.capacity}
            onChange={handleChange}
            aria-invalid={errors.capacity ? true : undefined}
          />
          {errors.capacity && <span className="hata-metni">{errors.capacity}</span>}
        </div>

        <div className="form-group full-width">
          <label className="form-label" htmlFor="description">
            Açıklama *
          </label>
          <textarea
            id="description"
            name="description"
            className="form-textarea"
            value={data.description}
            onChange={handleChange}
            placeholder="Etkinlik açıklaması..."
            aria-invalid={errors.description ? true : undefined}
          />
          {errors.description && (
            <span className="hata-metni">{errors.description}</span>
          )}
        </div>
      </div>

      <div className="form-actions">
        <Link to="/admin" className="btn btn-secondary">
          İptal
        </Link>
        <button type="submit" className="btn btn-primary">
          {submitText}
        </button>
      </div>
    </form>
  );
}

export default EventForm;
