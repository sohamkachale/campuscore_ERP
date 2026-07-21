import pkg from "whatsapp-web.js";
import qrcode from "qrcode-terminal";

const { Client, LocalAuth } = pkg;

console.log("WhatsApp Service Started");

const client = new Client({

    authStrategy: new LocalAuth()

});

client.on("qr", (qr) => {

    console.log("QR RECEIVED");

    qrcode.generate(qr, {
        small: true
    });

});

client.on("ready", () => {

    console.log("WhatsApp Connected");

});

client.on("authenticated", () => {

    console.log("Authenticated");

});

client.on("auth_failure", (msg) => {

    console.log("Authentication Failed");

    console.log(msg);

});

client.on("loading_screen", (percent, message) => {

    console.log(percent, message);

});

client.on("disconnected", (reason) => {

    console.log("Disconnected");

    console.log(reason);

});

client.initialize();
export default async function sendWhatsAppMessage({

    studentName,
    parentMobile,
    standard,
    division,
    fees

}) {

    const number = `91${parentMobile}@c.us`;

    const message = `
🎉 CampusCore ERP

Dear Parent,

Your child's admission has been confirmed.

👨‍🎓 Student : ${studentName}
🏫 Standard : ${standard}
📘 Division : ${division}
💰 Fees : ₹${fees}

Thank you for choosing our school.

Regards,
CampusCore ERP
`;

    await client.sendMessage(number, message);

}