const path = require("path");
const express = require("express");
const methodOverride = require("method-override");
const { router: homeRouter } = require("./routes/home");
const { router: usersRouter } = require("./routes/users");
const { notFound, errorHandler } = require("./middleware/errors");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "..", "views"));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "..", "public")));

app.use("/", homeRouter);
app.use("/user", usersRouter);

app.use(notFound);
app.use(errorHandler);

module.exports = { app };
