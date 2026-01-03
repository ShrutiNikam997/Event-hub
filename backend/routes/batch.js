import express from "express";
import Batch from "../models/Batch.js";
import  authMiddleware  from "../middleware/authmiddleware.js";
import adminMiddleware from "../middleware/adminmiddleware.js";

const router = express.Router();

// CREATE batch (Admin)
router.post("/", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const batch = new Batch(req.body);
    await batch.save();
    res.status(201).json({ message: "Batch created", batch });
  } catch (error) {
    res.status(500).json({ message: "Error creating batch", error });
  }
});

// GET all batches (Public)
router.get("/", async (req, res) => {
  const batches = await Batch.find();
  res.json(batches);
});

// GET single batch
router.get("/:id", async (req, res) => {
  const batch = await Batch.findById(req.params.id);
  res.json(batch);
});

// UPDATE batch (Admin)
router.put("/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const batch = await Batch.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ message: "Batch updated", batch });
  } catch (error) {
    res.status(500).json({ message: "Error updating batch", error });
  }
});

// DELETE batch (Admin)
router.delete("/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    await Batch.findByIdAndDelete(req.params.id);
    res.json({ message: "Batch deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting batch", error });
  }
});

// USER TAKE ADMISSION
router.post("/:id/join", authMiddleware, async (req, res) => {
  try {
    const batch = await Batch.findById(req.params.id);

    if (!batch) {
      return res.status(404).json({ message: "Batch not found" });
    }

    // Check if user already joined
    const alreadyJoined = batch.students.some(
      (s) => s.userId.toString() === req.user.id
    );

    if (alreadyJoined) {
      return res.status(400).json({ message: "Already enrolled in this batch" });
    }

    // Add student
    batch.students.push({
      userId: req.user.id,
      joinedAt: new Date()
    });

    await batch.save();

    res.json({ message: "Successfully enrolled in batch", batch });

  } catch (error) {
    res.status(500).json({ message: "Error joining batch", error });
  }
});

export default router;
