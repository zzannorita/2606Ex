import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/layout/Layout';
import PrivateRoute from './components/layout/PrivateRoute';
import AdminRoute from './components/layout/AdminRoute';
import AdminLayout from './components/layout/AdminLayout';
import HomePage from './pages/HomePage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import BoardListPage from './pages/board/BoardListPage';
import BoardDetailPage from './pages/board/BoardDetailPage';
import BoardWritePage from './pages/board/BoardWritePage';
import BoardEditPage from './pages/board/BoardEditPage';
import MyPage from './pages/MyPage';
import InquiryNewPage from './pages/inquiry/InquiryNewPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminUserListPage from './pages/admin/AdminUserListPage';
import AdminBoardPage from './pages/admin/AdminBoardPage';
import AdminInquiryListPage from './pages/admin/AdminInquiryListPage';
import AdminInquiryDetailPage from './pages/admin/AdminInquiryDetailPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route path="board" element={<BoardListPage />} />
            <Route path="board/:id" element={<BoardDetailPage />} />
            <Route
              path="board/write"
              element={
                <PrivateRoute>
                  <BoardWritePage />
                </PrivateRoute>
              }
            />
            <Route
              path="board/:id/edit"
              element={
                <PrivateRoute>
                  <BoardEditPage />
                </PrivateRoute>
              }
            />
            <Route
              path="mypage"
              element={
                <PrivateRoute>
                  <MyPage />
                </PrivateRoute>
              }
            />
            {/* 문의하기 */}
            <Route
              path="inquiry"
              element={
                <PrivateRoute>
                  <InquiryNewPage />
                </PrivateRoute>
              }
            />
            <Route path="inquiries" element={<Navigate to="/mypage" replace />} />
            {/* 관리자 — AdminLayout으로 감싼 중첩 라우트 */}
            <Route
              path="admin"
              element={
                <AdminRoute>
                  <AdminLayout />
                </AdminRoute>
              }
            >
              <Route index element={<AdminDashboardPage />} />
              <Route path="users" element={<AdminUserListPage />} />
              <Route path="board" element={<AdminBoardPage />} />
              <Route path="inquiries" element={<AdminInquiryListPage />} />
              <Route path="inquiries/:id" element={<AdminInquiryDetailPage />} />
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
