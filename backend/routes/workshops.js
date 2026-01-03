import express from "express";
import Workshop from "../models/workshops.js";
import  authMiddleware  from "../middleware/authmiddleware.js";
import  adminMiddleware  from "../middleware/adminmiddleware.js";

const router = express.Router();

// CREATE Workshop (Admin)
router.post("/", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const workshop = new Workshop(req.body);
    await workshop.save();
    res.status(201).json({ message: "Workshop created", workshop });
  } catch (error) {
    res.status(500).json({ message: "Error creating workshop", error });
  }
});



// GET all workshops (Public)
router.get("/", async (req, res) => {
  console.log("GET /api/workshops hit");

  try {
    const workshops = await Workshop.find();
    console.log("Workshops fetched:", workshops.length);
    res.json(workshops);
  } catch (error) {
    console.error("Error fetching workshops:", error);
    res.status(500).json({ message: "Server error" });
  }
});


// GET all workshops (Public)


// GET single workshop
router.get("/:id", async (req, res) => {
  const workshop = await Workshop.findById(req.params.id);
  res.json(workshop);
});

// UPDATE workshop (Admin)
router.put("/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const workshop = await Workshop.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ message: "Workshop updated", workshop });
  } catch (error) {
    res.status(500).json({ message: "Error updating workshop", error });
  }
});

// DELETE workshop (Admin)
router.delete("/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    await Workshop.findByIdAndDelete(req.params.id);
    res.json({ message: "Workshop deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting workshop", error });
  }
});


// ADMIN → total workshops count
router.get("/admin/count", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const count = await Workshop.countDocuments();
    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: "Failed to count workshops" });
  }
});

export default router;
