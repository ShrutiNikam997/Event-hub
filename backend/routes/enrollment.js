import express from "express";
import Enrollment from "../models/Enrollment.js";
import  authMiddleware  from "../middleware/authmiddleware.js";
import adminMiddleware from "../middleware/adminmiddleware.js";

const router = express.Router();

// CREATE enrollment (Logged-in user)
router.post("/", authMiddleware, async (req, res) => {
  try {
    const enrollment = new Enrollment({
      ...req.body,
      user: req.user.id, // from JWT
    });

    await enrollment.save();

    res.status(201).json({
      message: "Enrollment successful",
      enrollment,
    });
  } catch (error) {

  //  Duplicate enrollment error
  if (error.code === 11000) {
    return res.status(400).json({
      message: "You have already enrolled in this workshop"
    });
  }

  console.error(error);
  res.status(500).json({ message: "Enrollment failed" });
}

});


// 🔹 Get logged-in user's enrollments (Dashboard)
router.get("/my", authMiddleware, async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      user: req.user.id,
    }).populate("workshop");

    res.json(enrollments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch enrollments" });
  }
});


// CHECK IF USER IS ALREADY ENROLLED
router.get("/check/:workshopId", authMiddleware, async (req, res) => {
  try {
    const enrollment = await Enrollment.findOne({
      user: req.user.id,
      workshop: req.params.workshopId,
    });

    res.json({ enrolled: !!enrollment });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});



router.get("/admin/all", authMiddleware, adminMiddleware, async (req, res) => {
    try {
      const enrollments = await Enrollment.find()
        .populate("user", "name email")
        .populate("workshop", "title");

      res.json(enrollments);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Failed to fetch enrollments" });
    }
  }
);


// ADMIN → Update payment status
router.put(
  "/admin/payment/:id",
  authMiddleware,
  adminMiddleware,
  async (req, res) => {
    try {
      const enrollment = await Enrollment.findById(req.params.id);

      if (!enrollment) {
        return res.status(404).json({ message: "Enrollment not found" });
      }

      enrollment.paymentStatus = "paid";
      await enrollment.save();

      res.json({
        message: "Payment status updated",
        enrollment,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Failed to update payment status" });
    }
  }
);




export default router;
