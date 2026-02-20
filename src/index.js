import express from "express";
import movieRoute from "./routes/movies.routes.js";
const app = express();
const port = 3005;

app.use(express.json());
app.use((err, req, res, next) => {
  res.status(500).json({
    error: err.message,
  });
});

app.use("/", movieRoute)

app.use((err, req, res, next) => {
  res.status(500).json({
    error: err.message,
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
