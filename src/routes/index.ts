import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.json({ Express: "OK" });
});

export default router;
