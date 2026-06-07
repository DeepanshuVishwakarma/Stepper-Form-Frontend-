export function answersToMap(answers = []) {
  const map = {};
  for (const answer of answers) {
    map[answer.fieldKey] = answer.value ?? "";
  }
  return map;
}

export function getDefaultValuesForStep(step, answers = []) {
  const map = answersToMap(answers);
  const defaults = {};
  for (const field of step.fields) {
    const value = map[field.fieldKey];
    defaults[field.fieldKey] =
      value !== undefined && value !== null ? String(value) : "";
  }
  return defaults;
}

export function sortSteps(steps = []) {
  return [...steps].sort((a, b) => a.order - b.order);
}
