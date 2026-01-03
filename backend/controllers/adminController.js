import User from "../models/user.js";
import Enrollment from "../models/Enrollment.js";
import Workshop from "../models/workshops.js";

export const getUsersWithRegistrations = async (req, res) => {
  try {
    // 1️⃣ Get all non-admin users
    const users = await User.find({ role: { $ne: "admin" } }).lean();

    // 2️⃣ Get all enrollments with workshop populated
    const enrollments = await Enrollment.find()
      .populate("workshop", "title")
      .lean();

    // 3️⃣ Map enrollments to users
    const usersWithEnrollments = users.map((user) => {
      const userEnrollments = enrollments.filter(
        (e) => e.user.toString() === user._id.toString()
      );

      return {
        ...user,
        enrollments: userEnrollments,
      };
    });

    res.json(usersWithEnrollments);
  } catch (error) {
    console.error("ADMIN USERS ERROR:", error);
    res.status(500).json({ message: "Failed to load users with registrations" });
  }
};



/* GET all workshops */
export const getAllWorkshops = async (req, res) => {
  try {
    const workshops = await Workshop.find();
    res.json(workshops);
  } catch (err) {
    res.status(500).json({ message: "Failed to load workshops" });
  }
};

/* UPDATE workshop */
export const updateWorkshop = async (req, res) => {
  try {
    const updatedWorkshop = await Workshop.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedWorkshop) {
      return res.status(404).json({ message: "Workshop not found" });
    }

    res.json(updatedWorkshop);
  } catch (err) {
    res.status(500).json({ message: "Failed to update workshop" });
  }
};

/* DELETE workshop */
export const deleteWorkshop = async (req, res) => {
  try {
    const workshop = await Workshop.findByIdAndDelete(req.params.id);

    if (!workshop) {
      return res.status(404).json({ message: "Workshop not found" });
    }

    res.json({ message: "Workshop deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete workshop" });
  }
};
