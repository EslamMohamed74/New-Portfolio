// Career start: July 2020 (month is 0-indexed)
const CAREER_START = new Date(2020, 6, 1);

export const getYearsOfExperience = (now = new Date()): number => {
  let years = now.getFullYear() - CAREER_START.getFullYear();

  // Subtract 1 if this year's anniversary has not been reached yet
  if (now.getMonth() < CAREER_START.getMonth()) {
    years--;
  }

  return Math.max(years, 1);
};
