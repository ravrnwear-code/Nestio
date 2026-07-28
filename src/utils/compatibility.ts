import { RoommateProfile } from '../types';

export function calculateCompatibilityScore(
  profileA: Partial<RoommateProfile>,
  profileB: RoommateProfile
): number {
  let totalPoints = 0;
  let maxPoints = 100;

  // 1. Budget compatibility (25 pts)
  const budgetA = profileA.budget || 1200;
  const budgetB = profileB.budget;
  const diff = Math.abs(budgetA - budgetB);
  if (diff <= 100) totalPoints += 25;
  else if (diff <= 250) totalPoints += 18;
  else if (diff <= 400) totalPoints += 10;
  else totalPoints += 4;

  // 2. Sleeping habits (20 pts)
  if (profileA.sleepingHabits && profileB.sleepingHabits) {
    if (profileA.sleepingHabits === profileB.sleepingHabits) totalPoints += 20;
    else if (profileA.sleepingHabits === 'Flexible' || profileB.sleepingHabits === 'Flexible') totalPoints += 15;
    else totalPoints += 5; // Early bird vs Night owl
  } else {
    totalPoints += 15;
  }

  // 3. Cleanliness closeness (20 pts)
  const cleanA = profileA.cleanliness || 4;
  const cleanB = profileB.cleanliness;
  const cleanDiff = Math.abs(cleanA - cleanB);
  if (cleanDiff === 0) totalPoints += 20;
  else if (cleanDiff === 1) totalPoints += 15;
  else if (cleanDiff === 2) totalPoints += 8;

  // 4. Smoking preference (15 pts)
  if (profileA.smokingPref && profileB.smokingPref) {
    if (profileA.smokingPref === profileB.smokingPref) totalPoints += 15;
    else if (profileA.smokingPref === 'Non-Smoker' && profileB.smokingPref === 'Smoker') totalPoints += 0;
    else totalPoints += 8;
  } else {
    totalPoints += 12;
  }

  // 5. University / Major overlap (10 pts)
  if (profileA.university && profileB.university) {
    if (profileA.university.toLowerCase().includes(profileB.university.toLowerCase()) ||
        profileB.university.toLowerCase().includes(profileA.university.toLowerCase())) {
      totalPoints += 10;
    } else {
      totalPoints += 5;
    }
  } else {
    totalPoints += 5;
  }

  // 6. Shared Hobbies (10 pts)
  if (profileA.hobbies && profileB.hobbies) {
    const shared = profileA.hobbies.filter(h => profileB.hobbies.includes(h));
    totalPoints += Math.min(10, shared.length * 3 + 2);
  } else {
    totalPoints += 6;
  }

  return Math.min(99, Math.max(60, totalPoints));
}
