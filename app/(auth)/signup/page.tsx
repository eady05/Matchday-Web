// filepath: app/(auth)/signup/page.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="p-4">
        <Link
          href="/login"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-medium">뒤로</span>
        </Link>
      </header>

      <div className="flex-1 px-6 py-8">
        <div className="mb-6">
          <Image
            src="/brand/matchday.svg"
            alt="Matchday"
            width={40}
            height={40}
          />
        </div>
        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-900 mb-2">회원가입</h1>
        <p className="text-gray-500 mb-8">
          Matchday를 시작해보세요!
        </p>

        {/* Social Signup */}
        <div className="space-y-3">
          <button className="w-full py-3 bg-[#FEE500] rounded-xl flex items-center justify-center gap-2 hover:bg-[#FAD900] transition-colors text-[#391B1B] font-medium">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#391B1B"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
              <path
                fill="#391B1B"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                transform="rotate(180 12 12)"
              />
            </svg>
            카카오로 시작하기
          </button>
          <button className="w-full py-3 border border-gray-200 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors text-gray-700 font-medium">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
            </svg>
            Apple로 시작하기
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 my-8">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-sm text-gray-400">또는</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Email Signup */}
        <Link
          href="/signup/email"
          className="block w-full py-3 bg-slate-900 text-white font-medium rounded-xl hover:bg-slate-800 transition-colors text-center"
        >
          이메일로 가입
        </Link>

        {/* Terms */}
        <p className="mt-6 text-xs text-gray-500 text-center">
          가입하면{" "}
          <Link href="/terms" className="text-cyan-700 underline">
            서비스 이용약관
          </Link>
          {" "}및{" "}
          <Link href="/privacy" className="text-cyan-700 underline">
            개인정보 처리방침
          </Link>
          에 동의합니다.
        </p>
      </div>

      {/* Login Link */}
      <div className="p-6 text-center">
        <p className="text-gray-600">
          이미 계정이 있으신가요?{" "}
          <Link href="/login" className="text-cyan-700 hover:text-cyan-800 font-medium">
            로그인
          </Link>
        </p>
      </div>
    </div>
  );
}
