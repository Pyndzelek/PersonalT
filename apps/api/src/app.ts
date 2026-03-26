import { Hono } from "hono";
import { logger } from "hono/logger";
import { cors } from "hono/cors";
import { authRoute } from "./routes/auth";
import { exercisesRoute } from "./routes/exercises";
import { authMiddleware } from "./lib/middleware";
import { workoutTemplatesRoute } from "./routes/template-workouts";
import { workoutPlansRoute } from "./routes/workout-plans";
import { clientsRoute } from "./routes/clients";

const app = new Hono();

app.use("*", logger());

app.use(
  "/api/*",
  cors({
    origin: [
      process.env.FRONTEND_URL || "http://localhost:3000",
      "exp://192.168.1.13:8081",
      "exp://192.168.100.7:8081",
    ], // Web app
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["POST", "GET", "OPTIONS", "PUT", "DELETE", "PATCH"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
    credentials: true,
  }),
);

// Protected Routes
app.use("/api/exercises/*", authMiddleware);
app.use("/api/template-workouts/*", authMiddleware);
app.use("/api/workout-plans/*", authMiddleware);
app.use("/api/clients/*", authMiddleware);

const routes = app
  .basePath("/api")
  .route("/auth", authRoute)
  .route("/exercises", exercisesRoute)
  .route("/template-workouts", workoutTemplatesRoute)
  .route("/workout-plans", workoutPlansRoute)
  .route("/clients", clientsRoute);

// Error Handling
app.onError((err, c) => {
  console.error(`Global Error: ${err.message}`);
  return c.json({ error: "Internal Server Error", message: err.message }, 500);
});
app.notFound((c) => {
  return c.json(
    { error: "Not Found", message: `Route ${c.req.path} does not exist` },
    404,
  );
});

export default app;
export type AppType = typeof routes;
