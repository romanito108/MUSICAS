import React, { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy, doc, updateDoc, onSnapshot } from "firebase/firestore";
import { db } from "./Firebase";


export default function LyricsList() {
  const [lyrics, setLyrics] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "lyrics"), (snapshot) => {
      setLyrics(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, []);

  const handleRating = async (id, newRating) => {
    const lyricRef = doc(db, "lyrics", id);
    const lyric = lyrics.find((l) => l.id === id);
    const updatedRatings = [...(lyric.ratings || []), newRating];
    await updateDoc(lyricRef, { ratings: updatedRatings });
  };

  return (
    <div className="lyrics-list">
      <h2>🏁 Letras enviadas pela torcida</h2>
      {lyrics.map((lyric) => {
        const avg =
          lyric.ratings?.length > 0
            ? (lyric.ratings.reduce((a, b) => a + b, 0) / lyric.ratings.length).toFixed(1)
            : "Sem notas";

        return (
          <div key={lyric.id} className="lyric-card">
            <h3>{lyric.title}</h3>
            <p className="lyrics-text">{lyric.lyrics}</p>
            <a href={lyric.rhythm} target="_blank" rel="noreferrer" className="yt-link">
              🎧 Ver ritmo no YouTube
            </a>
            <p className="rating">⭐ Média: {avg}</p>

            <div className="stars">
              {[1, 2, 3, 4, 5].map((num) => (
                <span
                  key={num}
                  className="star"
                  onClick={() => handleRating(lyric.id, num)}
                >
                  ★
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}