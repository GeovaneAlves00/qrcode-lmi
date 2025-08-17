import React, { useState } from "react";

function App() {
  const email = "abel.francisco@lmi.pt"; // <-- troque pelo email da loja
  const [msg, setMsg] = useState("");

  const copyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        // Fallback se não houver suporte ao Clipboard API
        const textarea = document.createElement("textarea");
        textarea.value = email;
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setMsg("Email copiado!");
    } catch (err) {
      console.error(err);
      setMsg("Não foi possível copiar. Toque e selecione o email.");
    } finally {
      setTimeout(() => setMsg(""), 2000);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.email}>{email}</h1>

      <button onClick={copyEmail} style={styles.button} aria-label="Copiar email">
        Copiar
      </button>

      {msg && <div style={styles.toast}>{msg}</div>}
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    width: "100vw",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
    fontFamily: "Arial, sans-serif",
    padding: "16px",
    boxSizing: "border-box",
  },
  email: {
    fontSize: "2rem",
    color: "#333",
    wordBreak: "break-all",
    textAlign: "center",
  },
  button: {
    padding: "15px 25px",
    fontSize: "1rem",
    borderRadius: "10px",
    border: "1px solid #ddd",
    cursor: "pointer",
    background: "#ffffff",
  },
  toast: {
    fontSize: "0.95rem",
    color: "#333",
  },
};

export default App;
