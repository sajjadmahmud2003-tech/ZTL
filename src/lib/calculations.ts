export type SkillRequirementType = "required" | "preferred";

export interface DemandPostingSkill {
  posting_id: string;
  skill_id: string;
  level: number;
  type: SkillRequirementType;
  posted_at: string;
  status: string;
}

export interface SkillDemandSummary {
  skill_id: string;
  demand: number;
  targetLevel: number;
  postingCount: number;
  postingIds: string[];
}

export interface AlignmentResult {
  score: number | null;
  label: string;
  totalDemand: number;
  weightedCoverage: number;
}

export interface ProgramGapItem {
  skill_id: string;
  name_en: string;
  name_bn: string;
  category: string;
  demand: number;
  targetLevel: number;
  taughtLevel: number;
  coverage: number;
  priority: number;
  status: "covered" | "partial" | "missing";
  postingCount: number;
  postingIds: string[];
}

export interface StudentMatchRequirement {
  skill_id: string;
  skillName?: string;
  skillNameBn?: string;
  requiredLevel: number;
  type: SkillRequirementType;
}

export interface StudentMatchBreakdownItem {
  skill_id: string;
  skillName: string;
  skillNameBn: string;
  type: SkillRequirementType;
  typeWeight: number;
  requiredLevel: number;
  studentLevel: number;
  matchedLevel: number;
  earnedWeighted: number;
  possibleWeighted: number;
  missingGap: number;
}

export interface StudentMatchResult {
  matchPercent: number | null;
  label: string;
  numerator: number;
  denominator: number;
  breakdown: StudentMatchBreakdownItem[];
  missingSkills: StudentMatchBreakdownItem[];
}

export interface OutcomeRecordInput {
  student_id: string;
  status: "employed" | "further_study" | "unemployed" | "seeking" | "no_response";
  months_to_job: number | null;
  consent_outcomes: boolean | number;
}

export interface PlacementMetricsResult {
  placementRate: number | null;
  label: string;
  responseRate: number;
  cohortSize: number;
  consentedCount: number;
  responded: number;
  employed: number;
  furtherStudy: number;
  seeking: number;
  avgMonthsToJob: number | null;
  privacyProtected: boolean;
}

export function getTypeWeight(type: SkillRequirementType): number {
  return type === "required" ? 2 : 1;
}

export function getRecencyWeight(
  postedAt: string | Date,
  referenceDate: Date = new Date()
): number {
  const postedMs =
    postedAt instanceof Date ? postedAt.getTime() : new Date(postedAt).getTime();
  if (Number.isNaN(postedMs)) return 0;
  const ageDays = (referenceDate.getTime() - postedMs) / (1000 * 60 * 60 * 24);
  if (ageDays <= 30) return 1.0;
  if (ageDays <= 90) return 0.5;
  return 0;
}

export function computeMedian(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) {
    return sorted[mid];
  }
  return (sorted[mid - 1] + sorted[mid]) / 2;
}

export function computeSkillDemandMap(
  postingSkills: DemandPostingSkill[],
  referenceDate: Date = new Date()
): Map<string, SkillDemandSummary> {
  const grouped = new Map<
    string,
    {
      demand: number;
      activeLevels: number[];
      postingIds: Set<string>;
    }
  >();

  for (const row of postingSkills) {
    if (row.status !== "approved") continue;
    const recency = getRecencyWeight(row.posted_at, referenceDate);
    const weight = getTypeWeight(row.type);
    const contribution = weight * recency;

    let entry = grouped.get(row.skill_id);
    if (!entry) {
      entry = { demand: 0, activeLevels: [], postingIds: new Set<string>() };
      grouped.set(row.skill_id, entry);
    }

    entry.demand += contribution;
    if (recency > 0) {
      entry.activeLevels.push(row.level);
      entry.postingIds.add(row.posting_id);
    }
  }

  const result = new Map<string, SkillDemandSummary>();
  for (const [skill_id, entry] of grouped.entries()) {
    const targetLevel =
      entry.activeLevels.length > 0
        ? Math.ceil(computeMedian(entry.activeLevels))
        : 0;
    result.set(skill_id, {
      skill_id,
      demand: Number(entry.demand.toFixed(4)),
      targetLevel,
      postingCount: entry.postingIds.size,
      postingIds: Array.from(entry.postingIds),
    });
  }
  return result;
}

export function computeCoverage(taughtLevel: number, targetLevel: number): number {
  if (targetLevel <= 0) return 1;
  if (taughtLevel <= 0) return 0;
  return Math.min(taughtLevel / targetLevel, 1);
}

export function computeGapPriority(demand: number, coverage: number): number {
  return Number((demand * (1 - coverage)).toFixed(4));
}

export function computeAlignmentScore(
  items: Array<{ demand: number; coverage: number }>
): AlignmentResult {
  let totalDemand = 0;
  let weightedCoverage = 0;
  for (const item of items) {
    if (item.demand <= 0) continue;
    totalDemand += item.demand;
    weightedCoverage += item.demand * item.coverage;
  }

  if (totalDemand <= 0) {
    return {
      score: null,
      label: "Not enough data",
      totalDemand: 0,
      weightedCoverage: 0,
    };
  }

  const raw = (100 * weightedCoverage) / totalDemand;
  const score = Math.floor(raw + 0.5 + 1e-9);
  return {
    score,
    label: `${score}`,
    totalDemand: Number(totalDemand.toFixed(4)),
    weightedCoverage: Number(weightedCoverage.toFixed(4)),
  };
}

