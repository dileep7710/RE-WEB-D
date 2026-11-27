const express = require("express");
const noteModel = require("./models/note.model");

const app = express();
app.use(express.json()); 


/* tittle , description */
/* POST /notes */

app.post("/notes", async (req, res) => {
    
    const data = req.body; /* {tittle, description} */
    await noteModel.create({
        title: data.title,
        description: data.description
    })
    res.status(201).json({  
        message: "Note created"
    });
    
});

/* GET /notes */
app.get("/notes", async (req, res) => {

    const notes = await noteModel.find();


    res.status(200).json({
        message: "Notes fetch successfully",
        notes: notes
    });
});


/* delete / notes/:index */
app.delete("/notes/:index", (req, res) => {
    const index = req.params.index;
    delete notes[ index ];

    res.status(200).json({ 
        message: "note deleted successfully",
    });

});

app.patch("/notes/:index", (req, res) => {
    const index = req.params.index;
    const description = req.body.description;

    notes[ index ].description = description;

    res.status(200).json({
        message: "note updated successfully",
    });
});

module.exports = app