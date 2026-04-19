
import { useState } from "react";

const data = [
  { id: 1, title: "Inception", year: 2010, rating: 9 },
  { id: 2, title: "Avatar", year: 2009, rating: 8 },
  { id: 3, title: "Titanic", year: 1997, rating: 9 },
  { id: 4, title: "Joker", year: 2019, rating: 8 },
  { id: 5, title: "Batman", year: 2008, rating: 9 },
  { id: 6, title: "Matrix", year: 1999, rating: 9 },
  { id: 7, title: "Interstellar", year: 2014, rating: 9 },
  { id: 8, title: "Gladiator", year: 2000, rating: 8 },
  { id: 9, title: "Rocky", year: 1976, rating: 8 },
  { id: 10, title: "Frozen", year: 2013, rating: 7 }
];

export default function Home() {
  const [movies] = useState(data);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  const filtered = movies
    .filter(m => m.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === "year") return a.year - b.year;
      if (sort === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <div>
      <h1>Movies</h1>

      <input placeholder="Search..." onChange={(e) => setSearch(e.target.value)} />

      <select onChange={(e) => setSort(e.target.value)}>
        <option value="">Sort</option>
        <option value="year">Year</option>
        <option value="rating">Rating</option>
      </select>

      <ul>
        {filtered.map(m => (
          <li key={m.id}>{m.title} - {m.year} - ⭐{m.rating}</li>
        ))}
      </ul>
    </div>
  );
}
