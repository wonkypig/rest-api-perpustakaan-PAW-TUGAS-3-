import { Router } from "express";
import * as c from "../controllers/bukuController.js";
import { validate } from "../middlewares/validate.js";
import { buatBukuSchema, ubahBukuSchema } from "../validators/bukuValidator.js";
import { auth } from "../middlewares/auth.js";

const router = Router();
router.use(auth);

router.get("/", c.getAll);
router.get("/:id", c.getById);
router.post("/", validate(buatBukuSchema), c.create);
router.put("/:id", validate(ubahBukuSchema), c.update);
router.delete("/:id", c.remove);

export default router;