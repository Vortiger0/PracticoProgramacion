import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import productosRoutes from "./routes/productosRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use(productosRoutes);

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server en el puerto ${PORT}`);
});

