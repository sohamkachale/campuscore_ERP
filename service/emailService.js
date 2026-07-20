import transporter from "../config/mailConfig.js";


const sendAdmissionMail = async (student) => {

    const mailOptions = {

        from: `"CampusCore ERP" <${process.env.EMAIL_USER}>`,

        to: student.parentEmail,

        subject: "🎉 Admission Confirmed - CampusCore School",

        html: `

<div style="font-family:Arial,sans-serif;background:#f4f7fb;padding:40px;">

<div style="max-width:650px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 5px 20px rgba(0,0,0,.15);">

<div style="background:#4F46E5;padding:30px;text-align:center;color:white;">

<h1 style="margin:0;">CampusCore School ERP</h1>

<p style="margin-top:10px;">
Admission Confirmation
</p>

</div>

<div style="padding:35px;">

<h2>Hello Parent,</h2>

<p>

We are delighted to inform you that your child's admission has been successfully confirmed.

</p>

<table style="width:100%;border-collapse:collapse;margin-top:25px;">

<tr>
<td style="padding:10px;"><b>Student Name</b></td>
<td>${student.studentName}</td>
</tr>

<tr style="background:#f8f8f8;">
<td style="padding:10px;"><b>Standard</b></td>
<td>${student.standard}</td>
</tr>

<tr>
<td style="padding:10px;"><b>Division</b></td>
<td>${student.division}</td>
</tr>

<tr style="background:#f8f8f8;">
<td style="padding:10px;"><b>Total Fees</b></td>
<td>₹ ${Number(student.fees).toLocaleString("en-IN")}</td>
</tr>

</table>

<p style="margin-top:30px;">

Thank you for choosing our school.

We look forward to providing the best education for your child.

</p>

</div>

<div style="background:#eef2ff;padding:18px;text-align:center;font-size:14px;color:#555;">

© 2026 CampusCore School ERP

</div>

</div>

</div>

`

    };

    await transporter.sendMail(mailOptions);

};

export default sendAdmissionMail;