// modules/storage.js

// Save data to localStorage
export function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// Load data from localStorage
export function loadData(key) {
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : [];
}
