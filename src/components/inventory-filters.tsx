type InventoryFiltersProps = {
  query: string;
  category: string;
  location: string;
  warrantyStatus: string;
  categories: string[];
  locations: string[];
};

export function InventoryFilters({
  query,
  category,
  location,
  warrantyStatus,
  categories,
  locations,
}: InventoryFiltersProps) {
  return (
    <form action="/inventory" className="toolbar" method="get">
      <label className="field">
        Search appliances
        <input defaultValue={query} name="q" type="search" />
      </label>
      <label className="field">
        Category
        <select defaultValue={category} name="category">
          <option value="">All categories</option>
          {categories.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        Room
        <select defaultValue={location} name="location">
          <option value="">All rooms</option>
          {locations.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        Warranty status
        <select defaultValue={warrantyStatus} name="warranty">
          <option value="">Any status</option>
          <option value="active">Active</option>
          <option value="expired">Expired</option>
          <option value="unknown">Unknown</option>
        </select>
      </label>
      <button type="submit">Apply filters</button>
    </form>
  );
}
