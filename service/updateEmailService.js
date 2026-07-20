import transporter from "../config/mailConfig.js";

const sendUpdateMail = async ({ parentEmail, studentName, changes }) => {

    // If nothing changed, don't send an email
    if (!changes || changes.length === 0) {
        return;
    }

    // Generate table rows dynamically
    let rows = "";

    changes.forEach(change => {

        rows += `
        <tr>
            <td style="padding:12px;border:1px solid #ddd;">
                ${change.field}
            </td>

            <td style="padding:12px;border:1px solid #ddd;color:#dc2626;">
                ${change.old}
            </td>

            <td style="padding:12px;border:1px solid #ddd;color:#16a34a;">
                ${change.new}
            </td>
        </tr>
        `;

    });

    const mailOptions = {

        from: `"CampusCore ERP" <${process.env.EMAIL_USER}>`,

        to: parentEmail,

        subject: "Student Information Updated | CampusCore ERP",

        html: `

<div style="background:#f4f6fb;padding:40px;font-family:Arial,sans-serif;">

<div style="max-width:700px;margin:auto;background:white;border-radius:12px;overflow:hidden;box-shadow:0 5px 20px rgba(0,0,0,.15);">

<div style="background:#4F46E5;padding:30px;text-align:center;color:white;">

<h1 style="margin:0;">
CampusCore ERP
</h1>

<p style="margin-top:10px;">
Student Details Updated
</p>

</div>

<div style="padding:35px;">

<h2>Hello Parent,</h2>

<p>

This is to inform you that your child's profile has been updated in our school records.

</p>

<p>

<b>Student Name :</b> ${studentName}

</p>

<h3 style="margin-top:30px;color:#4F46E5;">
Updated Information
</h3>

<table style="width:100%;border-collapse:collapse;margin-top:15px;">

<tr style="background:#4F46E5;color:white;">

<th style="padding:12px;border:1px solid #ddd;">
Field
</th>

<th style="padding:12px;border:1px solid #ddd;">
Old Value
</th>

<th style="padding:12px;border:1px solid #ddd;">
New Value
</th>

</tr>

${rows}

</table>

<p style="margin-top:30px;">

If you did not request these changes, please contact the school administration immediately.

</p>

<p>

Thank you.

</p>

</div>

<div style="background:#eef2ff;padding:18px;text-align:center;color:#555;font-size:14px;">

© 2026 CampusCore ERP<br>

This is an automated email. Please do not reply.

</div>

</div>

</div>

`

    };

    await transporter.sendMail(mailOptions);

};

export default sendUpdateMail;