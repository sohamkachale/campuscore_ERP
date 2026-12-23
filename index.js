import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import dashboardRoute from "./routes/dashboard.js";
import studentRoute from "./routes/student.js";
import insertRoute from "./routes/insert.js";
import editRoute from "./routes/edit.js";
import deleteRoute from "./routes/delete.js";
import searchRoute from "./routes/search.js";
import feesRoute from "./routes/fees.js";
import dashboardDataRoute from "./routes/dashboarddata.js";
import "./service/whatsappService.js";
import "./service/admissionWhatsappService.js";

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));
app.use("/pages",express.static("pages"));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Dashboard Route
app.use("/", dashboardRoute);

// Student Routes
app.use("/student", studentRoute);

// Insert Route
app.use("/insert", insertRoute);

// Edit Route
app.use("/edit", editRoute);

// Delete Route
app.use("/delete", deleteRoute);

// Search Route
app.use("/search", searchRoute);

// Fees Route
app.use("/fees", feesRoute);

app.use("/dashboard-data", dashboardDataRoute);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
    console.log(`App URL: http://localhost:${PORT}`);
}); 