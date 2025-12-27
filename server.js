const express = require("express");
require("dotenv").config();

const app = express();
const PORT = 3000;

// serve frontend
app.use(express.static("public"));

app.get("/weather", async (req, res) => {
  const city = req.query.city;

  if (!city) {
    return res.status(400).json({ error: "City required" });
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${encodeURIComponent(
      city
    )}&appid=${process.env.OPENWEATHER_API_KEY}`;

    const response = await fetch(url); // ✅ native fetch
    const data = await response.json();

    res.status(response.status).json(data);
  } catch (error) {
    console.error("FETCH FAILED:", error);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
