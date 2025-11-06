import React, { useState } from "react";
import AddLyric from "./AddLyric";
import LyricsList from "./LyricsList";

function App() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>🎵 Canções da Torcida</h1>

        {!showForm ? (
          <>
            <LyricsList />
            <button
              style={styles.button}
              onMouseEnter={(e) => (e.target.style.background = "#000")}
              onMouseLeave={(e) => (e.target.style.background = "#222")}
              onClick={() => setShowForm(true)}
            >
              Colocar minha música
            </button>
          </>
        ) : (
          <>
            <AddLyric />
            <button
              style={styles.buttonBack}
              onMouseEnter={(e) => (e.target.style.background = "#999")}
              onMouseLeave={(e) => (e.target.style.background = "#666")}
              onClick={() => setShowForm(false)}
            >
              Voltar para as músicas
            </button>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #fff 0%, #e6e6e6 100%)",
    color: "#111",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Poppins', sans-serif",
  },
  container: {
    width: "90%",
    maxWidth: "700px",
    background: "#fff",
    boxShadow: "0 4px 25px rgba(0,0,0,0.1)",
    borderRadius: "16px",
    padding: "40px",
    textAlign: "center",
  },
  title: {
    fontSize: "2.2rem",
    fontWeight: "700",
    marginBottom: "30px",
    color: "#111",
    borderBottom: "2px solid #000",
    display: "inline-block",
    paddingBottom: "10px",
  },
  button: {
    marginTop: "25px",
    padding: "12px 24px",
    backgroundColor: "#222",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "600",
    transition: "all 0.2s ease-in-out",
  },
  buttonBack: {
    marginTop: "25px",
    padding: "12px 24px",
    backgroundColor: "#666",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "600",
    transition: "all 0.2s ease-in-out",
  },
};

export default App;
