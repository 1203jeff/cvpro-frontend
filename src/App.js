import { useState } from "react";

export default function App() {
  const [data, setData] = useState({
    name: "",
    title: "",
    about: ""
  });

  const buy = (type, price) => {
    const msg = `Olá, quero comprar o CV ${type} por ${price} Kz`;

    window.open(
      `https://wa.me/244952982886?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  };

  return (
    <div style={{ fontFamily: "Arial", padding: 20, maxWidth: 800, margin: "auto" }}>
      
      {/* HEADER */}
      <h1 style={{ color: "#2563eb" }}>CVPro</h1>
      <p style={{ fontSize: 18 }}>
        Cria o teu CV profissional e aumenta as tuas chances de emprego
      </p>

      {/* FORM */}
      <div style={{ marginTop: 20 }}>
        <input
          placeholder="Nome"
          style={{ width: "100%", padding: 10, marginBottom: 10 }}
          onChange={(e) => setData({ ...data, name: e.target.value })}
        />

        <input
          placeholder="Profissão"
          style={{ width: "100%", padding: 10, marginBottom: 10 }}
          onChange={(e) => setData({ ...data, title: e.target.value })}
        />

        <textarea
          placeholder="Fala sobre ti"
          style={{ width: "100%", padding: 10 }}
          onChange={(e) => setData({ ...data, about: e.target.value })}
        />
      </div>

      {/* PREVIEW */}
      <div style={{
        marginTop: 30,
        border: "1px solid #ddd",
        padding: 20,
        borderRadius: 10,
        background: "#fff"
      }}>
        <h2>{data.name || "Seu nome"}</h2>
        <p style={{ color: "#2563eb" }}>{data.title || "Sua profissão"}</p>
        <p>{data.about || "Descrição sobre você..."}</p>
      </div>

      {/* PREÇOS */}
      <h2 style={{ marginTop: 40 }}>Escolhe o teu CV</h2>

      <div style={{ display: "grid", gap: 10 }}>
        
        <button onClick={() => buy("Normal", 1000)}>
          CV Normal — 1000 Kz
        </button>

        <button onClick={() => buy("English", 1500)}>
          CV English — 1500 Kz
        </button>

        <button onClick={() => buy("Europass", 2000)}>
          CV Europass — 2000 Kz
        </button>

      </div>

    </div>
  );
}