const express = require("express");
const app = express();

app.use(express.json());

const movies = [
  { id: 1, title: "Superman" },
  { id: 2, title: "Batman" }
];


app.get("/api/movies", (req, res) => {
  res.send(movies);
});

app.post("/api/movies", (req, res) => {
  const movie = {
    id: movies.length + 1,
    title: req.body.title
  };
  movies.push(movie);
  res.send(movie);
});

app.listen(5000, () => {
  console.log("Server is running on http://localhost:5000");
});
