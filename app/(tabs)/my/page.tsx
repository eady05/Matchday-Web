// filepath: app/(tabs)/my/page.tsx
import { User, Heart, Bell, Lock, HelpCircle, Info, ChevronRight, LogOut } from "lucide-react";

const menuItems = [
  { icon: Heart, label: "좋아요한 경기", href: "#" },
  { icon: Bell, label: "알림 설정", href: "#" },
  { icon: Lock, label: "개인정보 보호", href: "#" },
  { icon: HelpCircle, label: "도움말", href: "#" },
  { icon: Info, label: "앱 정보", href: "#" },
];

export default function MyPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur sticky top-0 z-10 border-b border-gray-200">
        <div className="px-4 py-4">
          <h1 className="text-xl font-bold text-gray-900">마이페이지</h1>
          <p className="text-xs text-gray-500 mt-0.5">
            내 직관 기록과 설정을 관리해요
          </p>
        </div>
      </header>

      <div className="p-4">
        {/* 프로필 */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-gray-400" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">사용자</h3>
              <p className="text-sm text-gray-500">user@example.com</p>
              <p className="text-xs text-cyan-700 mt-1">응원팀: 기아 타이거즈</p>
            </div>
          </div>
          <button
            type="button"
            className="mt-4 w-full py-2 border border-gray-200 rounded-xl text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            프로필 편집
          </button>
        </div>

        {/* 통계 */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          <div className="text-center">
            <p className="text-lg font-bold text-gray-900">12</p>
            <p className="text-xs text-gray-500">방문</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-gray-900">8</p>
            <p className="text-xs text-gray-500">응원</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-gray-900">5</p>
            <p className="text-xs text-gray-500">친구</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-gray-900">3</p>
            <p className="text-xs text-gray-500">좋아요</p>
          </div>
        </div>

        {/* 메뉴 */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {menuItems.map((item, index) => (
            <button
              key={index}
              type="button"
              className="w-full flex items-center gap-3 px-4 py-4 border-b border-gray-100 last:border-b-0 hover:bg-gray-50"
            >
              <item.icon className="w-5 h-5 text-gray-600" />
              <span className="flex-1 text-left text-gray-900">{item.label}</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          ))}
        </div>

        {/* 로그아웃 */}
        <button
          type="button"
          className="mt-6 w-full py-3 text-red-600 font-medium flex items-center justify-center gap-2"
        >
          <LogOut className="w-5 h-5" />
          로그아웃
        </button>
      </div>
    </div>
  );
}
