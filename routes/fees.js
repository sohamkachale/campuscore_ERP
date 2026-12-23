import express from "express";
import db from "../db.js";

const router = express.Router();

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function formatCurrency(amount) {
    return `₹ ${Number(amount || 0).toLocaleString("en-IN")}`;
}

function formatDate(dateVal) {
    if (!dateVal) return "-";
    const d = new Date(dateVal);
    return Number.isNaN(d.getTime()) ? "-" : d.toLocaleDateString("en-IN");
}

function getStatusBadge(status) {
    if (status === "Paid") {
        return `<span class="badge-status paid">Paid</span>`;
    }
    if (status === "Partial") {
        return `<span class="badge-status partial">Partial</span>`;
    }
    return `<span class="badge-status pending">Pending</span>`;
}

// ============================
// Fee Collection Dashboard
// ============================

router.get("/", (req, res) => {
    db.query("SELECT * FROM student ORDER BY id DESC", (err, result) => {
        if (err) return res.status(500).send(err);

        const students = result || [];

        const totalFees = students.reduce((sum, s) => sum + (Number(s.fees) || 0), 0);
        const totalBalance = students.reduce((sum, s) => sum + (Number(s.balance) || 0), 0);
        const totalCollected = students.reduce(
            (sum, s) => sum + Math.max(0, (Number(s.fees) || 0) - (Number(s.balance) || 0)),
            0
        );
        const dueStudents = students.filter((s) => s.status !== "Paid").length;

        const successBanner = req.query.success
            ? `<div class="alert-success">✅ Fee payment recorded successfully.</div>`
            : "";

        let rowsHtml = "";

        if (students.length === 0) {
            rowsHtml = `
                <tr>
                    <td colspan="11" class="empty-state">
                        No students found. <a href="/student/add">Add a student</a> to manage fee collections.
                    </td>
                </tr>
            `;
        } else {
            students.forEach((student) => {
                const fees = Number(student.fees) || 0;
                const balance = Number(student.balance) || 0;
                const paid = Math.max(0, fees - balance);
                const isPaid = student.status === "Paid" || balance <= 0;

                rowsHtml += `
                    <tr data-status="${escapeHtml(student.status)}">
                        <td>${student.id}</td>
                        <td><strong>${escapeHtml(student.name)}</strong><br><small class="subtext">${escapeHtml(student.email)}</small></td>
                        <td>${escapeHtml(student.stds)}th - ${escapeHtml(student.divs)}</td>
                        <td>${escapeHtml(student.parent_mobile)}</td>
                        <td><strong>${formatCurrency(fees)}</strong></td>
                        <td>${formatCurrency(student.first_i)}<br><small class="subtext">${formatDate(student.f_date)}</small></td>
                        <td>${formatCurrency(student.sec_i)}<br><small class="subtext">${formatDate(student.s_date)}</small></td>
                        <td class="text-green"><strong>${formatCurrency(paid)}</strong></td>
                        <td class="text-red"><strong>${formatCurrency(balance)}</strong></td>
                        <td>${getStatusBadge(student.status)}</td>
                        <td>
                            ${
                                isPaid
                                    ? `<span class="done-pill">Completed</span>`
                                    : `<a href="/fees/collect/${student.id}"><button class="collect-btn">Collect Fee</button></a>`
                            }
                        </td>
                    </tr>
                `;
            });
        }

        res.send(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Fee Collection | CampusCore ERP</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
<style>
*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:'Inter',Arial,Helvetica,sans-serif;
}
body{
    background:#eef4ff;
    padding:30px;
    color:#1e293b;
}
.container{
    max-width:1500px;
    margin:auto;
}
.header{
    display:flex;
    justify-content:space-between;
    align-items:center;
    margin-bottom:30px;
    flex-wrap:wrap;
    gap:12px;
}
.header h1{
    font-size:34px;
    font-weight:700;
    color:#1d3557;
}
.header p{
    color:#64748b;
    margin-top:4px;
}
.alert-success{
    background:#dcfce7;
    color:#166534;
    border:1px solid #86efac;
    padding:14px 18px;
    border-radius:12px;
    margin-bottom:22px;
    font-weight:600;
}
.cards{
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(240px,1fr));
    gap:22px;
    margin-bottom:28px;
}
.card{
    background:#fff;
    border-radius:18px;
    padding:22px;
    box-shadow:0 12px 30px rgba(0,0,0,.08);
    position:relative;
    overflow:hidden;
    transition:.3s;
}
.card:hover{
    transform:translateY(-4px);
}
.card::before{
    content:'';
    position:absolute;
    top:0;
    left:0;
    height:6px;
    width:100%;
}
.card.indigo::before{background:#4F46E5;}
.card.green::before{background:#10B981;}
.card.red::before{background:#ef4444;}
.card.orange::before{background:#F59E0B;}
.card h3{
    font-size:15px;
    color:#64748b;
    margin-bottom:8px;
}
.card h2{
    font-size:30px;
    color:#1d3557;
    font-weight:700;
}
.controls{
    display:flex;
    justify-content:space-between;
    align-items:center;
    gap:15px;
    margin-bottom:20px;
    flex-wrap:wrap;
}
.controls input,
.controls select{
    padding:12px 16px;
    border:1px solid #d1d5db;
    border-radius:10px;
    font-size:15px;
    background:#fff;
    outline:none;
}
.controls input{
    width:340px;
    max-width:100%;
}
.controls input:focus,
.controls select:focus{
    border-color:#4F46E5;
    box-shadow:0 0 8px rgba(79,70,229,.18);
}
.table-wrapper{
    overflow-x:auto;
    background:#fff;
    border-radius:16px;
    box-shadow:0 12px 30px rgba(0,0,0,.08);
}
table{
    width:100%;
    border-collapse:collapse;
    white-space:nowrap;
}
th{
    background:#4F46E5;
    color:#fff;
    padding:15px 12px;
    font-size:14px;
    text-align:center;
}
td{
    padding:14px 12px;
    text-align:center;
    border-bottom:1px solid #e5e7eb;
    font-size:14px;
}
tr:nth-child(even){
    background:#f8f9fa;
}
tr:hover{
    background:#eef2ff;
}
.subtext{
    color:#64748b;
    font-size:12px;
}
.text-green{
    color:#16a34a;
}
.text-red{
    color:#dc2626;
}
.badge-status{
    padding:7px 14px;
    border-radius:30px;
    font-size:12px;
    font-weight:700;
    display:inline-block;
}
.pending{
    background:#fff3cd;
    color:#d97706;
}
.partial{
    background:#dbeafe;
    color:#2563eb;
}
.paid{
    background:#dcfce7;
    color:#16a34a;
}
.collect-btn{
    background:#4F46E5;
    color:#fff;
    padding:9px 16px;
    border:none;
    border-radius:8px;
    cursor:pointer;
    font-weight:600;
    font-size:13px;
    transition:.25s;
}
.collect-btn:hover{
    background:#3730A3;
    transform:translateY(-1px);
}
.done-pill{
    color:#16a34a;
    font-weight:700;
    font-size:13px;
}
.empty-state{
    padding:35px;
    color:#64748b;
}
.empty-state a{
    color:#4F46E5;
    font-weight:600;
    text-decoration:none;
}
</style>
</head>
<body>
<div class="container">
    <div class="header">
        <div>
            <h1>💰 Fee Collection</h1>
            <p>Track installments, collect fees, and monitor pending balances</p>
        </div>
    </div>

    ${successBanner}

    <div class="cards">
        <div class="card indigo">
            <h3>Total Fees</h3>
            <h2>${formatCurrency(totalFees)}</h2>
        </div>
        <div class="card green">
            <h3>Collected Amount</h3>
            <h2>${formatCurrency(totalCollected)}</h2>
        </div>
        <div class="card red">
            <h3>Pending Balance</h3>
            <h2>${formatCurrency(totalBalance)}</h2>
        </div>
        <div class="card orange">
            <h3>Students With Dues</h3>
            <h2>${dueStudents}</h2>
        </div>
    </div>

    <div class="controls">
        <input id="search" type="text" placeholder="Search by student, email, mobile, class...">
        <select id="statusFilter">
            <option value="ALL">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Partial">Partial</option>
            <option value="Paid">Paid</option>
        </select>
    </div>

    <div class="table-wrapper">
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Student</th>
                    <th>Class</th>
                    <th>Parent Mobile</th>
                    <th>Total Fees</th>
                    <th>1st Installment</th>
                    <th>2nd Installment</th>
                    <th>Paid</th>
                    <th>Balance</th>
                    <th>Status</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody id="feeRows">
                ${rowsHtml}
            </tbody>
        </table>
    </div>
</div>

<script>
const searchInput = document.getElementById("search");
const statusFilter = document.getElementById("statusFilter");

function filterTable() {
    const term = searchInput.value.toLowerCase();
    const status = statusFilter.value;
    document.querySelectorAll("#feeRows tr").forEach((row) => {
        if (!row.dataset.status) return;
        const matchesText = row.innerText.toLowerCase().includes(term);
        const matchesStatus = status === "ALL" || row.dataset.status === status;
        row.style.display = (matchesText && matchesStatus) ? "" : "none";
    });
}

searchInput.addEventListener("keyup", filterTable);
statusFilter.addEventListener("change", filterTable);
</script>
</body>
</html>`);
    });
});

// ============================
// Collect Fee Form
// ============================

router.get("/collect/:id", (req, res) => {
    db.query("SELECT * FROM student WHERE id=?", [req.params.id], (err, result) => {
        if (err) return res.status(500).send(err);
        const s = result?.[0];
        if (!s) return res.redirect("/fees");

        const fees = Number(s.fees) || 0;
        const balance = Number(s.balance) || 0;
        const paid = Math.max(0, fees - balance);
        const firstInst = Math.min(Number(s.first_i) || 0, balance);

        res.send(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Collect Fee | CampusCore ERP</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
<style>
*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:'Inter',Arial,Helvetica,sans-serif;
}
body{
    background:#eef4ff;
    min-height:100vh;
    display:flex;
    justify-content:center;
    align-items:center;
    padding:30px;
}
.card{
    width:100%;
    max-width:540px;
    background:#fff;
    padding:32px;
    border-radius:18px;
    box-shadow:0 15px 35px rgba(0,0,0,.1);
}
h2{
    color:#1d3557;
    margin-bottom:6px;
}
.subtitle{
    color:#64748b;
    margin-bottom:22px;
    font-size:14px;
}
.summary{
    background:#f8faff;
    border:1px solid #e2e8f0;
    border-radius:12px;
    padding:16px;
    margin-bottom:22px;
}
.summary-row{
    display:flex;
    justify-content:space-between;
    padding:6px 0;
    font-size:14px;
}
label{
    display:block;
    font-weight:600;
    color:#374151;
    margin-bottom:8px;
}
input{
    width:100%;
    padding:13px 15px;
    border:1px solid #d1d5db;
    border-radius:10px;
    font-size:16px;
    margin-bottom:14px;
    outline:none;
}
input:focus{
    border-color:#4F46E5;
    box-shadow:0 0 8px rgba(79,70,229,.18);
}
.quick-btns{
    display:flex;
    gap:10px;
    margin-bottom:20px;
}
.quick-btn{
    flex:1;
    padding:10px;
    background:#eef2ff;
    color:#4F46E5;
    border:1px solid #c7d2fe;
    border-radius:8px;
    font-weight:600;
    cursor:pointer;
}
.quick-btn:hover{
    background:#e0e7ff;
}
.submit-btn{
    width:100%;
    padding:15px;
    background:#4F46E5;
    color:#fff;
    border:none;
    border-radius:10px;
    font-size:16px;
    font-weight:600;
    cursor:pointer;
}
.submit-btn:hover{
    background:#3730A3;
}
.back-link{
    display:block;
    text-align:center;
    margin-top:16px;
    color:#4F46E5;
    text-decoration:none;
    font-weight:600;
    font-size:14px;
}
</style>
</head>
<body>
<div class="card">
    <h2>💰 Collect Fee</h2>
    <p class="subtitle">${escapeHtml(s.name)} (${escapeHtml(s.stds)}th - ${escapeHtml(s.divs)})</p>

    <div class="summary">
        <div class="summary-row"><span>Total Fees</span><strong>${formatCurrency(fees)}</strong></div>
        <div class="summary-row"><span>Paid So Far</span><strong>${formatCurrency(paid)}</strong></div>
        <div class="summary-row"><span>Remaining Balance</span><strong>${formatCurrency(balance)}</strong></div>
        <div class="summary-row"><span>Current Status</span><strong>${escapeHtml(s.status)}</strong></div>
    </div>

    <form method="POST" action="/fees/collect/${s.id}">
        <label for="amount">Amount to Collect (₹)</label>
        <input id="amount" type="number" name="amount" min="1" max="${balance}" step="1" value="${balance}" required>

        <div class="quick-btns">
            ${firstInst > 0 && firstInst < balance ? `<button type="button" class="quick-btn" onclick="document.getElementById('amount').value=${firstInst}">1st Installment (${formatCurrency(firstInst)})</button>` : ""}
            <button type="button" class="quick-btn" onclick="document.getElementById('amount').value=${balance}">Full Balance (${formatCurrency(balance)})</button>
        </div>

        <button class="submit-btn" type="submit">Record Payment</button>
    </form>

    <a class="back-link" href="/fees">← Back to Fee Collection</a>
</div>
</body>
</html>`);
    });
});

// ============================
// Process Fee Payment
// ============================

router.post("/collect/:id", (req, res) => {
    const amount = Number(req.body.amount);

    if (!Number.isFinite(amount) || amount <= 0) {
        return res.redirect("/fees");
    }

    db.query("SELECT * FROM student WHERE id=?", [req.params.id], (err, result) => {
        if (err) return res.status(500).send(err);
        const student = result?.[0];
        if (!student) return res.redirect("/fees");

        const totalFees = Number(student.fees) || 0;
        const currentBalance = Number(student.balance) || 0;
        const paidNow = Math.min(amount, currentBalance);
        const newBalance = Math.max(0, currentBalance - paidNow);

        let newStatus = "Pending";
        if (newBalance <= 0) {
            newStatus = "Paid";
        } else if (newBalance < totalFees) {
            newStatus = "Partial";
        }

        db.query(
            "UPDATE student SET balance=?, status=? WHERE id=?",
            [newBalance, newStatus, req.params.id],
            (updateErr) => {
                if (updateErr) return res.status(500).send(updateErr);
                res.redirect("/fees?success=1");
            }
        );
    });
});

export default router;

