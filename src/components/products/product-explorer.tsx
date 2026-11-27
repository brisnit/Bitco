"use client";

import { Filter, Search, SlidersHorizontal, X } from "lucide-react";
import * as React from "react";
import { ProductCard } from "@/components/cards/product-card";
import { Button } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { track } from "@/lib/analytics";
import { applications } from "@/lib/data/applications";
import { productFamilies } from "@/lib/data/families";
import {
  availabilityLabels,
  bearingLabels,
  conditionLabels,
  cuttingStructureLabels,
  formationLabels,
} from "@/lib/data/labels";
import type {
  ApplicationSlug,
  AvailabilityStatus,
  BearingType,
  Condition,
  CuttingStructure,
  FamilySlug,
  FormationClass,
  Product,
} from "@/lib/types";
import { cn, formatInches, parseDiameterInches } from "@/lib/utils";

type FilterState = {
  q: string;
  size: string;
  families: FamilySlug[];
  applications: ApplicationSlug[];
  formation: FormationClass[];
  cutting: CuttingStructure[];
  bearing: BearingType[];
  condition: Condition[];
  connection: string[];
  availability: AvailabilityStatus[];
  sort: "relevance" | "diameter-asc" | "diameter-desc" | "name";
};

const emptyFilters: FilterState = {
  q: "",
  size: "",
  families: [],
  applications: [],
  formation: [],
  cutting: [],
  bearing: [],
  condition: [],
  connection: [],
  availability: [],
  sort: "relevance",
};

const CONNECTION_GROUPS = [
  'API Reg',
  "IF",
  "DTH shank",
  "By specification",
];

function connectionMatches(product: Product, group: string): boolean {
  const joined = product.connection.join(" ").toLowerCase();
  switch (group) {
    case "API Reg":
      return joined.includes("api reg");
    case "IF":
      return /\bif\b/.test(joined);
    case "DTH shank":
      return joined.includes("shank") || joined.includes("hammer");
    default:
      return joined.includes("specification") || joined.includes("confirm");
  }
}

