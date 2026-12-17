
import axios from "axios";

const AI_SERVICE_URL =
  process.env.AI_SERVICE_URL ?? "http://127.0.0.1:8000";

interface CategoryPrediction {
  description: string;
  predicted_category: string;
}

export async function predictTransactionCategory(
  description: string
): Promise<CategoryPrediction> {
  const response = await axios.post<CategoryPrediction>(
    `${AI_SERVICE_URL}/predict-category`,
    { description },
    { timeout: 5000 }
  );

  return response.data;
}

