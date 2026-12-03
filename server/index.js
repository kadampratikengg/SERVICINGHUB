// server/index.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const authRoutes = require("./routes/auth");
const blogRoutes = require("./routes/blog");
const serviceRoutes = require("./routes/services");

const app = express();
const PORT = process.env.PORT || 5000;

app.disable("x-powered-by");
app.use(cors());
app.use(bodyParser.json());

// Static uploads folder with cache headers
app.use(
  "/uploads",
  express.static("uploads", {
    maxAge: "7d",
    etag: true,
    setHeaders: (res) => {
      res.setHeader(
        "Cache-Control",
        "public, max-age=604800, stale-while-revalidate=86400"
      );
    },
  })
);

const prefix = process.env.API_PREFIX || "/api";

// Prevent stale API response caching
app.use(prefix, (req, res, next) => {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");
  next();
});

app.use(prefix + "/auth", authRoutes);
app.use(prefix + "/blog", blogRoutes);
app.use(prefix + "/services", serviceRoutes);

// root
app.get("/", (req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log("Server listening on port", PORT);
});
