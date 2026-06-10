import { useCallback, useEffect, useState } from 'react';
import { fetchComments } from '../services/comments';

export function useComments(postId) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const reload = useCallback(() => {
    setLoading(true);
    setError('');
    return fetchComments(postId)
      .then(setComments)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [postId]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { comments, setComments, loading, error, reload };
}
