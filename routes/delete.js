import express from "express";
import db from "../db.js";

const router = express.Router();

// =========================
// Show All Students
// =========================

router.get("/", (req, res) => {

    db.query("SELECT * FROM student", (err, result) => {

        if (err) return res.send(err);

        let output = `
<!DOCTYPE html>
<html lang="en">

<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>Delete Student</title>

<style>

*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:Arial, Helvetica, sans-serif;
}

body{
background:#eef4ff;
padding:30px;
}

.container{
max-width:1500px;
margin:auto;
}

h2{
text-align:center;
margin-bottom:25px;
color:#1e293b;
}

.table-wrapper{
overflow-x:auto;
}

table{
width:100%;
border-collapse:collapse;
background:white;
box-shadow:0 5px 15px rgba(0,0,0,.15);
white-space:nowrap;
border-radius:10px;
overflow:hidden;
}

th{
background:#4F46E5;
color:white;
padding:15px;
font-size:16px;
}

td{
padding:15px;
text-align:center;
border-bottom:1px solid #ddd;
}

tr:nth-child(even){
background:#f8f9fa;
}

tr:hover{
background:#eef2ff;
}

button{

background:#ef4444;
color:white;
padding:10px 22px;
border:none;
border-radius:8px;
cursor:pointer;
font-weight:700;
transition:.3s;
box-shadow:0 5px 12px rgba(239,68,68,.25);

}

button:hover{

background:#dc2626;
transform:translateY(-2px);

}

.pending{

background:#fff3cd;
color:#d97706;
padding:8px 15px;
border-radius:30px;
font-size:13px;
font-weight:700;

}

.partial{

background:#dbeafe;
color:#2563eb;
padding:8px 15px;
border-radius:30px;
font-size:13px;
font-weight:700;

}

.paid{

background:#dcfce7;
color:#16a34a;
padding:8px 15px;
border-radius:30px;
font-size:13px;
font-weight:700;

}

</style>

</head>

<body>

<div class="container">

<h2>Delete Student</h2>
<div style="margin:20px 0;">

<input
id="search"
type="text"
placeholder="Search Student..."
style="
width:350px;
padding:12px 16px;
border:1px solid #d1d5db;
border-radius:8px;
font-size:15px;
outline:none;
">

</div>

<div class="table-wrapper">

<table>

<tr>

<th>ID</th>
<th>Name</th>
<th>Email</th>
<th>Parent Mobile</th>
<th>Standard</th>
<th>Division</th>
<th>Total Fees</th>
<th>1st Installment</th>
<th>2nd Installment</th>
<th>1st Date</th>
<th>2nd Date</th>
<th>Status</th>
<th>Balance</th>
<th>Action</th>

</tr>
`;

        result.forEach(student => {

            let badge = "";

            if(student.status === "Pending"){

                badge = `<span class="pending">Pending</span>`;

            }
            else if(student.status === "Partial"){

                badge = `<span class="partial">Partial</span>`;

            }
            else{

                badge = `<span class="paid">Paid</span>`;

            }

            output += `

<tr>

<td>${student.id}</td>

<td><strong>${student.name}</strong></td>

<td style="color:#2563eb;font-weight:600;">
${student.email}
</td>

<td style="font-weight:600;">
${student.parent_mobile}
</td>

<td>${student.stds}</td>

<td>${student.divs}</td>

<td>₹ ${Number(student.fees).toLocaleString("en-IN")}</td>

<td>₹ ${Number(student.first_i).toLocaleString("en-IN")}</td>

<td>₹ ${Number(student.sec_i).toLocaleString("en-IN")}</td>

<td>${new Date(student.f_date).toLocaleDateString("en-IN")}</td>

<td>${new Date(student.s_date).toLocaleDateString("en-IN")}</td>

<td>${badge}</td>

<td>₹ ${Number(student.balance).toLocaleString("en-IN")}</td>

<td>

<a
href="/delete/${student.id}"
onclick="return confirm('Are you sure you want to delete this student?')">

<button>Delete</button>

</a>

</td>

</tr>

`;

        });

        output += `

</table>

</div>

</div>
<script>

const search=document.getElementById("search");

search.addEventListener("keyup",function(){

const value=this.value.toLowerCase();

const rows=document.querySelectorAll("table tr");

rows.forEach((row,index)=>{

if(index===0) return;

row.style.display=row.innerText.toLowerCase().includes(value)
?"":"none";

});

});

</script>
</body>

</html>
`;

        res.send(output);

    });

});

// =========================
// Delete Student
// =========================

router.get("/:id", (req, res) => {

    db.query(

        "DELETE FROM student WHERE id=?",

        [req.params.id],

        (err) => {

            if (err) return res.send(err);

            res.redirect("/delete");

        }

    );

});

export default router;