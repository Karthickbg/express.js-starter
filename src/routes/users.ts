import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.json({ message: "respond with a resource" });
});

export default router;
