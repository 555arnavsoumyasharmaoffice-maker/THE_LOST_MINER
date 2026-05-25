const express = require("express");
const { spawn } = require("child_process");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.static(__dirname));
app.use(express.json());

app.post("/move", (req, res) => {
    const playerMove = req.body.move;

    const game = spawn("./game.exe");

    let output = "";

    game.stdin.write(playerMove + "\n");
    game.stdin.end();

    game.stdout.on("data", (data) => {
        output += data.toString();
    });

    game.on("close", () => {
        res.json({ result: output });
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});