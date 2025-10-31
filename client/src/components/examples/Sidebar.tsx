import Sidebar from '../Sidebar';

export default function SidebarExample() {
  return (
    <div className="h-screen">
      <Sidebar
        onSearchChange={(query) => console.log('Search:', query)}
        onFilterChange={(filters) => console.log('Filters:', filters)}
      />
    </div>
  );
}
