/**
 * Scoring utility functions to grade website parameters.
 * Calculates mathematical grades for accessibility, usability, mobile responsiveness,
 * and conversion clarity based on the number and severity of logged issues.
 */

export interface IssueScoringMetrics {
  severityHighCount: number;
  severityMediumCount: number;
  severityLowCount: number;
}

/**
 * Calculates a numerical score out of 100 based on standard deductions.
 * Deductions: High = -12 points, Medium = -6 points, Low = -2 points.
 * Minimum score is capped at 10.
 */
export function calculateSectionScore(metrics: IssueScoringMetrics, baselineScore: number = 100): number {
  const highDeduction = metrics.severityHighCount * 12;
  const mediumDeduction = metrics.severityMediumCount * 6;
  const lowDeduction = metrics.severityLowCount * 2;
  
  const totalDeductions = highDeduction + mediumDeduction + lowDeduction;
  const rawScore = baselineScore - totalDeductions;
  
  return Math.max(10, Math.min(100, rawScore));
}
