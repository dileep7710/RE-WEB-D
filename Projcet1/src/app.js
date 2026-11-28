const express = require("express");
const noteModel = require("./models/post.model");

const app = express();
app.use(express.json());

app.post("/create-post", async (req, res) => {
     console.log(req.body);
});

/* GET /notes */
app.get("/notes", async (req, res) => {

    const notes = await noteModel.find();


    res.status(200).json({
        message: "Notes fetch successfully",
        notes: notes
    });
});

app.delete("/notes/:id", async ( req, res) => {

    const id = req.params.id;

    await noteModel.findOneAndDelete({
        _id: id
    });
    
    res.status(200).json({
        message: "Note deleted successfully"
    });
});

app.patch("/notes/:id", async (req, res) => {
    const id = req.params.id;
    const  description = req.body.description;

    await noteModel.findOneAndUpdate({_id: id}, { description: description});

    res.status(200).json({
        message: "Note updated successfully"
    });
});

module.exports = app