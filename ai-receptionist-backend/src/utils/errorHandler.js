export function notFound(req, res, next) {
  res.status(404).json({ success: false, error: "Not Found" });
}

export function errorHandler(err, req, res, next) {
  console.error(err);
  res.status(500).json({ success: false, error: "Server Error" });
}
