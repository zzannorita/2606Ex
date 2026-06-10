import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { useAuth } from '../hooks/useAuth';
import { changePassword } from '../services/auth';
import { fetchMyPosts } from '../services/posts';
import { fetchMyInquiries, fetchMyInquiry } from '../services/inquiries';
import { fetchLikedPosts } from '../services/likes';
import { checkNicknameAvailable, updateProfile, uploadAvatar } from '../services/profiles';

const TABS = [
  { id: 'profile', label: '내 프로필' },
  { id: 'activity', label: '내 활동' },
  { id: 'security', label: '계정 보안' },
];

/* ─── 공용 유틸 ─── */
function formatDate(v) {
  return new Date(v).toLocaleDateString('ko-KR');
}

function StatusBadge({ status }) {
  const ok = status === 'answered';
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${ok ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
      {ok ? '답변완료' : '대기중'}
    </span>
  );
}

/* ─── 문의 상세 모달 ─── */
function InquiryModal({ inquiry, onClose }) {
  if (!inquiry) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white shadow-xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h2 className="font-semibold text-gray-900">{inquiry.title}</h2>
          <button type="button" onClick={onClose} className="text-xl leading-none text-gray-400 hover:text-gray-600">×</button>
        </div>
        <div className="px-6 py-4 flex flex-col gap-4">
          <p className="text-sm text-gray-700 whitespace-pre-wrap">{inquiry.content}</p>
          {inquiry.answer ? (
            <div className="rounded-lg bg-blue-50 p-4">
              <p className="text-xs font-medium text-blue-500 mb-1">답변</p>
              <p className="text-sm text-gray-700 whitespace-pre-wrap">{inquiry.answer}</p>
              <p className="mt-2 text-xs text-gray-400">{formatDate(inquiry.answered_at)}</p>
            </div>
          ) : (
            <p className="text-center text-sm text-gray-400 py-2">아직 답변이 등록되지 않았습니다.</p>
          )}
        </div>
        <div className="border-t px-6 py-4 flex justify-end">
          <Button type="button" onClick={onClose} className="bg-gray-100 text-gray-700 hover:bg-gray-200">닫기</Button>
        </div>
      </div>
    </div>
  );
}

