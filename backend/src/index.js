const express = require("express");
const cors = require("cors")
const app = express();
const routes = require("./auth")

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

app.use(express.json());
app.use("/api", routes)


app.listen(3000); 