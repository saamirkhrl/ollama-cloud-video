import { useState } from "react";

export default function App() {
  const models = [
    "gpt-oss:120b-cloud",
    "gpt-oss:120b-cloud",
    "gemini-3-flash-preview:cloud",
    "deepseek-v3.1:671b-cloud",
  ];

  const [model, setModel] = useState(models[0]);
  const [text, setText] = useState("");
  const [response, setResponse] = useState("");

  const send = async () => {
    const res = await fetch("http://localhost:8080/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model, text }),
    });

    const data = await res.json();
    setResponse(data.message?.content || "");
  };

  return (
    <>
      <div>{response}</div>
      <select value={model} onChange={(e) => setModel(e.target.value)}>
        {models.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>

      <input value={text} onChange={(e) => setText(e.target.value)} />

      <button onClick={send}>Send</button>
    </>
  );
}
