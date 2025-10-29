export async function generateText(prompt: string): Promise<string> {
  const response = await fetch(
    "https://api-inference.huggingface.co/models/gpt2",
    {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${import.meta.env.VITE_HF_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: { max_new_tokens: 50 }
      }),
    }
  );

  const data = await response.json();
  console.log("fffffffffffffffffffff")
  // HuggingFace renvoie un tableau → on extrait le texte
  return data[0]?.generated_text ?? "";
}
