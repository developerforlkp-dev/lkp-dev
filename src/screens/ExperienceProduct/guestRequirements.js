export function getGuestRequirementItems(groups) {
  const questions = [];
  for (const group of Array.isArray(groups) ? groups : []) {
    if (!Array.isArray(group?.questions)) continue;
    for (const entry of group.questions) {
      const title = entry?.question?.title;
      const answer = entry?.answer;
      if (typeof title === "string" && title.trim() && answer?.fieldType === "boolean" && typeof answer.valueBool === "boolean") {
        questions.push({ title, valueText: answer.valueBool ? "Yes" : "No" });
      }
    }
  }
  return questions.length ? [{ questions }] : [];
}
