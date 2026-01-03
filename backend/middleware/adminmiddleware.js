export default function adminMiddleware(req, res, next) {
  try {
    // Middleware runs only AFTER authMiddleware,
    // so req.user will already contain user details
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // Check if user is admin
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admins only." });
    }

    next(); // Allow request to continue
  } catch (error) {
    console.error("Admin Middleware Error:", error);
    res.status(500).json({ message: "Server error in admin middleware" });
  }
}