/* ─── 탭 1: 내 프로필 ─── */
function ProfileTab({ user, profile, refreshProfile }) {
  const [nickname, setNickname] = useState(profile?.nickname ?? '');
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatar_url ?? null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [pendingFile, setPendingFile] = useState(null);
  const [nicknameError, setNicknameError] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef(null);

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { setError('이미지 파일만 업로드할 수 있습니다.'); return; }
    if (file.size > 2 * 1024 * 1024) { setError('파일 크기는 2MB 이하여야 합니다.'); return; }
    setError('');
    setPendingFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage(''); setError('');
    const trimmed = nickname.trim();
    if (!trimmed) { setNicknameError('닉네임을 입력해 주세요.'); return; }
    if (trimmed.length < 2) { setNicknameError('닉네임은 2자 이상이어야 합니다.'); return; }
    if (trimmed.length > 20) { setNicknameError('닉네임은 20자 이하여야 합니다.'); return; }

    setSubmitting(true);
    try {
      if (trimmed !== profile?.nickname) {
        const available = await checkNicknameAvailable(trimmed, user.id);
        if (!available) { setNicknameError('이미 사용 중인 닉네임입니다.'); return; }
      }
      let newAvatarUrl = avatarUrl;
      if (pendingFile) {
        newAvatarUrl = await uploadAvatar(user.id, pendingFile);
        setPendingFile(null); setAvatarUrl(newAvatarUrl); setPreviewUrl(null);
      }
      await updateProfile(user.id, { nickname: trimmed, avatar_url: newAvatarUrl });
      await refreshProfile();
      setMessage('프로필이 저장되었습니다.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  const displaySrc = previewUrl ?? avatarUrl;
  const initial = (nickname || profile?.nickname || '?')[0].toUpperCase();

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-sm" noValidate>
      {/* 아바타 */}
      <div className="flex flex-col items-center gap-2">
        <button type="button" onClick={() => fileInputRef.current?.click()}
          className="group relative flex h-24 w-24 items-center justify-center rounded-full bg-primary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">
          {displaySrc
            ? <img src={displaySrc} alt="프로필" className="h-full w-full rounded-full object-cover" />
            : <span className="text-3xl font-bold text-white select-none">{initial}</span>}
          <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
            <span className="text-xs font-medium text-white">변경</span>
          </div>
        </button>
        <p className="text-xs text-gray-400">이미지를 클릭하여 변경 (최대 2MB)</p>
        <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
      </div>

      {/* 이메일 (읽기 전용) */}
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-gray-700">이메일</p>
        <p className="h-11 flex items-center rounded-md border border-gray-200 bg-gray-50 px-3 text-sm text-gray-500">{user?.email}</p>
      </div>

      {/* 닉네임 */}
      <div className="flex flex-col gap-1">
        <Input id="nickname" label="닉네임" value={nickname}
          onChange={(e) => { setNickname(e.target.value); setNicknameError(''); }} required maxLength={20} />
        {nicknameError && <p className="text-sm text-red-500">{nicknameError}</p>}
      </div>

      {message && <p className="text-sm text-primary">{message}</p>}
      {error && <p className="text-sm text-red-500">{error}</p>}
      <Button type="submit" disabled={submitting} className="self-end px-8">{submitting ? '저장 중...' : '저장'}</Button>
    </form>
  );
}

/* ─── 탭 2: 내 활동 ─── */
function ActivityTab({ userId }) {
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [likedPosts, setLikedPosts] = useState([]);
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  useEffect(() => {
    if (loaded) return;
    setLoading(true);
    Promise.all([fetchMyPosts(userId), fetchMyInquiries(userId), fetchLikedPosts(userId)])
      .then(([p, i, l]) => { setPosts(p); setInquiries(i); setLikedPosts(l); setLoaded(true); })
      .finally(() => setLoading(false));
  }, [userId, loaded]);

  async function handleInquiryClick(id) {
    setModalLoading(true);
    const data = await fetchMyInquiry(id).finally(() => setModalLoading(false));
    setSelectedInquiry(data);
  }

  if (loading) return <p className="py-10 text-center text-sm text-gray-400">불러오는 중...</p>;

  return (
    <div className="flex flex-col gap-8">
      {/* 내가 쓴 글 */}
      <section>
        <h3 className="mb-3 text-sm font-semibold text-gray-700">내가 쓴 글 <span className="text-gray-400">({posts.length})</span></h3>
        {posts.length === 0 ? (
          <Empty label="작성한 게시글이 없습니다." link="/board/write" linkLabel="첫 글 쓰기" />
        ) : (
          <ul className="divide-y divide-gray-100 rounded-lg border border-gray-200 bg-white overflow-hidden">
            {posts.map((p) => (
              <li key={p.id}>
                <Link to={`/board/${p.id}`} className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors">
                  <span className="text-sm text-gray-800 truncate flex-1">{p.title}</span>
                  <div className="flex items-center gap-3 text-xs text-gray-400 ml-4 shrink-0">
                    {p.post_likes?.length > 0 && (
                      <span className="text-red-400">♥ {p.post_likes.length}</span>
                    )}
                    <span>조회 {p.view_count}</span>
                    <span>{formatDate(p.created_at)}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* 문의 내역 */}
      <section>
        <h3 className="mb-3 text-sm font-semibold text-gray-700">문의 내역 <span className="text-gray-400">({inquiries.length})</span></h3>
        {inquiries.length === 0 ? (
          <Empty label="등록한 문의가 없습니다." link="/inquiry" linkLabel="문의하기" />
        ) : (
          <ul className="divide-y divide-gray-100 rounded-lg border border-gray-200 bg-white overflow-hidden">
            {inquiries.map((inq) => (
              <li key={inq.id}>
                <button type="button" onClick={() => handleInquiryClick(inq.id)}
                  className="flex w-full items-center justify-between px-4 py-3 text-left hover:bg-gray-50 transition-colors">
                  <span className="text-sm text-gray-800 truncate flex-1">{inq.title}</span>
                  <div className="flex items-center gap-3 ml-4 shrink-0">
                    <StatusBadge status={inq.status} />
                    <span className="text-xs text-gray-400">{formatDate(inq.created_at)}</span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* 좋아요한 글 */}
      <section>
        <h3 className="mb-3 text-sm font-semibold text-gray-700">좋아요한 글 <span className="text-gray-400">({likedPosts.length})</span></h3>
        {likedPosts.length === 0 ? (
          <Empty label="좋아요한 게시글이 없습니다." link="/board" linkLabel="게시판 보기" />
        ) : (
          <ul className="divide-y divide-gray-100 rounded-lg border border-gray-200 bg-white overflow-hidden">
            {likedPosts.map((p) => (
              <li key={p.id}>
                <Link to={`/board/${p.id}`} className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors">
                  <span className="text-sm text-gray-800 truncate flex-1">{p.title}</span>
                  <div className="flex items-center gap-3 text-xs text-gray-400 ml-4 shrink-0">
                    <span>{p.profiles?.nickname}</span>
                    <span>{formatDate(p.created_at)}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {modalLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20">
          <div className="rounded-lg bg-white px-6 py-4 text-sm text-gray-500 shadow-lg">불러오는 중...</div>
        </div>
      )}
      <InquiryModal inquiry={selectedInquiry} onClose={() => setSelectedInquiry(null)} />
    </div>
  );
}

function Empty({ label, link, linkLabel }) {
  return (
    <div className="rounded-lg border border-dashed border-gray-200 py-10 text-center">
      <p className="text-sm text-gray-400">{label}</p>
      <Link to={link} className="mt-2 inline-block text-sm font-medium text-primary hover:underline">{linkLabel}</Link>
    </div>
  );
}

/* ─── 탭 3: 계정 보안 ─── */
function SecurityTab() {
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    const next = {};
    if (!password) next.password = '새 비밀번호를 입력해주세요.';
    else if (password.length < 6) next.password = '비밀번호는 6자 이상이어야 합니다.';
    if (!passwordConfirm) next.passwordConfirm = '비밀번호 확인을 입력해주세요.';
    else if (password !== passwordConfirm) next.passwordConfirm = '비밀번호가 일치하지 않습니다.';
    if (Object.keys(next).length > 0) { setErrors(next); return; }

    setErrors({});
    setSubmitting(true);
    try {
      await changePassword(password);
      setMessage('비밀번호가 변경되었습니다.');
      setPassword(''); setPasswordConfirm('');
    } catch (err) {
      setErrors({ form: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-sm" noValidate>
      <h3 className="text-sm font-semibold text-gray-700">비밀번호 변경</h3>
      <div>
        <Input id="new-password" type="password" label="새 비밀번호" value={password}
          onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: undefined })); }}
          autoComplete="new-password" required />
        {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
      </div>
      <div>
        <Input id="new-password-confirm" type="password" label="새 비밀번호 확인" value={passwordConfirm}
          onChange={(e) => { setPasswordConfirm(e.target.value); setErrors((p) => ({ ...p, passwordConfirm: undefined })); }}
          autoComplete="new-password" required />
        {errors.passwordConfirm && <p className="mt-1 text-sm text-red-500">{errors.passwordConfirm}</p>}
      </div>
      {errors.form && <p className="text-sm text-red-500">{errors.form}</p>}
      {message && <p className="text-sm text-primary">{message}</p>}
      <Button type="submit" disabled={submitting} className="self-end px-8">{submitting ? '변경 중...' : '비밀번호 변경'}</Button>
    </form>
  );
}

/* ─── 메인 ─── */
function MyPage() {
  const { user, profile, refreshProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="mx-auto max-w-2xl py-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">마이페이지</h1>

      {/* 탭 네비게이션 */}
      <div className="mb-8 flex border-b border-gray-200">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-3 text-sm font-medium transition-colors border-b-2 -mb-px ${
              activeTab === tab.id
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 탭 콘텐츠 */}
      {activeTab === 'profile' && (
        <ProfileTab user={user} profile={profile} refreshProfile={refreshProfile} />
      )}
      {activeTab === 'activity' && (
        <ActivityTab userId={user?.id} />
      )}
      {activeTab === 'security' && (
        <SecurityTab />
      )}
    </div>
  );
}

export default MyPage;
