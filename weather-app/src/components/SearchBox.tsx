import React, { useState } from "react";
interface Props {
  onSearch: (city: string) => void;
  disabled?: boolean;
}
const SearchBox = ({ onSearch, disabled }: Props) => {
  const [city, setCity] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!city.trim()) return;
    onSearch(city.trim());
  };

  return (
    <>
      <form onSubmit={submit} className="flex gap-2 mb-5">
        <input
          type="text"
          placeholder="Enter City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="border rounded-lg px-3 py-2"
          disabled={disabled}
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-3 py-2 rounded"
          disabled={disabled}
        >
          Search
        </button>
      </form>
    </>
  );
};

export default SearchBox;
