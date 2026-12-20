import express from "express";

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Hello World!");
})
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})
app.get("/health", (req, res) => {
    res.send("OK");
})
app.get("/ready", (req, res) => {
    res.status(200).send("Ready");
})
