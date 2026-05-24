'use client';

import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import { Button } from '@/shared/components/ui/button';

const CATEGORIES = ['all', 'Electronics', 'Clothing', 'Home', 'Sports', 'Books'];
const SORT_OPTIONS = [
  { value: 'popular', label: 'Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'newest', label: 'Newest' },
];

export function ProductFilters({ filters, onChange, onReset }) {
  return (
    <aside className="space-y-6 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
      <div>
        <Label htmlFor="search">Search</Label>
        <Input
          id="search"
          placeholder="Search products..."
          value={filters.search}
          onChange={(e) => onChange({ search: e.target.value })}
          className="mt-1"
        />
      </div>
      <div>
        <Label>Category</Label>
        <div className="mt-2 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat}
              size="sm"
              variant={filters.category === cat ? 'default' : 'outline'}
              onClick={() => onChange({ category: cat })}
            >
              {cat === 'all' ? 'All' : cat}
            </Button>
          ))}
        </div>
      </div>
      <div>
        <Label htmlFor="sort">Sort by</Label>
        <select
          id="sort"
          value={filters.sort}
          onChange={(e) => onChange({ sort: e.target.value })}
          className="mt-1 flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm dark:border-zinc-800 dark:bg-zinc-950"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <Label htmlFor="minPrice">Min price</Label>
          <Input
            id="minPrice"
            type="number"
            value={filters.minPrice}
            onChange={(e) => onChange({ minPrice: e.target.value })}
            className="mt-1"
          />
        </div>
        <div>
          <Label htmlFor="maxPrice">Max price</Label>
          <Input
            id="maxPrice"
            type="number"
            value={filters.maxPrice}
            onChange={(e) => onChange({ maxPrice: e.target.value })}
            className="mt-1"
          />
        </div>
      </div>
      <Button variant="outline" className="w-full" onClick={onReset}>
        Reset filters
      </Button>
    </aside>
  );
}
