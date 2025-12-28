const CATEGORY_KEYWORDS = {
  scheduling: ["meeting", "schedule", "call", "appointment", "deadline"],
  finance: ["payment", "invoice", "bill", "budget", "expense"],
  technical: ["bug", "fix", "error", "install", "repair"],
  safety: ["safety", "hazard", "inspection", "ppe"]
};

const PRIORITY_KEYWORDS = {
  high: ["urgent", "asap", "today", "critical", "emergency"],
  medium: ["soon", "important", "this week"]
};

const ACTIONS = {
  scheduling: ["Block calendar", "Send invite", "Prepare agenda"],
  finance: ["Check budget", "Generate invoice"],
  technical: ["Diagnose issue", "Assign technician"],
  safety: ["Conduct inspection", "Notify supervisor"]
};

export function classifyTask(text) {
  const lower = text.toLowerCase();

  let category = "general";
  for (const [key, words] of Object.entries(CATEGORY_KEYWORDS)) {
    if (words.some(w => lower.includes(w))) {
      category = key;
      break;
    }
  }

  let priority = "low";
  for (const [key, words] of Object.entries(PRIORITY_KEYWORDS)) {
    if (words.some(w => lower.includes(w))) {
      priority = key;
      break;
    }
  }

  const entities = {
    dates: text.match(/\b(today|tomorrow|\d{1,2}\/\d{1,2})\b/i) || [],
    people: text.match(/with\s+(\w+)/i)?.[1] || null
  };

  return {
    category,
    priority,
    extracted_entities: entities,
    suggested_actions: ACTIONS[category] || []
  };
}
