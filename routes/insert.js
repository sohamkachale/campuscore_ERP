import express from "express";
import db from "../db.js";
import sendAdmissionMail from "../service/emailService.js";
import sendWhatsAppMessage from "../service/whatsappService.js";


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
    // Send Admission Email
    // ===========================

    try {

        await sendAdmissionMail({

            studentName: name,
            parentEmail: email,
            standard,
            division: divs,
            fees

        });

        console.log("✅ Admission Email Sent");

    } catch (mailError) {

        console.log("❌ Email Error:", mailError);

    }

    // ===========================
    // Send WhatsApp Message
    // ===========================

    try {

        await sendWhatsAppMessage({

            studentName: name,
            parentMobile: parent_mobile,
            standard,
            division: divs,
            fees

        });

        console.log("✅ WhatsApp Message Sent");

    } catch (whatsappError) {

        console.log("❌ WhatsApp Error:", whatsappError);

    }

    res.redirect("/student/view");

}

    );

});

export default router;