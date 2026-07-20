import express from "express";
import db from "../db.js";
import sendAdmissionMail from "../service/emailService.js";


const router = express.Router();

router.post("/", (req, res) => {

    const {

        name,
        email,
        standard,
        divs,
        parent_mobile,
        fees,
        firstInstallment,
        secondInstallment,
        firstDate,
        secondDate,
        status,
        balance

    } = req.body;

    const sql = `

    INSERT INTO student
    (

    name,
    email,
    stds,
    divs,
    parent_mobile,
    fees,
    first_i,
    sec_i,
    f_date,
    s_date,
    status,
    balance

    )

    VALUES (?,?,?,?,?,?,?,?,?,?,?,?)

    `;

    db.query(

        sql,

        [

            name,
            email,
            standard,
            divs,
            parent_mobile,
            fees,
            firstInstallment,
            secondInstallment,
            firstDate,
            secondDate,
            status,
            balance

        ],

        async (err) => {

            if (err) {

                console.log(err);
                return res.send(err);

            }

            // ===========================
            // Send Confirmation Email
            // ===========================

            try {

                await sendAdmissionMail({

                    studentName: name,
                    parentEmail: email,
                    standard,
                    division: divs,
                    fees

                });

                console.log("Admission Email Sent Successfully");

            }

            catch (mailError) {

                console.log("Email Error:", mailError);

            }

            res.redirect("/student/view");

        }

    );

});

export default router;