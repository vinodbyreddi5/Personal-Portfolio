const express = require("express");
const app = express();

app.use(express.json());

let messages = [];

app.get("/", (req, res) => {
    res.send("Portfolio Backend Running");
});

app.post("/contact", (req, res) => {
    messages.push(req.body);

    res.json({
        message:"Contact details saved successfully",
        data:messages
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});