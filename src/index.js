const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  return res.json({
    message: "hello world",
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Application is running on http://localhost:${PORT}`);
});
