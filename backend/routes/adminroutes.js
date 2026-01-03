import express from "express";
import { getUsersWithRegistrations, getAllWorkshops,
  updateWorkshop,
  deleteWorkshop, } from "../controllers/adminController.js";

const router = express.Router();

router.get("/users-with-registrations", getUsersWithRegistrations);

router.get("/workshops", getAllWorkshops);
router.put("/workshops/:id", updateWorkshop);
router.delete("/workshops/:id", deleteWorkshop);


export default router;
