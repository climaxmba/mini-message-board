import { Router } from "express";

const messages = [
    {
        text: "Hi there!",
        user: "Amando",
        added: new Date()
    },
    {
        text: "Hello World!",
        user: "Charles",
        added: new Date()
    }
]

const indexRouter = Router()

indexRouter.get("/", (_req, res) => res.render("index", { title: "Mini Messageboard", messages }))

indexRouter.get("/messages", (_req, res) => {
    res.redirect("/")
})
indexRouter.get("/messages/:id", (req, res) => {
    const { id } = req.params;
    const message = messages[Number(id)]

    if (!message) res.render("messages/not-found",)
    res.render("messages/message-details", { message })
})

indexRouter.post("/new", (req, res) => {
    messages.push({...req.body, added: new Date})
    res.redirect("/")
})

export default indexRouter;
