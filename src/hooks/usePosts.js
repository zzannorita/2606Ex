import { useEffect, useState } from 'react';
import { fetchPosts } from '../services/posts';

const PAGE_SIZE = 10;

export function usePosts(page = 1) {
  const [posts, setPosts] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    fetchPosts({ page, limit: PAGE_SIZE })
      .then(({ data, count: total }) => {
        if (!active) return;
        setPosts(data);
        setCount(total ?? 0);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [page]);

  return { posts, count, pageSize: PAGE_SIZE, loading, error };
}
