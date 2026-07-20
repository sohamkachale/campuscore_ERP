import express from "express";
import db from "../db.js";

const router = express.Router();

router.get("/", (req, res) => {

    db.query(
        "SELECT COUNT(*) AS totalStudents FROM student",
        (err, studentResult) => {

            if (err) return res.status(500).json(err);

            db.query(
                "SELECT SUM(fees) AS totalFees FROM student",
                (err, feeResult) => {

                    if (err) return res.status(500).json(err);

                    db.query(
                        "SELECT COUNT(DISTINCT divs) AS totalDivisions FROM student",
                        (err, divResult) => {

                            if (err) return res.status(500).json(err);

                            db.query(
                                "SELECT divs, COUNT(*) AS total FROM student GROUP BY divs",
                                (err, chartResult) => {

                                    if (err) return res.status(500).json(err);

                                    db.query(
                                        "SELECT COUNT(*) AS pending FROM student WHERE status='Pending'",
                                        (err, pendingResult) => {

                                            if (err) return res.status(500).json(err);

                                            db.query(
                                                "SELECT COUNT(*) AS paid FROM student WHERE status='Paid'",
                                                (err, paidResult) => {

                                                    if (err) return res.status(500).json(err);

                                                    db.query(
    "SELECT SUM(sec_i) AS pendingBalance FROM student",
    (err, balanceResult) => {

        if(err) return res.status(500).json(err);


                                                    res.json({

                                                        totalStudents:
                                                            studentResult[0].totalStudents,

                                                        totalFees:
                                                            feeResult[0].totalFees || 0,

                                                        totalDivisions:
                                                            divResult[0].totalDivisions,

                                                        pendingFees:
                                                            pendingResult[0].pending,

                                                        paidStudents:
                                                            paidResult[0].paid,

                                                               pendingBalance:
            balanceResult[0].pendingBalance || 0,


                                                        chartData:
                                                            chartResult

                                                                });
                                                    });

                                                });


                                        });

                                });

                        });

                });

        });

});


export default router;