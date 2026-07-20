import express from "express";
import db from "../db.js";
import path from "path";
import { fileURLToPath } from "url";

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Add Student Page

router.get("/add", (req, res) => {
    res.sendFile(path.join(__dirname, "../pages/addStudent.html"));
});

// View Students

router.get("/view", (req, res) => {

    db.query("SELECT * FROM student", (err, result) => {

        if (err) {
            return res.send(err);
        }

        let output = `
<!DOCTYPE html>
<html lang="en">

<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>View Students</title>

<style>

*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:Arial, Helvetica, sans-serif;
}

body{
    background:#f4f6f9;
    padding:40px;
}

.container{
    max-width:1500px;
    width:100%;
    margin:auto;
}

h1{
    text-align:center;
    color:#2c3e50;
    margin-bottom:30px;
}

table{
    width:100%;
    border-collapse:collapse;
    background:white;
    border-radius:10px;
    overflow:hidden;
    box-shadow:0 5px 15px rgba(0,0,0,.15);
}

th{
    background:#3498db;
    color:white;
   padding:12px 10px;
    font-size:16px;
}

td{
      padding:12px 10px;
    text-align:center;
    border-bottom:1px solid #ddd;
}

tr:nth-child(even){
    background:#f8f9fa;
}

tr:hover{
    background:#ecf5ff;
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

table{
    width:100%;
    border-collapse:collapse;
    background:white;
    border-radius:10px;
    overflow:hidden;
    box-shadow:0 5px 15px rgba(0,0,0,.15);
    white-space: nowrap;
}

td,th{
    white-space: nowrap;
}

.table-wrapper{
    overflow-x:auto;
}
    .email{

color:#2563eb;
font-weight:600;

}
.mobile{

font-weight:600;

}
</style>

</head>

<body>

<div class="container">

<h1>Student List</h1>
<div style="
display:grid;
grid-template-columns:repeat(4,1fr);
gap:20px;
margin-bottom:25px;
">

<div style="
background:white;
padding:20px;
border-radius:12px;
box-shadow:0 5px 15px rgba(0,0,0,.1);
">
<h3>Total Students</h3>
<h1>${result.length}</h1>
</div>

<div style="
background:white;
padding:20px;
border-radius:12px;
box-shadow:0 5px 15px rgba(0,0,0,.1);
">
<h3>Pending</h3>
<h1>${result.filter(s=>s.status==="Pending").length}</h1>
</div>

<div style="
background:white;
padding:20px;
border-radius:12px;
box-shadow:0 5px 15px rgba(0,0,0,.1);
">
<h3>Partial</h3>
<h1>${result.filter(s=>s.status==="Partial").length}</h1>
</div>

<div style="
background:white;
padding:20px;
border-radius:12px;
box-shadow:0 5px 15px rgba(0,0,0,.1);
">
<h3>Paid</h3>
<h1>${result.filter(s=>s.status==="Paid").length}</h1>
</div>

</div>
<div style="margin:20px 0;">
<input
id="search"
type="text"
placeholder="Search Student..."
style="
width:350px;
padding:12px;
border:1px solid #ccc;
border-radius:8px;
font-size:15px;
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

</tr>
`;
let badgeColor = "";

        result.forEach((student) => {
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

<td class="email">${student.email}</td>

<td class="mobile">${student.parent_mobile}</td>

<td>${student.stds}</td>

<td>${student.divs}</td>

<td><strong>₹ ${Number(student.fees).toLocaleString("en-IN")}</strong></td>

<td>₹ ${Number(student.first_i).toLocaleString("en-IN")}</td>

<td>₹ ${Number(student.sec_i).toLocaleString("en-IN")}</td>

<td>${new Date(student.f_date).toLocaleDateString("en-IN")}</td>

<td>${new Date(student.s_date).toLocaleDateString("en-IN")}</td>

<td>${badge}</td>

<td><strong>₹ ${Number(student.balance).toLocaleString("en-IN")}</strong></td>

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

document.querySelectorAll("table tr").forEach((row,index)=>{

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

export default router;