export function computeProgramGaps(params: {
  skills: Array<{ id: string; name_en: string; name_bn: string; category: string }>;
  demandMap: Map<string, SkillDemandSummary>;
  taughtLevelMap: Map<string, number>;
}): {
  alignment: AlignmentResult;
  gaps: ProgramGapItem[];
  counts: { covered: number; partial: number; missing: number };
} {
  const gaps: ProgramGapItem[] = [];
  let covered = 0;
  let partial = 0;
  let missing = 0;

  for (const skill of params.skills) {
    const demandInfo = params.demandMap.get(skill.id);
    if (!demandInfo || demandInfo.demand <= 0 || demandInfo.targetLevel <= 0) {
      continue;
    }
    const taughtLevel = params.taughtLevelMap.get(skill.id) ?? 0;
    const coverage = computeCoverage(taughtLevel, demandInfo.targetLevel);
    const priority = computeGapPriority(demandInfo.demand, coverage);

    let status: "covered" | "partial" | "missing";
    if (coverage >= 1) {
      status = "covered";
      covered++;
    } else if (coverage > 0) {
      status = "partial";
      partial++;
    } else {
      status = "missing";
      missing++;
    }

    gaps.push({
      skill_id: skill.id,
      name_en: skill.name_en,
      name_bn: skill.name_bn,
      category: skill.category,
      demand: demandInfo.demand,
      targetLevel: demandInfo.targetLevel,
      taughtLevel,
      coverage: Number(coverage.toFixed(4)),
      priority,
      status,
      postingCount: demandInfo.postingCount,
      postingIds: demandInfo.postingIds,
    });
  }

  gaps.sort((a, b) => b.priority - a.priority || b.demand - a.demand);
  const alignment = computeAlignmentScore(gaps);

  return {
    alignment,
    gaps,
    counts: { covered, partial, missing },
  };
}

export function computeStudentMatch(
  requirements: StudentMatchRequirement[],
  studentSkillMap: Map<string, number>
): StudentMatchResult {
  let numerator = 0;
  let denominator = 0;
  const breakdown: StudentMatchBreakdownItem[] = [];

  for (const req of requirements) {
    const typeWeight = getTypeWeight(req.type);
    const studentLevel = Math.max(0, studentSkillMap.get(req.skill_id) ?? 0);
    const matchedLevel = Math.min(studentLevel, req.requiredLevel);
    const earnedWeighted = matchedLevel * typeWeight;
    const possibleWeighted = req.requiredLevel * typeWeight;

    numerator += earnedWeighted;
    denominator += possibleWeighted;

    breakdown.push({
      skill_id: req.skill_id,
      skillName: req.skillName ?? req.skill_id,
      skillNameBn: req.skillNameBn ?? req.skillName ?? req.skill_id,
      type: req.type,
      typeWeight,
      requiredLevel: req.requiredLevel,
      studentLevel,
      matchedLevel,
      earnedWeighted,
      possibleWeighted,
      missingGap: Math.max(0, req.requiredLevel - studentLevel),
    });
  }

  if (denominator <= 0) {
    return {
      matchPercent: null,
      label: "Not enough data",
      numerator: 0,
      denominator: 0,
      breakdown,
      missingSkills: [],
    };
  }

  const raw = (100 * numerator) / denominator;
  const matchPercent = Math.floor(raw + 0.5 + 1e-9);
  const missingSkills = breakdown
    .filter((b) => b.missingGap > 0)
    .sort((a, b) => b.missingGap * b.typeWeight - a.missingGap * a.typeWeight);

  return {
    matchPercent,
    label: `${matchPercent}%`,
    numerator,
    denominator,
    breakdown,
    missingSkills,
  };
}

export function computePlacementMetrics(
  records: OutcomeRecordInput[],
  totalCohortSize?: number
): PlacementMetricsResult {
  const consented = records.filter((r) => Boolean(r.consent_outcomes));
  const cohortSize = totalCohortSize ?? records.length;
  const respondedList = consented.filter((r) => r.status !== "no_response");
  const responded = respondedList.length;
  const responseRate =
    cohortSize > 0 ? Math.floor((100 * responded) / cohortSize + 0.5 + 1e-9) : 0;

  if (responded < 5) {
    return {
      placementRate: null,
      label: "Not enough data",
      responseRate,
      cohortSize,
      consentedCount: consented.length,
      responded,
      employed: 0,
      furtherStudy: 0,
      seeking: 0,
      avgMonthsToJob: null,
      privacyProtected: true,
    };
  }

  const furtherStudy = respondedList.filter((r) => r.status === "further_study").length;
  const employedList = respondedList.filter((r) => r.status === "employed");
  const employed = employedList.length;
  const seeking = respondedList.filter(
    (r) => r.status === "unemployed" || r.status === "seeking"
  ).length;
  const denom = responded - furtherStudy;

  if (denom <= 0) {
    return {
      placementRate: null,
      label: "Not enough data",
      responseRate,
      cohortSize,
      consentedCount: consented.length,
      responded,
      employed,
      furtherStudy,
      seeking,
      avgMonthsToJob: null,
      privacyProtected: false,
    };
  }

  const placementRate = Math.floor((100 * employed) / denom + 0.5 + 1e-9);
  const jobTimes = employedList
    .map((r) => r.months_to_job)
    .filter((m): m is number => typeof m === "number" && Number.isFinite(m));
  const avgMonthsToJob =
    jobTimes.length > 0
      ? Number((jobTimes.reduce((a, b) => a + b, 0) / jobTimes.length).toFixed(1))
      : null;

  return {
    placementRate,
    label: `${placementRate}%`,
    responseRate,
    cohortSize,
    consentedCount: consented.length,
    responded,
    employed,
    furtherStudy,
    seeking,
    avgMonthsToJob,
    privacyProtected: false,
  };
}
