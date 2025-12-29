const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const api_key = "1a2d9498cea840299bf01848c1236121.RTa4YfQO-qaQhi1fi3tPY1PT";

app.post("/chat", async (req, res) => {
  const { model, text } = req.body;

  const response = await fetch("https://ollama.com/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${api_key}`,
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "user", content: text }],
      stream: false,
    }),
  });

  const data = await response.json();
  res.json(data);
});

app.listen(8080, () => {
  console.log("server started on port 8080");
});
