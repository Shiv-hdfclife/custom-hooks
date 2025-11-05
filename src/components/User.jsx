import { useFetch } from '../hooks/useFetch';

export const Users = () => {
  const { data, loading, error } = useFetch('https://jsonplaceholder.typicode.com/users');

  if (loading) return <p>Loading users...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Users</h2>
      {data.slice(0, 5).map((user) => (
        <div key={user.id} className="border p-2 mb-2 rounded bg-gray-100">
          <h3 className="font-semibold">{user.name}</h3>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
};
