import { Router } from "express";

const movieRoute =Router();



movieRoute.get("/", (req, res) => {
  res.send("Hello World!");
});

movieRoute.get("/api/movies", (req, res) => {
  const movies = [
    {
      title: "avatar",
      director: "James Cameron",
    },
    {
      title: "Intersteller",
      director: "XYZ",
    },
  ];
  res.json(movies);
});

movieRoute.post("/api/movies", (req, res, next) => {
  const movie = req.body;
  if (!movie.title) {
    return next(new Error("Provide title"));
  }

  res.status(201).json({ message: "dodano film", ...movie });
});

export default movieRoute;
