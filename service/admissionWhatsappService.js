import client from "./whatsappService.js";

async function sendAdmissionWhatsapp(student) {

    try {

        const number = `91${student.parent_mobile}@c.us`;

        const message = `
🏫 *CampusCore ERP*

Dear Parent,

Congratulations! 🎉

Your child's admission has been successfully confirmed.

━━━━━━━━━━━━━━━━━━━━

👤 Student : ${student.name}

🏫 Standard : ${student.standard}

📚 Division : ${student.divs}

💰 Total Fees : ₹${student.fees}

📌 Status : ${student.status}

━━━━━━━━━━━━━━━━━━━━

Thank you for choosing CampusCore School.

Regards,
CampusCore ERP
`;

        await client.sendMessage(number, message);

        console.log("WhatsApp Message Sent");

    } catch (err) {

        console.log("WhatsApp Error");

        console.log(err);

    }

}

export default sendAdmissionWhatsapp;