export function ProductExplorer({
  products,
  initialFamily,
  notice,
}: {
  products: Product[];
  initialFamily?: FamilySlug;
  notice: string;
}) {
  const [filters, setFilters] = React.useState<FilterState>({
    ...emptyFilters,
    families: initialFamily ? [initialFamily] : [],
  });
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const parsedSize = React.useMemo(
    () => (filters.size ? parseDiameterInches(filters.size) : null),
    [filters.size],
  );

  const results = React.useMemo(() => {
    const needle = filters.q.trim().toLowerCase();
    const tokens = needle.split(/\s+/).filter((t) => t.length > 2);

    const filtered = products.filter((p) => {
      if (filters.families.length && !filters.families.includes(p.family))
        return false;
      if (
        filters.applications.length &&
        !filters.applications.some((a) => p.applications.includes(a))
      )
        return false;
      if (
        filters.formation.length &&
        !filters.formation.some((f) => p.formation.includes(f))
      )
        return false;
      if (
        filters.cutting.length &&
        !filters.cutting.some((c) => p.cuttingStructure.includes(c))
      )
        return false;
      if (filters.bearing.length && !filters.bearing.includes(p.bearing))
        return false;
      if (
        filters.condition.length &&
        !filters.condition.some((c) => p.condition.includes(c))
      )
        return false;
      if (
        filters.connection.length &&
        !filters.connection.some((g) => connectionMatches(p, g))
      )
        return false;
      if (
        filters.availability.length &&
        !filters.availability.includes(p.availability)
      )
        return false;
      if (
        parsedSize != null &&
        (parsedSize < p.diameter.min || parsedSize > p.diameter.max)
      )
        return false;

      if (tokens.length) {
        const blob = [
          p.name,
          p.id,
          p.shortDescription,
          p.useCase,
          p.tags.join(" "),
          p.connection.join(" "),
        ]
          .join(" ")
          .toLowerCase();
        const hits = tokens.filter((t) => blob.includes(t)).length;
        if (hits / tokens.length < 0.5) return false;
      }
      return true;
    });

    switch (filters.sort) {
      case "diameter-asc":
        return [...filtered].sort((a, b) => a.diameter.min - b.diameter.min);
      case "diameter-desc":
        return [...filtered].sort((a, b) => b.diameter.max - a.diameter.max);
      case "name":
        return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
      default:
        return filtered;
    }
  }, [products, filters, parsedSize]);

  const activeCount =
    filters.families.length +
    filters.applications.length +
    filters.formation.length +
    filters.cutting.length +
    filters.bearing.length +
    filters.condition.length +
    filters.connection.length +
    filters.availability.length +
    (filters.q ? 1 : 0) +
    (filters.size ? 1 : 0);

  const toggle = <K extends keyof FilterState>(
    key: K,
    value: FilterState[K] extends (infer U)[] ? U : never,
  ) => {
    setFilters((prev) => {
      const list = prev[key] as unknown as string[];
      const has = list.includes(value as unknown as string);
      const next = has
        ? list.filter((v) => v !== (value as unknown as string))
        : [...list, value as unknown as string];
      track("product_filter_used", { filter: String(key), value: String(value) });
      return { ...prev, [key]: next } as FilterState;
    });
  };

  const filterPanel = (
    <div className="flex flex-col gap-6">
      <FilterGroup label="Hole size">
        <label htmlFor="filter-size" className="sr-only">
          Hole size in inches
        </label>
        <input
          id="filter-size"
          type="text"
          inputMode="decimal"
          value={filters.size}
          onChange={(e) =>
            setFilters((f) => ({ ...f, size: e.target.value }))
          }
          placeholder='e.g. 12-1/4"'
          className="h-11 w-full rounded-sm border-2 border-navy/18 bg-white px-3 text-navy placeholder:text-navy/72 focus:border-orange focus:outline-none"
        />
        {parsedSize ? (
          <p className="mt-1.5 text-[0.8125rem] text-navy/72">
            Showing families quoted around {formatInches(parsedSize)}.
          </p>
        ) : null}
        <div className="mt-2 flex flex-wrap gap-1.5">
          {['6-1/4"', '8-3/4"', '12-1/4"', '17-1/2"', '24"'].map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => {
                track("product_filter_used", { filter: "size", value: size });
                setFilters((f) => ({ ...f, size }));
              }}
              className="rounded-sm border border-navy/18 px-2 py-1 text-[0.75rem] text-navy/75 transition-colors hover:border-orange hover:text-navy"
            >
              {size}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup label="Product family">
        {productFamilies.map((f) => (
          <CheckRow
            key={f.slug}
            id={`f-${f.slug}`}
            label={f.name}
            checked={filters.families.includes(f.slug)}
            onChange={() => toggle("families", f.slug)}
          />
        ))}
      </FilterGroup>

      <FilterGroup label="Application">
        {applications.map((a) => (
          <CheckRow
            key={a.slug}
            id={`a-${a.slug}`}
            label={a.shortName}
            checked={filters.applications.includes(a.slug)}
            onChange={() => toggle("applications", a.slug)}
          />
        ))}
      </FilterGroup>

      <FilterGroup label="Formation type">
        {(Object.keys(formationLabels) as FormationClass[]).map((f) => (
          <CheckRow
            key={f}
            id={`fm-${f}`}
            label={formationLabels[f]}
            checked={filters.formation.includes(f)}
            onChange={() => toggle("formation", f)}
          />
        ))}
      </FilterGroup>

      <FilterGroup label="Cutting structure">
        {(Object.keys(cuttingStructureLabels) as CuttingStructure[]).map((c) => (
          <CheckRow
            key={c}
            id={`cs-${c}`}
            label={cuttingStructureLabels[c]}
            checked={filters.cutting.includes(c)}
            onChange={() => toggle("cutting", c)}
          />
        ))}
      </FilterGroup>

      <FilterGroup label="Bearing type">
        {(Object.keys(bearingLabels) as BearingType[]).map((b) => (
          <CheckRow
            key={b}
            id={`b-${b}`}
            label={bearingLabels[b]}
            checked={filters.bearing.includes(b)}
            onChange={() => toggle("bearing", b)}
          />
        ))}
      </FilterGroup>

      <FilterGroup label="Condition">
        {(Object.keys(conditionLabels) as Condition[]).map((c) => (
          <CheckRow
            key={c}
            id={`c-${c}`}
            label={conditionLabels[c]}
            checked={filters.condition.includes(c)}
            onChange={() => toggle("condition", c)}
          />
        ))}
      </FilterGroup>

      <FilterGroup label="Connection">
        {CONNECTION_GROUPS.map((c) => (
          <CheckRow
            key={c}
            id={`cn-${c}`}
            label={c}
            checked={filters.connection.includes(c)}
            onChange={() => toggle("connection", c)}
          />
        ))}
      </FilterGroup>

      <FilterGroup label="Availability status">
        {(Object.keys(availabilityLabels) as AvailabilityStatus[]).map((a) => (
          <CheckRow
            key={a}
            id={`av-${a}`}
            label={availabilityLabels[a]}
            checked={filters.availability.includes(a)}
            onChange={() => toggle("availability", a)}
          />
        ))}
      </FilterGroup>
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] xl:grid-cols-[19rem_minmax(0,1fr)]">
      {/* Desktop filter rail */}
      <aside className="hidden lg:block">
        <div className="sticky top-32 max-h-[calc(100vh-9rem)] overflow-y-auto pr-2">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-navy">
              <SlidersHorizontal aria-hidden className="h-4 w-4 text-orange" />
              Filters
            </h2>
            {activeCount > 0 ? (
              <button
                type="button"
                onClick={() => setFilters({ ...emptyFilters })}
                className="text-[0.8125rem] font-medium text-orange-700 underline underline-offset-4"
              >
                Clear all ({activeCount})
              </button>
            ) : null}
          </div>
          {filterPanel}
        </div>
      </aside>

      <div className="flex min-w-0 flex-col gap-5">
        {/* Search + sort */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <label htmlFor="product-search" className="sr-only">
              Search products
            </label>
            <Search
              aria-hidden
              className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-navy/72"
            />
            <input
              id="product-search"
              type="search"
              value={filters.q}
              onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
              placeholder="Search by name, tag, connection or part reference"
              className="h-12 w-full rounded-sm border-2 border-navy/18 bg-white pl-11 pr-3 text-navy placeholder:text-navy/72 focus:border-orange focus:outline-none"
            />
          </div>

          <div className="flex min-w-0 flex-wrap items-center gap-3">
            <label
              htmlFor="product-sort"
              className="shrink-0 font-display text-[0.8125rem] font-bold uppercase tracking-[0.07em] text-navy/72"
            >
              Sort
            </label>
            <select
              id="product-sort"
              value={filters.sort}
              onChange={(e) =>
                setFilters((f) => ({
                  ...f,
                  sort: e.target.value as FilterState["sort"],
                }))
              }
              className="h-12 min-w-0 flex-1 rounded-sm border-2 border-navy/18 bg-white px-3 text-navy focus:border-orange focus:outline-none sm:flex-none"
            >
              <option value="relevance">Default</option>
              <option value="diameter-asc">Diameter, small to large</option>
              <option value="diameter-desc">Diameter, large to small</option>
              <option value="name">Name A–Z</option>
            </select>

            <Button
              variant="outline"
              size="md"
              className="lg:hidden"
              onClick={() => setDrawerOpen(true)}
            >
              <Filter aria-hidden className="h-4 w-4" />
              Filters{activeCount ? ` (${activeCount})` : ""}
            </Button>
          </div>
        </div>

        <p className="text-sm text-navy/72" role="status">
          {results.length} of {products.length} demonstration records
          {activeCount ? " match the current filters" : ""}.
        </p>

        {results.length ? (
          <div data-reveal-stagger className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-md border-2 border-dashed border-navy/20 bg-white p-10 text-center">
            <h3 className="text-lg">Nothing matches that combination</h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-navy/72">
              This catalog is a small demonstration set. Loosen a filter, or
              describe the job to Bitco AI and let it work from the requirement
              instead of the taxonomy.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Button
                variant="outline"
                onClick={() => setFilters({ ...emptyFilters })}
              >
                Clear filters
              </Button>
              <a
                href="/find-your-bit"
                className="inline-flex h-11 items-center rounded-sm bg-orange px-4 font-display text-sm font-bold text-ink hover:bg-orange-600 hover:text-white"
              >
                Ask Bitco AI instead
              </a>
            </div>
          </div>
        )}

        <Notice kind="demo" className="mt-2">
          {notice}
        </Notice>
      </div>

      {/* Mobile filter drawer */}
      {drawerOpen ? (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Product filters"
        >
          <div
            className="absolute inset-0 bg-ink/70"
            onClick={() => setDrawerOpen(false)}
            aria-hidden
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-xl bg-warm-white p-5 pb-24">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">Filters</h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-sm border-2 border-navy/18"
              >
                <X aria-hidden className="h-5 w-5" />
                <span className="sr-only">Close filters</span>
              </button>
            </div>
            {filterPanel}
            <div className="sticky bottom-0 -mx-5 mt-6 flex gap-3 border-t border-navy/12 bg-warm-white p-5">
              <Button
                variant="outline"
                block
                onClick={() => setFilters({ ...emptyFilters })}
              >
                Clear all
              </Button>
              <Button block onClick={() => setDrawerOpen(false)}>
                Show {results.length} results
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function FilterGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="border-t border-navy/12 pt-4">
      <legend className="eyebrow mb-3 text-navy/72">{label}</legend>
      <div className="flex flex-col gap-1.5">{children}</div>
    </fieldset>
  );
}

function CheckRow({
  id,
  label,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-5 w-5 shrink-0 accent-[#ff6100]"
      />
      <label
        htmlFor={id}
        className={cn(
          "cursor-pointer text-[0.875rem] leading-snug",
          checked ? "font-medium text-navy" : "text-navy/75",
        )}
      >
        {label}
      </label>
    </div>
  );
}
