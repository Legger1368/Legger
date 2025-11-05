import React, { useState } from "react";
import MovieCard from "../compopnents/MovieCard"; // <== แก้ชื่อโฟลเดอร์ 'compopnents' เป็น 'components'
import "./HomePage.css";

const HomePage = () => {
    const movies = [
  { id: 1, title: "John Wick", release_date: 2020, url: "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg" },
  { id: 2, title: "Taliban", release_date: 2023, url: "https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg" },
  { id: 3, title: "Thaibaan", release_date: 2019, url: "https://image.tmdb.org/t/p/w500/mcOzYCOi0FhVhNgFpXgT7LZk6Zr.jpg" },
  { id: 4, title: "Dinosaur Fire", release_date: 2025, url: "https://image.tmdb.org/t/p/w500/3xvdNyZ9WsA3AaU7v5fBFrJ1ZyB.jpg" },
  { id: 5, title: "Tom Yum Pla", release_date: 2022, url: "https://image.tmdb.org/t/p/w500/1BIoJGKbXjdFDAqUEiA2VHqkK1Z.jpg" },
  { id: 6, title: "RoiRaeng", release_date: 2029, url: "https://image.tmdb.org/t/p/w500/sGnnjR9bC1BcfT3Q9kkS3LQGv2F.jpg" },
  { id: 7, title: "Inception", release_date: 2010, url: "https://image.tmdb.org/t/p/w500/x3oF11vI8Ua2vqwEcDjVTtNpwGC.jpg" },
  { id: 8, title: "Avatar", release_date: 2009, url: "https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg" },
  { id: 9, title: "Interstellar", release_date: 2014, url: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg" },
  { id: 10, title: "The Matrix", release_date: 1999, url: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg" },
  { id: 11, title: "Tenet", release_date: 2020, url: "https://image.tmdb.org/t/p/w500/k68nPLbIST6NP96JmTxmZijEvCA.jpg" },
  { id: 12, title: "Oppenheimer", release_date: 2023, url: "https://image.tmdb.org/t/p/w500/bAFZ7ZyOQK7tJY8nKYLZ3hcLe3o.jpg" },
  { id: 13, title: "Dune", release_date: 2021, url: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg" },
  { id: 14, title: "Dune: Part Two", release_date: 2024, url: "https://image.tmdb.org/t/p/w500/8bcoRX3hQRHufLPSDREdvr3YMXx.jpg" },
  { id: 15, title: "The Dark Knight", release_date: 2008, url: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
  { id: 16, title: "The Batman", release_date: 2022, url: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg" },
  { id: 17, title: "Joker", release_date: 2019, url: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg" },
  { id: 18, title: "Parasite", release_date: 2019, url: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg" },
  { id: 19, title: "Train to Busan", release_date: 2016, url: "https://image.tmdb.org/t/p/w500/2X7rKmQp0iS3vJ0Mbn3RZijyq2k.jpg" },
  { id: 20, title: "Extraction", release_date: 2020, url: "https://image.tmdb.org/t/p/w500/wlfDxbGEsW58vGhFljKkcR5IxDj.jpg" },
  { id: 21, title: "Spider-Man: No Way Home", release_date: 2021, url: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg" },
  { id: 22, title: "Doctor Strange", release_date: 2016, url: "https://image.tmdb.org/t/p/w500/gcijFzNnZJFw9qE5K3p6kAMPxFs.jpg" },
  { id: 23, title: "Guardians of the Galaxy", release_date: 2014, url: "https://image.tmdb.org/t/p/w500/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg" },
  { id: 24, title: "Iron Man", release_date: 2008, url: "https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg" },
  { id: 25, title: "Avengers: Endgame", release_date: 2019, url: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg" },
  { id: 26, title: "Avengers: Infinity War", release_date: 2018, url: "https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg" },
  { id: 27, title: "Black Panther", release_date: 2018, url: "https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg" },
  { id: 28, title: "Captain Marvel", release_date: 2019, url: "https://image.tmdb.org/t/p/w500/AtsgWhDnHTq68L0lLsUrCnM7TjG.jpg" },
  { id: 29, title: "Thor: Ragnarok", release_date: 2017, url: "https://image.tmdb.org/t/p/w500/rzRwTcFvttcN1ZpX2xv4j3tSdJu.jpg" },
  { id: 30, title: "Ant-Man", release_date: 2015, url: "https://image.tmdb.org/t/p/w500/D6e8RJf2qUstnfkTslTXNTUAlT.jpg" },
  { id: 31, title: "Fast & Furious 9", release_date: 2021, url: "https://image.tmdb.org/t/p/w500/bOFaAXmWWXC3Rbv4u4uM9ZSzRXP.jpg" },
  { id: 32, title: "Furious 7", release_date: 2015, url: "https://image.tmdb.org/t/p/w500/ktofZ9Htrjiy0P6LEowsDaxd3Ri.jpg" },
  { id: 33, title: "The Flash", release_date: 2023, url: "https://image.tmdb.org/t/p/w500/rktDFPbfHfUbArZ6OOOKsXcv0Bm.jpg" },
  { id: 34, title: "Aquaman", release_date: 2018, url: "https://image.tmdb.org/t/p/w500/zdw7WZL4j1lEJGvvsC5dsvzHgZw.jpg" },
  { id: 35, title: "Wonder Woman", release_date: 2017, url: "https://image.tmdb.org/t/p/w500/imekS7f1OuHyUP2LAiTEM0zBzUz.jpg" },
  { id: 36, title: "Deadpool", release_date: 2016, url: "https://image.tmdb.org/t/p/w500/fSRb7vyIP8rQpL0I47P3qUsEKX3.jpg" },
  { id: 37, title: "Logan", release_date: 2017, url: "https://image.tmdb.org/t/p/w500/fnbjcRDYn6YviCcePDnGdyAkYsB.jpg" },
  { id: 38, title: "The Wolverine", release_date: 2013, url: "https://image.tmdb.org/t/p/w500/7iI6EECYt7KkIp2M9EtkhDqS7Ry.jpg" },
  { id: 39, title: "X-Men: Days of Future Past", release_date: 2014, url: "https://image.tmdb.org/t/p/w500/gsjtg7mqqx8ujd0v8BS4B2hdFk4.jpg" },
  { id: 40, title: "Venom", release_date: 2018, url: "https://image.tmdb.org/t/p/w500/2uNW4WbgBXL25BAbXGLnLqX71Sw.jpg" },
  { id: 41, title: "Godzilla vs. Kong", release_date: 2021, url: "https://image.tmdb.org/t/p/w500/pgqgaUx1cJb5oZQQ5v0tNARCeBp.jpg" },
  { id: 42, title: "Godzilla Minus One", release_date: 2023, url: "https://image.tmdb.org/t/p/w500/hkxxMIGaiCTmrEArK7J56JTKUlB.jpg" },
  { id: 43, title: "The Meg 2: The Trench", release_date: 2023, url: "https://image.tmdb.org/t/p/w500/f1vdJ4E4vTt5z0wD3sF0Apffp7H.jpg" },
  { id: 44, title: "Pacific Rim", release_date: 2013, url: "https://image.tmdb.org/t/p/w500/sCJEwEShZvruTpQ2a4yiX3Q9EyZ.jpg" },
  { id: 45, title: "Transformers: Rise of the Beasts", release_date: 2023, url: "https://image.tmdb.org/t/p/w500/gPbM0MK8CP8A174rmUwGsADNYKD.jpg" },
  { id: 46, title: "Transformers", release_date: 2007, url: "https://image.tmdb.org/t/p/w500/giXCOfoGxU4VwPcT8IytTZz4cCL.jpg" },
  { id: 47, title: "Bumblebee", release_date: 2018, url: "https://image.tmdb.org/t/p/w500/fw02ONlDhrYjTSZV8XO6hhU3ds3.jpg" },
  { id: 48, title: "Shazam!", release_date: 2019, url: "https://image.tmdb.org/t/p/w500/xnopI5Xtky18MPhK40cZAGAOVeV.jpg" },
  { id: 49, title: "Man of Steel", release_date: 2013, url: "https://image.tmdb.org/t/p/w500/wKQz7zA8TgIhI1HO9kZsbtTXDQK.jpg" },
  { id: 50, title: "Justice League", release_date: 2017, url: "https://image.tmdb.org/t/p/w500/eifGNCSDuxJeS1loAXil5bIGgvC.jpg" },
];


  const [searchQuery, setSearchQuery] = useState("");

  // ฟิลเตอร์ข้อมูลตามข้อความค้นหา
  const filteredMovies = movies.filter((movie) =>{
   return   movie.title.toLowerCase().startsWith(searchQuery.toLowerCase())
  }
  );

  return (
    <div className="home">
      <form
        className="search-form"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      <div className="movies-grid">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))
        ) : (
          <p>No movies found.</p>
        )}
      </div>
    </div>
  );
};

export default HomePage;
