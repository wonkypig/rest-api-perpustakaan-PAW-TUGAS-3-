import "dotenv/config";
import app from "./app.js";
import { AppDataSource } from "./config/data-source.js";

const port = Number(process.env.PORT ?? 4000);

AppDataSource.initialize()
  .then(() => {
    console.log("Database terhubung");
    app.listen(port, () => console.log(`Server berjalan di http://localhost:${port}`));
  })
  .catch((err) => {
    console.error("Koneksi database gagal:", err);
    process.exit(1);
  });