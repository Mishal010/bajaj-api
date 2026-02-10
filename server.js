import express from "express";
import dotenv from "dotenv";
import bfhlRoutes from "./routes/bfhlRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: process.env.CHITKARA_EMAIL,
  });
});

app.use("/bfhl", bfhlRoutes);

app.listen(PORT, () => {
  console.log(`Server up and running on port:${PORT}`);
});
