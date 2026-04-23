// filepath: app/(tabs)/records/page.tsx
import { Plus, MapPin, Camera, Star } from "lucide-react";

const records = [
  {
    id: 1,
    stadium: "대구 삼성 라이온즈 파크",
    date: "2026.04.20",
    team: "삼성 라이온즈 vs 키움 히어로즈",
    photos: 5,
    note: "아름다운 승리!",
    rating: 5,
  },
  {
    id: 2,
    stadium: "잠실 야구장",
    date: "2026.04.15",
    team: "LG 트윈스 vs SSG 랜더스",
    photos: 8,
    note: "마지막 관중석에서 본 경기",
    rating: 4,
  },
  {
    id: 3,
    stadium: "인천 SSG 랜더스 필드",
    date: "2026.04.10",
    team: "SSG 랜더스 vs KIA 타이거즈",
    photos: 3,
    note: "새로운 경기장 방문!",
    rating: 4,
  },
  {
    id: 4,
    stadium: "사직 야구장",
    date: "2026.04.05",
    team: "KIA 타이거즈 vs NC 다이노스",
    photos: 6,
    note: "야구장 음식 최고!",
    rating: 5,
  },
];

export default function RecordsPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur sticky top-0 z-10 border-b border-gray-200">
        <div className="flex items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-xl font-bold text-gray-900">기록</h1>
            <p className="text-xs text-gray-500 mt-0.5">
              경기장 경험을 사진과 한줄로 남겨요
            </p>
          </div>
          <button
            type="button"
            className="text-cyan-700 hover:text-cyan-800 text-sm font-medium inline-flex items-center gap-1"
            aria-label="기록하기"
          >
            <Plus className="w-4 h-4" />
            기록하기
          </button>
        </div>
      </header>

      <div className="p-4">
        {/* 통계 */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-xl p-4 text-center shadow-sm">
            <MapPin className="w-6 h-6 mx-auto text-gray-400" />
            <p className="text-lg font-bold text-gray-900 mt-1">12</p>
            <p className="text-xs text-gray-500">방문 경기장</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm">
            <Camera className="w-6 h-6 mx-auto text-gray-400" />
            <p className="text-lg font-bold text-gray-900 mt-1">48</p>
            <p className="text-xs text-gray-500">사진</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm">
            <Star className="w-6 h-6 mx-auto text-gray-400" />
            <p className="text-lg font-bold text-gray-900 mt-1">4.5</p>
            <p className="text-xs text-gray-500">평균 평점</p>
          </div>
        </div>

        {/* 기록 목록 */}
        <div className="space-y-3">
          {records.map((record) => (
            <div
              key={record.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
            >
              <div className="h-32 bg-gray-200 flex items-center justify-center">
                <span className="text-4xl">🏟️</span>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-gray-900">{record.stadium}</h4>
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className={`text-sm ${
                          i < record.rating ? "text-yellow-400" : "text-gray-300"
                        }`}
                      >
                        ⭐
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-500 mt-1">{record.team}</p>
                <p className="text-sm text-gray-600 mt-2">{record.note}</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs text-gray-400">{record.date}</span>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Camera className="w-3 h-3" />
                    {record.photos}장
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
