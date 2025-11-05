import { useFetch } from '../hooks/useFetch';

export const Posts = () => {
  const { data, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts');

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Posts</h2>
      {data.slice(0, 5).map((post) => (
        <div key={post.id} className="border p-2 mb-2 rounded bg-gray-100">
          <h3 className="font-semibold">{post.title}</h3>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
};
