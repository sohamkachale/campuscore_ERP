import express from "express";
import db from "../db.js";
import sendUpdateMail from "../service/updateEmailService.js";

const router = express.Router();

// ============================
// Fee Structure
// ============================

const feeStructure = {
    5: 20000,
    6: 22000,
    7: 24000,
    8: 25000,
    9: 25400,
    10: 27000
};

// ============================
// Show Students
// ============================

router.get("/", (req, res) => {

    db.query("SELECT * FROM student", (err, result) => {

        if (err) return res.send(err);

        let output = `
<!DOCTYPE html>

<html>

<head>

<title>Edit Students</title>

<style>

body{
font-family:Arial;
background:#eef4ff;
padding:30px;
}

h2{
text-align:center;
margin-bottom:25px;
}

table{
width:100%;
border-collapse:collapse;
background:white;
box-shadow:0 5px 15px rgba(0,0,0,.15);
}

th{
background:#4F46E5;
color:white;
padding:15px;
}

td{
padding:15px;
text-align:center;
border-bottom:1px solid #ddd;
}

button{
background:#4F46E5;
color:white;
padding:10px 20px;
border:none;
border-radius:8px;
cursor:pointer;
}

button:hover{
background:#3730A3;
}

</style>

</head>

<body>

<h2>Edit Student</h2>

<table>

<tr>

<th>ID</th>
<th>Name</th>
<th>Email</th>
<th>Parent Mobile</th>
<th>Standard</th>
<th>Division</th>
<th>Fees</th>
<th>Status</th>
<th>Action</th>

</tr>
`;

        result.forEach(student => {

            output += `

<tr>

<td>${student.id}</td>

<td>${student.name}</td>

<td>${student.email}</td>

<td>${student.parent_mobile}</td>

<td>${student.stds}</td>

<td>${student.divs}</td>

<td>₹ ${Number(student.fees).toLocaleString("en-IN")}</td>

<td>${student.status}</td>

<td>

<a href="/edit/${student.id}">
<button>Edit</button>
</a>

</td>

</tr>

`;

        });

        output += `

</table>

</body>

</html>

`;

        res.send(output);

    });

});

// ============================
// Edit Form
// ============================

router.get("/:id", (req, res) => {

    db.query(
        "SELECT * FROM student WHERE id=?",
        [req.params.id],
        (err, result) => {

            if (err) return res.send(err);

            const s = result[0];

            res.send(`

<!DOCTYPE html>

<html>

<head>

<title>Edit Student</title>

<style>

body{
font-family:Arial;
background:#eef4ff;
padding:40px;
}

form{
max-width:500px;
margin:auto;
background:white;
padding:30px;
border-radius:10px;
box-shadow:0 5px 15px rgba(0,0,0,.15);
}

input,select{
width:100%;
padding:12px;
margin:8px 0 20px;
font-size:15px;
}

button{
width:100%;
padding:15px;
background:#4F46E5;
color:white;
border:none;
font-size:16px;
cursor:pointer;
}

</style>

</head>

<body>

<form method="POST">

<h2>Edit Student</h2>

<label>Name</label>

<input
type="text"
name="name"
value="${s.name}"
required>

<label>Email</label>

<input
type="email"
name="email"
value="${s.email}"
required>

<label>Parent Mobile</label>

<input
type="tel"
name="parent_mobile"
value="${s.parent_mobile}"
maxlength="10"
required>

<label>Standard</label>

<select name="standard">

<option value="5" ${s.stds==5?"selected":""}>5th</option>
<option value="6" ${s.stds==6?"selected":""}>6th</option>
<option value="7" ${s.stds==7?"selected":""}>7th</option>
<option value="8" ${s.stds==8?"selected":""}>8th</option>
<option value="9" ${s.stds==9?"selected":""}>9th</option>
<option value="10" ${s.stds==10?"selected":""}>10th</option>

</select>

<label>Division</label>

<select name="divs">

<option ${s.divs=="A"?"selected":""}>A</option>
<option ${s.divs=="B"?"selected":""}>B</option>
<option ${s.divs=="C"?"selected":""}>C</option>
<option ${s.divs=="D"?"selected":""}>D</option>

</select>

<label>Status</label>

<select name="status">

<option ${s.status=="Pending"?"selected":""}>Pending</option>
<option ${s.status=="Partial"?"selected":""}>Partial</option>
<option ${s.status=="Paid"?"selected":""}>Paid</option>

</select>

<button>
Update Student
</button>

</form>

</body>

</html>

`);

        }

    );

});

// ============================
// Update Student
// ============================

// ============================
// Update Student
// ============================

router.post("/:id", (req, res) => {

    db.query(
        "SELECT * FROM student WHERE id=?",
        [req.params.id],
        async (err, oldResult) => {

            if (err) return res.send(err);

            const oldStudent = oldResult[0];

            const {
                name,
                email,
                parent_mobile,
                standard,
                divs,
                status
            } = req.body;

            const fees = feeStructure[standard];
            const first_i = fees / 2;
            const sec_i = fees / 2;
            const balance = fees;

            const changes = [];

            if (oldStudent.name !== name) {
                changes.push({
                    field: "Student Name",
                    old: oldStudent.name,
                    new: name
                });
            }

            if (oldStudent.email !== email) {
                changes.push({
                    field: "Email",
                    old: oldStudent.email,
                    new: email
                });
            }

            if (oldStudent.parent_mobile !== parent_mobile) {
                changes.push({
                    field: "Parent Mobile",
                    old: oldStudent.parent_mobile,
                    new: parent_mobile
                });
            }

            if (oldStudent.stds != standard) {
                changes.push({
                    field: "Standard",
                    old: oldStudent.stds,
                    new: standard
                });
            }

            if (oldStudent.divs !== divs) {
                changes.push({
                    field: "Division",
                    old: oldStudent.divs,
                    new: divs
                });
            }

            if (oldStudent.status !== status) {
                changes.push({
                    field: "Fee Status",
                    old: oldStudent.status,
                    new: status
                });
            }

            if (Number(oldStudent.fees) !== Number(fees)) {
                changes.push({
                    field: "Total Fees",
                    old: oldStudent.fees,
                    new: fees
                });
            }

            db.query(

                `UPDATE student
                 SET
                    name=?,
                    email=?,
                    parent_mobile=?,
                    stds=?,
                    divs=?,
                    fees=?,
                    first_i=?,
                    sec_i=?,
                    balance=?,
                    status=?
                 WHERE id=?`,

                [
                    name,
                    email,
                    parent_mobile,
                    standard,
                    divs,
                    fees,
                    first_i,
                    sec_i,
                    balance,
                    status,
                    req.params.id
                ],

                async (err) => {

                    if (err) return res.send(err);

                    try {

                        if (changes.length > 0) {

                            await sendUpdateMail({

                                parentEmail: email,

                                studentName: name,

                                changes

                            });

                            console.log("Update Email Sent");

                        }

                    } catch (mailErr) {

                        console.log(mailErr);

                    }

                    res.redirect("/edit");

                }

            );

        }

    );

});
export default router;