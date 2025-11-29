const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

app.get("/api/:date", (req, res) => {
    let dateInput = req.params.date;

    if (!dateInput) {
        const currentDate = new Date();
        return res.json({
            unix: currentDate.getTime(),
            utc: currentDate.toUTCString()
        });
    }

    if (!isNaN(dateInput)) {
        const date = new Date(parseInt(dateInput));
        if (date.toString() === "Invalid Date") {
            return res.json({ error: "Invalid Date" });
        }
        return res.json({
            unix: date.getTime(),
            utc: date.toUTCString()
        });
    }

    const date = new Date(dateInput);

    if (date.toString() === "Invalid Date") {
        return res.json({ error: "Invalid Date" });
    }

    return res.json({
        unix: date.getTime(),
        utc: date.toUTCString()
    });
});

const port = 3000;
app.listen(port, () => {
    console.log("Server running on port " + port);
});
