# Matchday Web

Matchday는 경기장 경험을 기록하고, 같은 경기를 보는 팬들과 연결되는 모바일 우선 웹 서비스입니다.
현재는 UI 프로토타입 중심으로 구성되어 있으며, 주요 화면과 라우팅 구조를 먼저 구현한 상태입니다.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- lucide-react

## Getting Started

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`으로 접속합니다.

## Scripts

```bash
npm run dev    # 개발 서버 실행
npm run build  # 프로덕션 빌드
npm run start  # 빌드 결과 실행
npm run lint   # ESLint 검사
```

## Route Overview

### Tabs

- `/` : 홈
- `/matches` : 경기 목록
- `/mates` : 메이트 탐색
- `/records` : 직관 기록
- `/my` : 마이페이지

### Auth

- `/login` : 로그인
- `/signup` : 회원가입

## Project Structure

```text
app/
  layout.tsx                 # 루트 레이아웃
  globals.css                # 글로벌 스타일
  (tabs)/
    layout.tsx               # 탭 공통 레이아웃 + 하단 네비게이션
    page.tsx                 # 홈
    matches/page.tsx         # 경기
    mates/page.tsx           # 메이트
    records/page.tsx         # 기록
    my/page.tsx              # 마이페이지
  (auth)/
    layout.tsx               # 인증 레이아웃
    login/page.tsx           # 로그인
    signup/page.tsx          # 회원가입
components/
  BottomNav.tsx              # 하단 탭 네비게이션
public/
  brand/matchday.svg         # 브랜드 로고
```

## Current Status

- 주요 탭 5개 UI 구현 완료
- 인증 화면(로그인/회원가입) UI 구현 완료
- 하단 탭 네비게이션 활성 상태 처리 구현
- 더미 데이터 기반 화면 구성

## Next Steps

- API 연동 (인증, 경기 목록, 기록 CRUD)
- 전역 상태 관리 도입
- 폼 검증 및 에러 처리 강화
- 테스트 코드 추가
