
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export type Transaction = {
  id: number;
  description: string;
  amount: string;
  type: "INCOME" | "EXPENSE";
  category: string;
  date: string;
  createdAt: string;
  updatedAt: string;
};

export const getTransactions = async (): Promise<Transaction[]> => {
  const response = await API.get<Transaction[]>("/transactions");
  return response.data;
};

export type NewTransaction = {
  description: string;
  amount: number;
  type: "INCOME" | "EXPENSE";
  category: string;
  date: string;
};

export const createTransaction = async (
  transaction: NewTransaction
): Promise<Transaction> => {
  const response = await API.post<Transaction>(
    "/transactions",
    transaction
  );
  return response.data;
};

export const deleteTransaction = async (id: number): Promise<void> => {
  await API.delete(`/transactions/${id}`);
};
export const updateTransaction = async (
  id: number,
  transaction: NewTransaction
): Promise<Transaction> => {
  const response = await API.put(`/transactions/${id}`, transaction);
  return response.data;
};

export type CategoryPrediction = {
  description: string;
  predicted_category: string;
};

export const predictTransactionCategory = async (
  description: string
): Promise<CategoryPrediction> => {
  const response = await API.post<CategoryPrediction>(
    "/ai/predict-category",
    { description }
  );

  return response.data;
};