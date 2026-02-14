// To Create Server and Configure the Server 
const express = require("express");
const app = express();
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth.route') 
const noteRoute = require("./routes/note.route")
// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB() // Connect to Database

app.get('/', (req, res) => {
    res.send("Server is working...")
})

app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoute);

module.exports = app;