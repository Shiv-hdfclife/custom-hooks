import { useState } from 'react';
import { Posts } from './components/Post';
import { Users } from './components/User';
import { Login } from './components/Login';
import { Signup } from './components/Signup';
import { ThemeToggle } from './components/ThemeToggle';
import { useWindowSize } from './hooks/useWindowSize';

export default function App() {
  const [page, setPage] = useState('posts');
  const { width, height } = useWindowSize();

  return (
    <div className="min-h-screen p-4">
      <nav className="flex gap-4 mb-6 border-b pb-2">
        <button onClick={() => setPage('posts')}>📄 Posts</button>
        <button onClick={() => setPage('users')}>👤 Users</button>
        <button onClick={() => setPage('login')}>🔑 Login</button>
        <button onClick={() => setPage('signup')}>📝 Signup</button>
        <button onClick={() => setPage('theme')}>🎨 Theme</button>
      </nav>

      {page === 'posts' && <Posts />}
      {page === 'users' && <Users />}
      {page === 'login' && <Login />}
      {page === 'signup' && <Signup />}
      {page === 'theme' && <ThemeToggle />}

      <div className="mt-6 text-center text-sm">
        <p>📏 Window size: {width} × {height}</p>
        <p>{width < 768 ? 'Mobile View' : 'Desktop View'}</p>
      </div>
    </div>
  );
}
