const express = require("express");
const router = express.Router();
const Project = require("../models/Project");
const authMiddleware = require("../middleware/authMiddleware");

// CREATE PROJECT
router.post("/projects", authMiddleware, async (req, res) => {

  try {

    console.log("REQUEST BODY:", req.body);

    const project = new Project(req.body);

    await project.save();

    res.json({
      message: "Project added successfully",
      project
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});


// GET PROJECTS
router.get("/projects", async (req, res) => {

  try {

    const projects = await Project.find();

    res.json(projects);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});


module.exports = router;