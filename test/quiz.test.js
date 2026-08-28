import test from "node:test";
import assert from "node:assert/strict";
import { parseQuizResponse, quizToPlainText } from "../src/utils/quiz.js";

const question = (number) => ({
  question: `Pregunta ${number}`,
  options: [
    { id: "A", label: "Opción A" },
    { id: "B", label: "Opción B" },
    { id: "C", label: "Opción C" },
    { id: "D", label: "Opción D" },
  ],
  correctOptionId: "A",
  explanation: "Explicación",
});

test("interpreta un quiz JSON aunque venga dentro de un bloque de código", () => {
  const response = `\`\`\`json\n${JSON.stringify({ questions: [question(1), question(2), question(3)] })}\n\`\`\``;
  const quiz = parseQuizResponse(response);

  assert.equal(quiz.questions.length, 3);
  assert.match(quizToPlainText(quiz), /Respuesta: Opción A/);
});

test("rechaza quizzes sin suficientes preguntas válidas", () => {
  assert.throws(
    () => parseQuizResponse(JSON.stringify({ questions: [question(1)] })),
    /suficientes preguntas/,
  );
});

