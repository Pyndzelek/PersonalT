import { Hono } from "hono";
import { eq, and, desc, asc } from "drizzle-orm";
import { db } from "@repo/db/client";
import { user, clientWorkoutPlan } from "@repo/db/schemas";
import { auth } from "../lib/auth";

type AuthEnv = {
  Variables: {
    user: typeof auth.$Infer.Session.user;
    session: typeof auth.$Infer.Session.session;
  };
};

export const clientsRoute = new Hono<AuthEnv>()
  .get("/", async (c) => {
    const currentUser = c.get("user");

    try {
      const clients = await db.query.user.findMany({
        where: (u, { eq, and }) =>
          and(eq(u.trainerId, currentUser.id), eq(u.role, "client")),
        orderBy: (u, { asc }) => [asc(u.name)],
        columns: {
          id: true,
          name: true,
          email: true,
          image: true,
          role: true,
        },
        with: {
          assignedPlans: {
            where: (cp, { eq }) => eq(cp.isActive, true),
            limit: 1,
            with: {
              plan: {
                columns: {
                  id: true,
                  title: true,
                },
              },
            },
          },
        },
      });

      // Flatten the structure for the frontend
      const formattedData = clients.map((client) => {
        const activePlan = client.assignedPlans?.[0]?.plan;

        return {
          id: client.id,
          name: client.name,
          email: client.email,
          image: client.image,
          activePlan: activePlan
            ? { id: activePlan.id, title: activePlan.title }
            : null,
        };
      });

      return c.json(formattedData);
    } catch (err) {
      console.error("Fetch clients error:", err);
      return c.json({ error: "Failed to fetch clients" }, 500);
    }
  })
  .get("/:id", async (c) => {
    const clientId = c.req.param("id");
    const currentUser = c.get("user");

    try {
      const client = await db.query.user.findFirst({
        where: (u, { eq, and }) =>
          and(
            eq(u.id, clientId),
            // Security: Ensure this client belongs to the logged-in trainer
            eq(u.trainerId, currentUser.id),
          ),
        columns: {
          id: true,
          name: true,
          email: true,
          image: true,
          role: true,
        },
        with: {
          assignedPlans: {
            orderBy: (cp, { desc }) => [desc(cp.createdAt)],
            with: {
              plan: {
                columns: {
                  id: true,
                  title: true,
                  description: true,
                },
              },
            },
          },
        },
      });

      if (!client) {
        return c.json({ error: "Client not found or unauthorized" }, 404);
      }

      const formattedData = {
        id: client.id,
        name: client.name,
        email: client.email,
        image: client.image,
        plans: client.assignedPlans.map((ap) => ({
          planId: ap.plan.id,
          title: ap.plan.title,
          description: ap.plan.description,
          isActive: ap.isActive,
          createdAt: ap.createdAt,
        })),
      };

      return c.json(formattedData);
    } catch (err) {
      console.error("Fetch client details error:", err);
      return c.json({ error: "Failed to fetch client details" }, 500);
    }
  });
