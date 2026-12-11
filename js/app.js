// Shared helpers for the prototype.
// Data is stored in localStorage for demonstration only.

const STORAGE_KEY = "skillbridge_progress";

function getProgress() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : { completedCourses: [], badges: [], quizScores: {} };
}

function saveProgress(progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

// Expose to other scripts
window.SkillBridge = { getProgress, saveProgress };