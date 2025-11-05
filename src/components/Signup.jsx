import { useForm } from '../hooks/useForm';

export const Signup = () => {
  const { values, handleChange, resetForm } = useForm({ name: '', email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Welcome, ${values.name}!`);
    resetForm();
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 space-y-3">
      <h2 className="text-xl font-bold">Signup</h2>
      <input name="name" value={values.name} onChange={handleChange} placeholder="Name" className="border p-2 w-full" />
      <input name="email" value={values.email} onChange={handleChange} placeholder="Email" className="border p-2 w-full" />
      <input name="password" value={values.password} onChange={handleChange} placeholder="Password" type="password" className="border p-2 w-full" />
      <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">Signup</button>
    </form>
  );
};
