// filepath: app/(tabs)/page.tsx
import Link from "next/link";
import Image from "next/image";
import { MapPin, Calendar, Users, BookOpen, Bell, User } from "lucide-react";

// 더미 데이터
const todayMatches = [
  {
    id: 1,
    home: "삼성 라이온즈",
    away: "키움 히어로즈",
    stadium: "대구 삼성 라이온즈 파크",
    time: "18:30",
    league: "KBO",
  },
  {
    id: 2,
    home: "LG 트윈스",
    away: "NC 다이노스",
    stadium: "잠실 야구장",
    time: "18:30",
    league: "KBO",
  },
];

const recentRecords = [
  {
    id: 1,
    stadium: "대구 삼성 라이온즈 파크",
    date: "2026.04.20",
    team: "삼성 라이온즈 vs 키움",
    image: "/placeholder-stadium.jpg",
  },
  {
    id: 2,
    stadium: "잠실 야구장",
    date: "2026.04.15",
    team: "LG 트윈스 vs SSG",
    image: "/placeholder-stadium.jpg",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur sticky top-0 z-10 border-b border-gray-200">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <Image
              src="/brand/matchday.svg"
              alt="Matchday"
              width={28}
              height={28}
            />
            <h1 className="text-xl font-bold text-gray-900">Matchday</h1>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors"
              aria-label="알림"
            >
              <Bell className="w-6 h-6" />
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors"
              aria-label="내 정보"
            >
              <User className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* Hero - 내 주변 경기 찾기 */}
        <section className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-6 text-white">
          <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            내 주변 경기 찾기
          </h2>
          <p className="text-slate-200 text-sm mb-4">
            지금 바로 가까운 경기장을 찾아보세요
          </p>
          <Link
            href="/matches"
            className="inline-block bg-white text-slate-900 px-4 py-2 rounded-full text-sm font-medium"
          >
            지도에서 보기 →
          </Link>
        </section>

        {/* 오늘의 경기 */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            오늘의 경기
          </h3>
            <Link
              href="/matches"
              className="text-sm text-cyan-700 hover:text-cyan-800"
            >
              전체 보기 →
            </Link>
          </div>
          <div className="space-y-3">
            {todayMatches.map((match) => (
              <div
                key={match.id}
                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-500">{match.league}</span>
                  <span className="text-xs text-gray-400">{match.time}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex-1 text-center">
                    <span className="font-medium text-gray-900">{match.home}</span>
                  </div>
                  <span className="text-gray-400 mx-2">vs</span>
                  <div className="flex-1 text-center">
                    <span className="font-medium text-gray-900">{match.away}</span>
                  </div>
                </div>
                <div className="mt-2 text-xs text-gray-500 text-center flex items-center justify-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {match.stadium}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Match Mate */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Users className="w-5 h-5" />
            Match Mate
          </h3>
            <Link
              href="/mates"
              className="text-sm text-cyan-700 hover:text-cyan-800"
            >
              전체 보기 →
            </Link>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <p className="text-gray-600 text-sm">
              오늘 경기 보는 팬들이{" "}
              <span className="font-semibold text-cyan-700">12명</span>{" "}
              있어요!
            </p>
            <Link
              href="/mates"
              className="mt-3 inline-block w-full text-center bg-cyan-50 text-cyan-700 py-2 rounded-lg text-sm font-medium hover:bg-cyan-100 transition-colors"
            >
              같은 경기 보는 팬 찾기
            </Link>
          </div>
        </section>

        {/* 최근 기록 */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            최근 기록
          </h3>
            <Link
              href="/records"
              className="text-sm text-cyan-700 hover:text-cyan-800"
            >
              전체 보기 →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {recentRecords.map((record) => (
              <div
                key={record.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100"
              >
                <div className="h-24 bg-gray-200 flex items-center justify-center">
                  <span className="text-3xl">🏟️</span>
                </div>
                <div className="p-3">
                  <p className="font-medium text-gray-900 text-sm truncate">
                    {record.stadium}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{record.date}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
