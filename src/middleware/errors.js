function notFound(req, res, next) {
  res.status(404).render("404");
}

function errorHandler(err, req, res, next) {
  console.error(err);

  const isDev = process.env.NODE_ENV === "development";
  res.status(500).render("error", {
    message: "Something went wrong.",
    error: isDev ? err : null
  });
}

module.exports = { notFound, errorHandler };
