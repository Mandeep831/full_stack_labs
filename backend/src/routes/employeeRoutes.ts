import { Router } from "express";

import {
  getDepartments,
  getEmployees,
  createEmployee,
  deleteEmployee,
} from "../controllers/employeeController";

import { requireClerkAuth } from "../middleware/requireClerkAuth";
import { validateRequest } from "../middleware/validateRequest";
import { validateEmployee } from "../middleware/requestvalidators";
import { requireAdmin } from "../middleware/requireAdmin";

const router = Router();

router.get("/departments", getDepartments);
router.get("/", getEmployees);

router.post(
  "/",
  requireClerkAuth,
  validateRequest(validateEmployee),
  createEmployee
);

router.delete("/", requireAdmin, deleteEmployee);

export default router;
