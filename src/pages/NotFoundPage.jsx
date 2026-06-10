import { Link } from 'react-router-dom';
import Button from '../components/common/Button';

function NotFoundPage() {
  return (
    <div className="flex flex-col items-center gap-4 py-24 text-center">
      <h1 className="text-4xl font-bold text-gray-900">404</h1>
      <p className="text-sm text-gray-500">요청하신 페이지를 찾을 수 없습니다.</p>
      <Link to="/">
        <Button variant="secondary">홈으로 돌아가기</Button>
      </Link>
    </div>
  );
}

export default NotFoundPage;
