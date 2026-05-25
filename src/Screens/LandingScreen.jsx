import React from "react";

export default function LandingScreen({ iniciarPedido }) {
  return (
    <div style={styles.wrapper}>
      {/* 1. O VÍDEO DE FUNDO (Lendo da pasta public) */}
      <video
        autoPlay
        muted
        loop
        playsInline
        style={styles.videoBackground}
      >
        <source src="/meu video.mp4" type="video/mp4" />
        Seu navegador não suporta vídeos.
      </video>

      {/* 2. A INTERFACE DA JG LANCHES */}
      <div style={styles.container} onClick={iniciarPedido}>
        <div style={styles.overlay}>
          
          <header style={styles.header}>
            <div style={styles.logo}>
              <span style={{ color: "#fff" }}>JG</span>
              <span style={{ color: "#ffcc00" }}> LANCHES</span>
            </div>
          </header>

          <main style={styles.main}>
            <h2 style={styles.subtitulo}>BEM-VINDO(A)!</h2>
            <h1 style={styles.tituloPrincipal}>
              O MELHOR <span style={{ color: "#ffcc00" }}>BURGER</span> <br /> 
              DA REGIÃO
            </h1>
            
            <div style={styles.badge}>
              🔥 PRODUTOS FRESCOS TODOS OS DIAS
            </div>

            <div style={styles.pulsarContainer}>
              <button style={styles.btnStart}>
                TOQUE PARA COMEÇAR
              </button>
              <p style={styles.tapTexto}>Clique em qualquer lugar da tela</p>
            </div>
          </main>

          <footer style={styles.footer}>
            <p>ESTAMOS PREPARANDO ALGO ESPECIAL PARA VOCÊ</p>
          </footer>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    position: 'relative',
    height: "100vh",
    width: "100vw",
    overflow: "hidden",
    backgroundColor: "#000",
  },
  videoBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    zIndex: 1,
  },
  container: {
    position: 'relative',
    height: "100%",
    width: "100%",
    zIndex: 2,
    cursor: "pointer",
    fontFamily: 'sans-serif',
  },
  overlay: {
    height: "100%",
    width: "100%",
    background: "linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.8))",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "60px 20px",
  },
  header: { textAlign: "center" },
  logo: { fontSize: "3.5rem", fontWeight: "900", letterSpacing: "-2px" },
  main: { textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px" },
  subtitulo: { color: "#fff", fontSize: "1.5rem", fontWeight: "300", letterSpacing: "5px", margin: 0 },
  tituloPrincipal: { color: "#fff", fontSize: "5rem", fontWeight: "900", lineHeight: "1", margin: "10px 0" },
  badge: { 
    background: "rgba(255, 204, 0, 0.2)", 
    color: "#ffcc00", 
    padding: "8px 20px", 
    borderRadius: "50px", 
    fontSize: "0.9rem", 
    fontWeight: "bold", 
    border: "1px solid #ffcc00" 
  },
  pulsarContainer: { marginTop: "50px", display: "flex", flexDirection: "column", alignItems: "center", gap: "15px" },
  btnStart: { 
    background: "#ffcc00", 
    color: "#000", 
    padding: "25px 60px", 
    fontSize: "1.8rem", 
    fontWeight: "900", 
    border: "none", 
    borderRadius: "50px", 
    boxShadow: "0 0 30px rgba(255, 204, 0, 0.4)",
    cursor: "pointer" 
  },
  tapTexto: { color: "#fff", fontSize: "1rem", opacity: 0.6 },
  footer: { color: "#fff", fontSize: "0.8rem", letterSpacing: "2px", opacity: 0.4 }
};