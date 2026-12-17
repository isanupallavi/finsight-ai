
import "dotenv/config";
import express from "express";
import cors from "cors";
import { prisma } from "./lib/prisma.js";
import { z } from "zod";
import { predictTransactionCategory } from "./services/ai.service.js";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    message: "FinSight AI backend is running!",
  });
});



app.get("/api/transactions", async (_req, res) => {
  try {
    const transactions = await prisma.transaction.findMany({
      orderBy: {
        date: "desc",
      },
    });

    res.json(transactions);
  } catch (error) {
    const errorDetails: Record<string, unknown> = {
      error,
      message: error instanceof Error ? error.message : String(error),
    };

    if (error instanceof Error) {
      errorDetails.name = error.name;
      errorDetails.stack = error.stack;
    }

    if (typeof error === "object" && error !== null) {
      if ("code" in error) errorDetails.code = error.code;
      if ("meta" in error) errorDetails.meta = error.meta;
      if ("cause" in error) errorDetails.cause = error.cause;
    }

    console.error("Error fetching transactions:", errorDetails);
    res.status(500).json({
      message: "Failed to fetch transactions",
    });
  }
});

const transactionSchema = z.object({
  description: z.string().trim().min(1),
  amount: z.number().positive(),
  type: z.enum(["INCOME", "EXPENSE"]),
  category: z.string().trim().min(1),
  date: z.iso.datetime(),
});

app.post("/api/transactions", async (req, res) => {
  const result = transactionSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Invalid transaction details",
      errors: result.error.flatten(),
    });
  }

  try {
    const transaction = await prisma.transaction.create({
      data: {
        ...result.data,
        amount: result.data.amount,
        date: new Date(result.data.date),
      },
    });

    return res.status(201).json(transaction);
  } catch (error) {
    console.error("Error creating transaction:", error);

    return res.status(500).json({
      message: "Failed to create transaction",
    });
  }
});

app.put("/api/transactions/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      message: "Invalid transaction ID",
    });
  }

  const result = transactionSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Invalid transaction details",
      errors: result.error.flatten(),
    });
  }

  try {
    const transaction = await prisma.transaction.update({
      where: { id },
      data: {
        ...result.data,
        date: new Date(result.data.date),
      },
    });

    return res.json({
      message: "Transaction updated successfully",
      transaction,
    });
  } catch (error) {
    console.error("Error updating transaction:", error);

    return res.status(404).json({
      message: "Transaction not found",
    });
  }
});


app.delete("/api/transactions/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      message: "Invalid transaction ID",
    });
  }

  try {
    const transaction = await prisma.transaction.delete({
      where: { id },
    });

    return res.json({
      message: "Transaction deleted successfully",
      transaction,
    });
  } catch (error) {
    console.error("Error deleting transaction:", error);

    return res.status(404).json({
      message: "Transaction not found",
    });
  }
});

const aiPredictionSchema = z.object({
  description: z.string().trim().min(2).max(500),
});

app.post("/api/ai/predict-category", async (req, res) => {
  const result = aiPredictionSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Invalid transaction description",
      errors: result.error.flatten(),
    });
  }

  try {
    const prediction = await predictTransactionCategory(
      result.data.description
    );

    return res.json(prediction);
  } catch (error) {
    console.error("AI prediction error:", error);

    return res.status(503).json({
      message: "AI service is currently unavailable",
    });
  }
});
app.listen(PORT, () => {
  console.log(`FinSight API running at http://localhost:${PORT}`);
});

