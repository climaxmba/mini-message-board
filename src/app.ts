import express from "express";
import path from "node:path";
import indexRouter from "./routes/indexRouter.ts";
import newRouter from "./routes/newRouter.ts";

const PORT = 8080;
const app = express();

app.set("views", path.join(import.meta.dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(import.meta.dirname, "../public")));

app.use((req, _res, next) => {
  console.log(`${req.ip} ---> ${req.method} ${req.url}`);
  next();
});

app.use(express.urlencoded({ extended: true }));

app.use("/", indexRouter);
app.use("/new", newRouter);

// 404
app.use((_req, res) => res.status(404).render("messages/not-found"));

app.listen(PORT, (error) => {
  if (error) console.error(error);
  console.log(`Server is listening at http://localhost:${PORT}`);
});
