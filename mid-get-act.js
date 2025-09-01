    const express = require("express");
    const app = express();

    // Array for GET Method (Figure 7)
    const movies = [
    { id: 1, title: "Superman" },
    { id: 2, title: "Thor" },
    { id: 3, title: "Iron Man" }
    ];

    // GET all movies (Figure 8)
    app.get("/api/movies", (req, res) => {
    res.send(movies);
    });

    // GET movie by id (Figure 9)
    app.get("/api/movies/:id", (req, res) => {
    const movie = movies.find(h => h.id === parseInt(req.params.id));
    if (!movie) return res.status(404).send("The movie with the given ID was not found.");
    res.send(movie);
    });

    // Start server on port 4000
    app.listen(4000, () => {
    console.log("Server is running on http://localhost:4000");
    });
