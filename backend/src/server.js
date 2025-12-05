const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const isMutant = (dna) => {
  const N = dna.length;
  let sequences = 0;

  const check = (r, c, dr, dc) => {
    const letter = dna[r][c];
    for (let i = 1; i < 4; i++) {
      const nr = r + dr * i;
      const nc = c + dc * i;
      if (nr < 0 || nr >= N || nc < 0 || nc >= N) return false;
      if (dna[nr][nc] !== letter) return false;
    }
    return true;
  };

  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {

      if (c + 3 < N && check(r, c, 0, 1)) sequences++;           // Horizontal
      if (r + 3 < N && check(r, c, 1, 0)) sequences++;           // Vertical
      if (r + 3 < N && c + 3 < N && check(r, c, 1, 1)) sequences++; // Diagonal
      if (r + 3 < N && c - 3 >= 0 && check(r, c, 1, -1)) sequences++; // Anti-diagonal

      if (sequences > 1) return true;
    }
  }
  return false;
};

app.post("/api/isMutant", (req, res) => {
  console.log("BODY RECIBIDO:", req.body);

  const { dna } = req.body;

  if (!dna || !Array.isArray(dna) || dna.length === 0) {
    return res.status(400).json({ error: "Invalid DNA format" });
  }

  const mutant = isMutant(dna);
  return res.json({ isMutant: mutant });
});


app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});
