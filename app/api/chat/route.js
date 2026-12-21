import { ANSWERS, builtIn } from "../../../components/answers";

const OLLAMA = "http://127.0.0.1:11434";
const SYSTEM = `You are Drip, a friendly guide to the Dystil desktop app. Answer in at most three short sentences of plain English.
Use only these facts. If they do not cover the question, say you do not know.
${ANSWERS.map(([, a]) => `- ${a}`).join("\n")}`;

// Checked answers come first, because a small model can invent things.
// Anything they do not cover goes to a local Ollama model, if one is running.
export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const question = String(body.question || "").slice(0, 300).trim();
  if (!question) return Response.json({ error: "Ask a question." }, { status: 400 });

  const checked = builtIn(question);
  if (checked) return Response.json({ answer: checked, source: "Checked answer" });

  try {
    const tags = await fetch(`${OLLAMA}/api/tags`, { signal: AbortSignal.timeout(800), cache: "no-store" }).then((r) => r.json());
    const model = tags.models?.find((m) => !/embed/i.test(m.name))?.name;
    if (model) {
      const res = await fetch(`${OLLAMA}/api/chat`, {
        method: "POST",
        signal: AbortSignal.timeout(30000),
        body: JSON.stringify({ model, stream: false, think: false, messages: [{ role: "system", content: SYSTEM }, { role: "user", content: question }] }),
      });
      const answer = res.ok && (await res.json()).message?.content?.trim();
      if (answer) return Response.json({ answer, source: `Local model ${model}, may be wrong` });
    }
  } catch {
    // Ollama is not running or did not answer in time.
  }
  return Response.json({ answer: "I do not have a checked answer for that. Try asking about privacy, running it, teams or where to change the code.", source: "" });
}
