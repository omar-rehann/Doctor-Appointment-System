import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import connectdb from "./config/db.js";
import Doctorrouter from "./routes/routing.js";
import { controlluser } from "./routes/use.js";

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());

app.use(async(req, res, next) => {
    try {
        await connectdb();
        next();
    } catch (err) {
        console.log("DB ERROR:", err);
        res.status(500).json({
            success: false,
            message: "Database connection failed",
            error: err.message,
        });
    }
});

app.use("/admin/opreation", Doctorrouter);
app.use("/user/controller", controlluser);

app.get("/", (req, res) => {
    res.send("Api Good Working");
});

if (!process.env.VERCEL) {
    const port = 4000;
    app.listen(port, () => console.log("This is run server"));
}

export default app;