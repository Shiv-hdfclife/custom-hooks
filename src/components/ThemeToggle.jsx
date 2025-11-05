import { useLocalStorage } from '../hooks/useLocalStorage';

export const ThemeToggle = () => {
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <div className={`p-4 ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-black'}`}>
      <p>Current Theme: {theme}</p>
      <button onClick={toggleTheme} className="border px-4 py-2 rounded mt-2">
        Toggle Theme
      </button>
    </div>
  );
};
