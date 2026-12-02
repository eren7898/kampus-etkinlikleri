import { useState } from 'react';
import { useEvents } from '../context/EventsContext';
import { searchEvents, filterByCategory } from '../utils/filter-events';
import EventFilter from '../components/events/EventFilter';
import EventList from '../components/events/EventList';

function EventsPage() {
  const { events } = useEvents();
  const [searchText, setSearchText] = useState('');
  const [category, setCategory] = useState('Tümü');
  const [sortOption, setSortOption] = useState('date-asc');
  const categories = [...new Set(events.map((e) => e.category))];

  const filtered = filterByCategory(searchEvents(events, searchText), category).sort((a, b) => {
    if (sortOption === 'date-desc') return b.date.localeCompare(a.date);
    if (sortOption === 'title-asc') return a.title.localeCompare(b.title, 'tr-TR');
    if (sortOption === 'capacity-desc') return b.capacity - a.capacity;
    return a.date.localeCompare(b.date);
  });

  return (
    <section className="events-view" aria-label="Etkinlikler">
      <div className="section-header">
        <h2>Tüm Etkinlikler</h2>
      </div>
      <EventFilter
        searchText={searchText}
        onSearchChange={setSearchText}
        selectedCategory={category}
        categories={categories}
        onCategoryChange={setCategory}
        sortOption={sortOption}
        onSortChange={setSortOption}
        onReset={() => {
          setSearchText('');
          setCategory('Tümü');
          setSortOption('date-asc');
        }}
        totalCount={events.length}
        filteredCount={filtered.length}
      />
      <EventList
        events={filtered}
        emptyText="Aradığınız kriterlere uygun etkinlik bulunamadı."
      />
    </section>
  );
}

export default EventsPage;
