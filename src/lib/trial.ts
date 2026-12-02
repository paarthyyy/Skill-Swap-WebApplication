export const TRIAL_LENGTH_DAYS = 7;

export function getTrialState(trialEndsAt: string, now = new Date()) {
  const end = new Date(trialEndsAt);
  const millisecondsLeft = end.getTime() - now.getTime();
  const daysRemaining = Math.max(0, Math.ceil(millisecondsLeft / 86_400_000));
  const isExpired = millisecondsLeft <= 0;
  const elapsedDays = Math.min(TRIAL_LENGTH_DAYS, Math.max(0, TRIAL_LENGTH_DAYS - daysRemaining));

  return {
    daysRemaining,
    isExpired,
    progress: Math.round((elapsedDays / TRIAL_LENGTH_DAYS) * 100),
    endDate: end.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }),
  };
}
