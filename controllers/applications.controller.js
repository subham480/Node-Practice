const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data.json");

function readData() {
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw).application;
}

function writeData(application) {
  fs.writeFileSync(filePath, JSON.stringify({ application }, null, 2));
}

function sendSuccess(res, status, data) {
  res.status(status).json({ success: true, data });
}

function sendError(res, status, message) {
  res.status(status).json({ success: false, error: message });
}

exports.getAllApplications = (req, res) => {
  const { status, sort, page, limit } = req.query;

  let result = readData();

  if (status) {
    result = result.filter((application) => application.status === status);
  }

  if (sort == "date") {
    result = [...result].sort((a, b) =>
      a.appliedDate > b.appliedDate ? -1 : 1,
    );
  }

  if (page && limit) {
    const pageNum = Number(page);
    const limitNum = Number(limit);

    const start = (pageNum - 1) * limitNum;
    result = result.slice(start, start + limitNum);
  }

  sendSuccess(res, 200, result);
};

exports.getApplicationById = (req, res) => {
  const id = Number(req.params.id);

  const application = readData().find((app) => app.id === id);

  if (!application) {
    return sendError(res, 404, "Application not found");
  }

  sendSuccess(res, 200, application);
};

exports.createApplication = (req, res) => {
  const { role, company, status } = req.body;

  if (!role || !company) {
    sendError(res, 400, "Company and role are required");
  }

  const applications = readData();

  const nextID =
    applications.length > 0
      ? Math.max(...applications.map((app) => app.id)) + 1
      : 1;

  const newApplication = {
    id: nextID,
    company,
    role,
    status: status || "applied",
    date: new Date().toISOString().split("T")[0],
  };

  applications.push(newApplication);
  writeData(applications);

  sendSuccess(res, 201, newApplication);
};

exports.updateApplication = (req, res) => {
  const id = Number(req.params.id);

  const applications = readData();

  const application = applications.find((app) => app.id === id);

  if (!application) {
    return sendError(res, 404, "Application Not Found");
  }

  const { role, company, status } = req.body;

  if (company !== undefined) application.company = company;
  if (role !== undefined) application.role = role;
  if (status !== undefined) application.status = status;

  writeData(applications);

  sendSuccess(res, 200, application);
};

exports.deleteApplication = (req, res) => {
  const id = Number(req.params.id);

  const applications = readData();

  const index = applications.findIndex((app) => app.id === id);

  if (index === -1) {
    return sendError(res, 404, "Application Not Found");
  }

  applications.splice(index, 1);

  writeData(applications);

  res.status(204).end();
};

exports.getStats = (request, response) => {
  const stats = readData().reduce((counts, application) => {
    counts[application.status] = (counts[application.status] || 0) + 1;
    return counts;
  }, {});

  sendSuccess(response, 200, stats);
};
