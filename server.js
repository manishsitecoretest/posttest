const express = require("express");
const app = express();

app.use(express.json());

app.post("/product", (req, res) => {
  const { PRODUCTID } = req.body;

  if (PRODUCTID === "123") {
    return res.json({ NAME: "Sample Product A" });
  } else if (PRODUCTID === "456") {
    return res.json({ NAME: "Sample Product B" });
  } else {
    return res.status(404).json({ error: "Product not found" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));
