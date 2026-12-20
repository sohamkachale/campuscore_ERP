import express from "express";
import db from "../db.js";

const router = express.Router();

router.get("/", (req, res) => {

    const name = req.query.name || "";

    db.query(
        "SELECT * FROM student WHERE name LIKE ?",
        ['%' + name + '%'],
        (err, result) => {

            if (err) {
                return res.send(err);
            }

            res.send(result);

        }
    );

});

export default router;