
import "dotenv/config";
import express from "express";
import cors from "cors";
import { prisma } from "./lib/prisma.js";
import { z } from "zod";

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
    console.error("Error fetching transactions:", error);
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


app.listen(PORT, () => {
  console.log(`FinSight API running at http://localhost:${PORT}`);
});

