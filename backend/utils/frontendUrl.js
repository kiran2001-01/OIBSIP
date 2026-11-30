const localFrontendOrigins = new Set([
  "http://localhost:5173",
  "http://localhost:5174"
]);

const getFrontendUrl = (req) => {
  const requestOrigin = req?.headers?.origin;

  if (process.env.NODE_ENV !== "production" && localFrontendOrigins.has(requestOrigin)) {
    return requestOrigin;
  }

  return (process.env.FRONTEND_URL || "http://localhost:5173").replace(/\/$/, "");
};

module.exports = {
  getFrontendUrl
};
