import React, { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "./Firebase.js";

export default function AddLyric() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState(""); // 👈 novo campo
  const [lyrics, setLyrics] = useState("");
  const [rhythm, setRhythm] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !author || !lyrics || !rhythm)
      return alert("Preencha todos os campos!");

    try {
      await addDoc(collection(db, "lyrics"), {
        title,
        author, // 👈 salva o autor no banco
        lyrics,
        rhythm,
        ratings: [],
        createdAt: serverTimestamp(),
      });
      setTitle("");
      setAuthor("");
      setLyrics("");
      setRhythm("");
      alert("🎶 Letra adicionada com sucesso!");
    } catch (error) {
      console.error("Erro ao adicionar letra:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        placeholder="Título da música"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={styles.input}
      />
      <input
        type="text"
        placeholder="Autor da música"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        style={styles.input}
      />
      <textarea
        placeholder="Letra da música"
        value={lyrics}
        onChange={(e) => setLyrics(e.target.value)}
        style={styles.textarea}
      />
      <input
        type="text"
        placeholder="Link do YouTube (ritmo)"
        value={rhythm}
        onChange={(e) => setRhythm(e.target.value)}
        style={styles.input}
      />
      <button type="submit" style={styles.button}>
        Enviar Letra
      </button>
    </form>
  );
}

const styles = {
  form: { display: "flex", flexDirection: "column", gap: "10px", width: "400px", margin: "auto" },
  input: { padding: "10px", fontSize: "16px" },
  textarea: { padding: "10px", fontSize: "16px", height: "100px" },
  button: { padding: "10px", background: "#333", color: "white", border: "none", cursor: "pointer" },
};
