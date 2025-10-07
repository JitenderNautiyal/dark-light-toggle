const toggleBtn = document.getElementById('toggle-btn');
let darkMode = false;

toggleBtn.addEventListener('click', () => {
  darkMode = !darkMode;

  if (darkMode) {
    document.documentElement.style.setProperty('--bg-color', '#121212');
    document.documentElement.style.setProperty('--text-color', '#ffffff');
    document.documentElement.style.setProperty('--btn-bg', '#ffffff');
    document.documentElement.style.setProperty('--btn-text', '#000000');
    toggleBtn.textContent = '☀️ Light Mode';
  } else {
    document.documentElement.style.setProperty('--bg-color', '#ffffff');
    document.documentElement.style.setProperty('--text-color', '#000000');
    document.documentElement.style.setProperty('--btn-bg', '#000000');
    document.documentElement.style.setProperty('--btn-text', '#ffffff');
    toggleBtn.textContent = '🌙 Dark Mode';
  }
});
