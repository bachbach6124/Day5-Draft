"use client";

import { FormEvent } from "react";
import { CalendarDays, LocateFixed, MapPin, Search } from "lucide-react";

import type { Priority, TripQuery } from "@/lib/types";
import { PriorityControl } from "./PriorityControl";

type SearchFormProps = {
  query: TripQuery;
  loading: boolean;
  onQueryChange: (query: TripQuery) => void;
  onPriorityChange: (priority: Priority) => void;
  onSubmit: (query: TripQuery) => void;
};

export function SearchForm({
  query,
  loading,
  onQueryChange,
  onPriorityChange,
  onSubmit
}: SearchFormProps) {
  function updateField(field: keyof TripQuery, value: string) {
    onQueryChange({ ...query, [field]: value });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit(query);
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="field-grid">
        <label>
          <span>Từ</span>
          <div className="input-wrap">
            <MapPin aria-hidden="true" size={18} />
            <input
              data-testid="from-city"
              value={query.from_city}
              onChange={(event) => updateField("from_city", event.target.value)}
              placeholder="Hà Nội"
            />
          </div>
        </label>

        <label>
          <span>Đến</span>
          <div className="input-wrap">
            <MapPin aria-hidden="true" size={18} />
            <input
              data-testid="to-city"
              value={query.to_city}
              onChange={(event) => updateField("to_city", event.target.value)}
              placeholder="Đà Nẵng"
            />
          </div>
        </label>
      </div>

      <label>
        <span>Ngày đi</span>
        <div className="input-wrap">
          <CalendarDays aria-hidden="true" size={18} />
          <input
            data-testid="date-input"
            type="date"
            value={query.date}
            onChange={(event) => updateField("date", event.target.value)}
          />
        </div>
      </label>

      <label>
        <span>Điểm đón hoặc ghi chú vị trí</span>
        <div className="input-wrap">
          <LocateFixed aria-hidden="true" size={18} />
          <input
            data-testid="pickup-text"
            value={query.pickup_text}
            onChange={(event) => updateField("pickup_text", event.target.value)}
            placeholder="Cầu Giấy hoặc Giáo xứ Thanh Phong"
          />
        </div>
      </label>

      <PriorityControl value={query.priority} onChange={onPriorityChange} />

      <button className="primary-action" data-testid="search-submit" type="submit" disabled={loading}>
        <Search aria-hidden="true" size={18} />
        <span>{loading ? "Đang tìm" : "Tìm vé phù hợp"}</span>
      </button>
    </form>
  );
}
