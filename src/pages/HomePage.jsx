import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const FEATURES = [
  {
    icon: '📋',
    title: '자유로운 게시판',
    desc: '누구나 글을 읽고, 로그인 후 자유롭게 게시글과 댓글을 남길 수 있습니다.',
    link: '/board',
    label: '게시판 보기',
  },
  {
    icon: '💬',
    title: '온라인 문의',
    desc: '궁금한 점이 있으신가요? 문의를 남기시면 빠르게 답변드립니다.',
    link: '/inquiry',
    label: '문의하기',
  },
  {
    icon: '🔐',
    title: '간편한 회원가입',
    desc: '이메일 하나로 가입하고 닉네임과 프로필을 자유롭게 설정해 보세요.',
    link: '/register',
    label: '시작하기',
    guestOnly: true,
  },
];

function HomePage() {
  const { session, profile } = useAuth();

  if (session) {
    return (
      <div className="flex flex-col">
        {/* 로그인 사용자 히어로 */}
        <section className="bg-gradient-to-br from-primary to-primary-dark py-16 text-white">
          <div className="mx-auto max-w-5xl px-4 flex flex-col gap-3">
            <p className="text-primary-light text-sm font-medium tracking-wide uppercase">Welcome back</p>
            <h1 className="text-4xl font-bold tracking-tight">
              {profile?.nickname ?? '회원'}님, 반갑습니다!
            </h1>
            <p className="text-blue-100 text-base mt-1">오늘도 이클립스와 함께 시작해 보세요.</p>
            <div className="flex gap-3 mt-4">
              <Link
                to="/board"
                className="inline-flex h-11 items-center rounded-lg bg-white px-6 text-sm font-semibold text-primary hover:bg-blue-50 transition-colors"
              >
                게시판 보기
              </Link>
              <Link
                to="/inquiries"
                className="inline-flex h-11 items-center rounded-lg border border-white/40 px-6 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                내 문의
              </Link>
            </div>
          </div>
        </section>

        {/* 빠른 이동 카드 */}
        <section className="bg-gray-50 py-12">
          <div className="mx-auto max-w-5xl px-4">
            <h2 className="text-lg font-semibold text-gray-700 mb-6">바로가기</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {FEATURES.filter((f) => !f.guestOnly).map((f) => (
                <Link
                  key={f.title}
                  to={f.link}
                  className="group rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <div className="text-3xl mb-3">{f.icon}</div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-primary transition-colors">{f.title}</h3>
                  <p className="mt-1.5 text-sm text-gray-500 leading-relaxed">{f.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* 비로그인 히어로 */}
      <section className="bg-gradient-to-br from-primary to-primary-dark py-24 text-white">
        <div className="mx-auto max-w-5xl px-4 flex flex-col items-center text-center gap-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium text-blue-100">
            ✦ React · Tailwind · Supabase
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight leading-tight">
            이클립스에<br />오신 것을 환영합니다
          </h1>
          <p className="max-w-md text-base text-blue-100 leading-relaxed">
            자유롭게 소통하고, 궁금한 점을 문의하세요.<br />
            지금 바로 이클립스를 시작해 보세요.
          </p>
          <div className="flex gap-3 mt-2">
            <Link
              to="/register"
              className="inline-flex h-12 items-center rounded-lg bg-white px-8 text-sm font-bold text-primary hover:bg-blue-50 transition-colors shadow-md"
            >
              무료로 시작하기
            </Link>
            <Link
              to="/board"
              className="inline-flex h-12 items-center rounded-lg border border-white/40 px-8 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              둘러보기
            </Link>
          </div>
        </div>
      </section>

      {/* 기능 소개 */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900">이클립스가 제공하는 것들</h2>
            <p className="mt-2 text-sm text-gray-500">간편하게 가입하고 다양한 기능을 이용해 보세요.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="group rounded-xl border border-gray-100 bg-gray-50 p-7 hover:border-primary/30 hover:bg-primary-light/40 hover:-translate-y-0.5 hover:shadow-md transition-all"
              >
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-5">{f.desc}</p>
                <Link
                  to={f.link}
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  {f.label} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 하단 CTA */}
      <section className="bg-gray-50 border-t border-gray-100 py-14">
        <div className="mx-auto max-w-5xl px-4 flex flex-col items-center text-center gap-4">
          <h2 className="text-2xl font-bold text-gray-900">지금 바로 시작해 보세요</h2>
          <p className="text-sm text-gray-500">이미 계정이 있으신가요?</p>
          <div className="flex gap-3">
            <Link
              to="/register"
              className="inline-flex h-11 items-center rounded-lg bg-primary px-8 text-sm font-bold text-white hover:bg-primary-dark transition-colors shadow-sm"
            >
              회원가입
            </Link>
            <Link
              to="/login"
              className="inline-flex h-11 items-center rounded-lg border border-gray-300 bg-white px-8 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
            >
              로그인
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
