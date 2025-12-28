import { classifyTask } from "../services/classification.service.js";

test("detects scheduling and high priority", () => {
  const result = classifyTask("urgent meeting today");
  expect(result.category).toBe("scheduling");
  expect(result.priority).toBe("high");
});

test("detects finance category", () => {
  const result = classifyTask("invoice payment");
  expect(result.category).toBe("finance");
});

test("default priority low", () => {
  const result = classifyTask("read documentation");
  expect(result.priority).toBe("low");
});
