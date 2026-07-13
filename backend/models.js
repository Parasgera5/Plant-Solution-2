import dotenv from 'dotenv';
dotenv.config(); // Load environment variables immediately



const API_KEY = process.env.GEMINI_API_KEY;

async function listModels() {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`
  );

  const data = await response.json();
  console.log(data);
  for (const model of data.models) {
  console.log(model.name);
}
}

listModels();