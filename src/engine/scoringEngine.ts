export type AssessmentItem = {
  id: number;
  name: string;
  selfImpact: number;
  socialImpact: number;
  diagnosisWeight: number;
};

export type ScoreResult = {
  score: number;
  severity: "Low" | "Moderate" | "High" | "Severe";
};

export function calculateScore(items: AssessmentItem[]): ScoreResult {
  if (items.length === 0) {
    return { score: 0, severity: "Low" };
  }

  let total = 0;

  items.forEach((item) => {
    const weighted =
      item.selfImpact * 0.4 +
      item.socialImpact * 0.3 +
      item.diagnosisWeight * 0.3;
    total += weighted;
  });

  const score = Math.round(total / items.length);

  const severity: ScoreResult["severity"] =
    score > 80 ? "Severe" :
    score > 60 ? "High" :
    score > 40 ? "Moderate" :
    "Low";

  return { score, severity };
}
