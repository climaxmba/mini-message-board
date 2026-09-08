import { Router } from "express";

const newRouter = Router();

newRouter.get("/", (_req, res) => res.render("form"));

export default newRouter;
