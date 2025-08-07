import express from "express";
import dotenv from "dotenv";
//const database = require("./database"); /commonjs
import database from "./database.js"; // module
// on lance la lecture du env.
dotenv.config();

const app = express();

const serverPort = process.env.SERVEUR_PORT;

app.use(express.json()); //Attention ajouter quand on fait un post, put et delete

app.listen(serverPort, () => {
  console.info(`Server is running on http://localhost:${serverPort}`);
});


// GET /movies → tous les films

app.get("/movies", (req, res) => {
  database
    .query("select * from movies")
    .then(([movies]) => {
      res.json(movies);
    })
    .catch((error) => {
      // serait bien de l'enregistrer dans un fichier de log
      console.error(error);
      res.sendStatus(500);
    });
});

// GET /movies/:id → un film précis
app.get("/movies/:id", (req, res) => {
  const id = parseInt(req.params.id);

  database
    .query("select * from movies where id=?", [id])
    .then(([movies]) => {
      if (movies.length === 0) {
        res.sendStatus(404);
      } else {
        res.json(movies[0]);
      }
    })
    .catch((error) => {
      // serait bien de l'enregistrer dans un fichier de log
      console.error(error);
      res.sendStatus(500);
    });
});

// POST /movies → ajouter un film
app.post("/movies", (req, res) => {
  //console.log(req.body)
  const { title, director, release_year, rating, category_id } = req.body;
  // console.log(title,director,release_year,rating,category_id);
  database
    .query(
      "INSERT INTO movies (title, director, release_year, rating, category_id) VALUES (?,?,?,?,?)",
      [title, director, release_year, rating, category_id]
    )
    .then(([result]) => {
      res.status(201).json({
        message: "Ajouté",
        id: result.insertId,
        data: req.body, // Permet de retourner le tableau et vérifier les données qui ont été injectées
      });
    })
    .catch((err) => {
      console.error(err);
      res.sendStatus(500);
    });
});

// PUT /movies/:id → modifier un film
app.put("/movies/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { title } = req.body;
  database
    .query("UPDATE movies SET title = ? WHERE id = ?", [title, id])
    .then(([result]) => {
      if (result.affectedRows === 0) {
        res.sendStatus(404);
      } else {
        res.json({
          message: "Modifié",
        });
      }
    })
    .catch((err) => {
      console.error(err);
      res.sendStatus(500);
    });
});

// DELETE /movies/:id → supprimer un film
app.delete("/movies/:id", (req, res) => {
  const id = parseInt(req.params.id);
  database
    .query("DELETE FROM movies WHERE id = ?", [id])
    .then(([result]) => {
      if (result.affectedRows === 0) {
        res.sendStatus(404);
      } else {
        res.json({ message: `movie #${id} supprimé` });
      }
    })
    .catch((err) => {
      console.error(err);
      res.sendStatus(500);
    });
});

// GET /categories → liste des catégories
app.get("/categories", (req, res) => {
  database
    .query("select * from categories")
    .then(([categories]) => {
      res.json(categories);
    })
    .catch((error) => {
      // serait bien de l'enregistrer dans un fichier de log
      console.error(error);
      res.sendStatus(500);
    });
});
