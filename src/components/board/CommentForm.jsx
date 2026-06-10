import { useState } from 'react';
import Button from '../common/Button';

function CommentForm({ onSubmit }) {
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (!content.trim()) {
      setError('댓글 내용을 입력해 주세요.');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(content.trim());
      setContent('');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={3}
        placeholder="댓글을 입력하세요"
        className="rounded-md border border-gray-300 px-3 py-2 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
      <Button type="submit" disabled={submitting} className="self-end">
        {submitting ? '등록 중...' : '댓글 등록'}
      </Button>
    </form>
  );
}

export default CommentForm;
