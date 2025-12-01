import express from "express";
import cors from "cors";
import urlRoute from "./routes/url.js";
import { connectToMongoDB } from "./connect.js";
import URL from "./models/url.js";

const app = express();
const PORT = 8001;

// FIX CORS
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  })
);

// json parser
app.use(express.json());

// routes
app.use("/url", urlRoute);

// redirect route
app.get("/:shortId", async (req, res) => {
  const shortId = req.params.shortId;

  const entry = await URL.findOneAndUpdate(
    { shortId },
    {
      $push: {
        visitHistory: { timestamp: Date.now() },
      },
    },
    { new: true }
  );

  if (!entry) return res.status(404).json({ error: "Short URL not found" });

  return res.redirect(entry.redirectURL);
});

// connect to mongodb
connectToMongoDB("mongodb://localhost:27017/short-url")
  .then(() => console.log("mongodb connected"))
  .catch((err) => console.log(err));

app.listen(PORT, () => console.log(`server started at PORT: ${PORT}`));
