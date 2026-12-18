const express = require("express");
const app = express();

app.use(express.json());

app.use((request, response, next) => {
  console.log(request.method, request.url);
  next();
});

app.get("/", (request, response) => {
  response.send("Welcome to the job tracker API.");
});

const applicationsRouter = require("./routes/application.routes");
app.use("/applications", applicationsRouter);

// 404 fallback, after every real route
app.use((request, response) => {
  response.status(404).json({ success: false, error: "Route not found" });
});

// Error handler, always last
app.use((error, request, response, next) => {
  console.error(error);
  response.status(500).json({ success: false, error: "Internal server error" });
});

app.listen(3000, () => {
  console.log("Job tracker API running on localhost:3000");
});
