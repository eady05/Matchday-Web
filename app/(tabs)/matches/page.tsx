// filepath: app/(tabs)/matches/page.tsx
import { Map, Search, MapPin } from "lucide-react";

const matches = [
  {
    id: 1,
    home: "삼성 라이온즈",
    away: "키움 히어로즈",
    stadium: "대구 삼성 라이온즈 파크",
    date: "2026.04.22",
    time: "18:30",
    league: "KBO",
  },
  {
    id: 2,
    home: "LG 트윈스",
    away: "NC 다이노스",
    stadium: "잠실 야구장",
    date: "2026.04.22",
    time: "18:30",
    league: "KBO",
  },
  {
    id: 3,
    home: "SSG 랜더스",
    away: "KIA 타이거즈",
    stadium: "인천 SSG 랜더스 필드",
    date: "2026.04.22",
    time: "18:30",
    league: "KBO",
  },
  {
    id: 4,
    home: "두산 베어스",
    away: "한화 이글스",
    stadium: "잠실 야구장",
    date: "2026.04.23",
    time: "18:30",
    league: "KBO",
  },
];

export default function MatchesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="flex items-center justify-between px-4 py-4">
          <h1 className="text-xl font-bold text-gray-900">Matches</h1>
          <button className="text-gray-600">
            <Map className="w-6 h-6" />
          </button>
        </div>
      </header>

      <div className="p-4">
        {/* 검색바 */}
        <div className="mb-4 relative">
          <input
            type="text"
            placeholder="경기장 또는 팀 검색"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 pl-10"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        </div>

        {/* 필터 */}
        <div className="flex gap-2 mb-4 overflow-x-auto">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-full text-sm whitespace-nowrap">
            전체
          </button>
          <button className="px-4 py-2 bg-white text-gray-600 border border-gray-200 rounded-full text-sm whitespace-nowrap">
            야구
          </button>
          <button className="px-4 py-2 bg-white text-gray-600 border border-gray-200 rounded-full text-sm whitespace-nowrap">
            축구
          </button>
          <button className="px-4 py-2 bg-white text-gray-600 border border-gray-200 rounded-full text-sm whitespace-nowrap">
            농구
          </button>
        </div>

        {/* 경기 목록 */}
        <div className="space-y-3">
          {matches.map((match) => (
            <div
              key={match.id}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-500">{match.league}</span>
                <span className="text-xs text-gray-400">
                  {match.date} {match.time}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex-1 text-center">
                  <span className="font-semibold text-gray-900">{match.home}</span>
                </div>
                <span className="text-gray-400 mx-2">vs</span>
                <div className="flex-1 text-center">
                  <span className="font-semibold text-gray-900">{match.away}</span>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-gray-500 flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {match.stadium}
                </span>
                <button className="text-blue-600 text-sm font-medium">
                  지도 보기
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}