import dotenv from "dotenv";
import cors from "cors";
import express from "express";
import connectDB from "./Config/connect.js";
import userRoutes from "./routes/userRoutes.js";
import MongoStore from "connect-mongo";

import session from "express-session";

dotenv.config();
const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 8000;
connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: "http://localhost:5175", // React frontend URL (Vite)
    credentials: true,
  }),
);

const sessionSecret = process.env.SESSION_SECRET || "defaultSecret";
const mongoUrl = process.env.MONGO_URL;

if (!mongoUrl) {
  throw new Error("MONGO_URL must be defined");
}

app.use(
  session({
    name: "login.sid",
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl,
      collectionName: "sessions",
    }),
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24, // 1 day
    },
  }),
);

app.use("/users", userRoutes);

app.get("/test", async (req, res) => {
  res.json({ message: "testing" });
});

app.listen(port, () => {
  console.log(`Server is running at ${port}`);
});
