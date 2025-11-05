import { useForm } from '../hooks/useForm';

export const Login = () => {
  const { values, handleChange, resetForm } = useForm({ email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Logged in as ${values.email}`);
    resetForm();
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 space-y-3">
      <h2 className="text-xl font-bold">Login</h2>
      <input name="email" value={values.email} onChange={handleChange} placeholder="Email" className="border p-2 w-full" />
      <input name="password" value={values.password} onChange={handleChange} placeholder="Password" type="password" className="border p-2 w-full" />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Login</button>
    </form>
  );
};
