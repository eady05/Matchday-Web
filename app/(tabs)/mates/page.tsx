// filepath: app/(tabs)/mates/page.tsx
import { Search, MapPin, MessageCircle } from "lucide-react";

const mates = [
  {
    id: 1,
    name: "김철수",
    team: "삼성 라이온즈",
    stadium: "대구 삼성 라이온즈 파크",
    date: "2026.04.22",
    intro: "응원 좋아합니다!",
    avatar: "👨",
  },
  {
    id: 2,
    name: "이영희",
    team: "LG 트윈스",
    stadium: "잠실 야구장",
    date: "2026.04.22",
    intro: "함께 응원해요!",
    avatar: "👩",
  },
  {
    id: 3,
    name: "박지훈",
    team: "SSG 랜더스",
    stadium: "인천 SSG 랜더스 필드",
    date: "2026.04.22",
    intro: "새로운 친구 만나고 싶어요",
    avatar: "👨‍🦱",
  },
  {
    id: 4,
    name: "정수민",
    team: "두산 베어스",
    stadium: "잠실 야구장",
    date: "2026.04.23",
    intro: "야구 좋아하는 사람 다 좋아요",
    avatar: "👩‍🦰",
  },
];

export default function MatesPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur sticky top-0 z-10 border-b border-gray-200">
        <div className="px-4 py-4">
          <h1 className="text-xl font-bold text-gray-900">메이트</h1>
          <p className="text-xs text-gray-500 mt-0.5">
            같은 경기 보러 가는 팬들과 연결해요
          </p>
        </div>
      </header>

      <div className="p-4">
        {/* 검색/필터 */}
        <div className="mb-4 relative">
          <input
            type="text"
            placeholder="팀 또는 경기장 검색"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500 pl-10"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        </div>

        {/* 필터 */}
        <div className="flex gap-2 mb-4 overflow-x-auto">
          <button
            type="button"
            className="px-4 py-2 bg-slate-900 text-white border border-slate-900 rounded-full text-sm whitespace-nowrap"
          >
            전체
          </button>
          <button
            type="button"
            className="px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-full text-sm whitespace-nowrap hover:bg-gray-50"
          >
            오늘 경기
          </button>
          <button
            type="button"
            className="px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-full text-sm whitespace-nowrap hover:bg-gray-50"
          >
            내 팀 팬
          </button>
        </div>

        {/* Mate 목록 */}
        <div className="space-y-3">
          {mates.map((mate) => (
            <div
              key={mate.id}
              className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
            >
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-2xl">
                  {mate.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-gray-900">{mate.name}</h4>
                    <span className="text-xs text-gray-400">{mate.date}</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{mate.intro}</p>
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <span className="text-xs bg-cyan-50 text-cyan-700 px-2 py-1 rounded-full">
                      ⚾ {mate.team}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {mate.stadium}
                    </span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="mt-3 w-full py-2 bg-slate-900 hover:bg-slate-800 transition-colors text-white rounded-xl text-sm font-medium flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                연결하기
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
