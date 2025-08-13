# Flutter/Svelte/Django 풀스택 개발자 발표 자료

SvelteKit으로 만든 발표용 프레젠테이션입니다.

## 🚀 시작하기

### 1. 의존성 설치
```bash
npm install
```

### 2. 개발 서버 실행
```bash
npm run dev
```

### 3. 브라우저에서 확인
http://localhost:5173 에서 발표 자료를 확인할 수 있습니다.

## 🎯 발표 내용

이 프레젠테이션은 Flutter, Svelte, Django를 선택한 이유와 각 기술의 장점, 그리고 풀스택 개발자로서의 경험을 다룹니다.

### 주요 슬라이드
1. **소개** - Flutter/Svelte/Django 풀스택 개발자
2. **Flutter** - Skia 엔진, Widget 트리, CustomPainter 등 핵심 아키텍처
3. **Svelte** - 컴파일 타임 최적화, Reactive statements, Store 패턴
4. **Django** - QuerySet 최적화, Middleware, Signal 시스템
5. **기술 선택 이유** - Isolate, 번들 최적화, Connection pooling 등 구체적 장점
6. **실제 활용 사례** - CustomPainter 차트, WebSocket, CI/CD 등 실제 구현
7. **개발자 경험** - DevTools, TypeScript, Testing 등 개발 도구
8. **비즈니스 가치** - 개발 시간 60% 단축, 성능 2.5배 향상 등 수치화된 성과
9. **풀스택 개발자 로드맵** - 앞으로 습득하고 활용할 기술들
10. **구체적인 학습 계획** - 2024-2025년 기술 확장 로드맵
11. **결론** - 시스템 설계 관점에서의 기술 선택과 미래 계획
12. **실제 프로젝트 경험** - 6년간의 풀스택 개발 여정
13. **프로젝트별 기술 선택 이유** - 각 프로젝트의 요구사항과 기술적 결정
14. **성능 최적화 전략** - 각 기술의 핵심 최적화 기법
15. **질문 & 토론** - 토론 시간

## 🎮 사용법

### 키보드 단축키
- **→** 또는 **스페이스바**: 다음 슬라이드
- **←**: 이전 슬라이드
- **F**: 전체화면 모드 전환

### 마우스/터치
- 하단 컨트롤 버튼으로 슬라이드 이동
- 전체화면 버튼으로 전체화면 모드 전환

## 🛠️ 기술 스택

- **SvelteKit**: 프레젠테이션 프레임워크
- **TypeScript**: 타입 안전성
- **CSS3**: 모던한 스타일링과 애니메이션
- **Vite**: 빠른 개발 서버

## 📱 반응형 디자인

- 데스크톱, 태블릿, 모바일 모든 기기에서 최적화
- 터치 친화적인 인터페이스
- 다양한 화면 크기에 맞는 자동 조정

## 🎨 커스터마이징

`src/lib/slides.ts` 파일에서 슬라이드 내용을 수정할 수 있습니다:

```typescript
export const slides: SlideData[] = [
  {
    title: "슬라이드 제목",
    subtitle: "부제목",
    content: "내용",
    bulletPoints: ["포인트 1", "포인트 2"]
  }
];
```

## 📦 빌드 및 배포

### 프로덕션 빌드
```bash
npm run build
```

### 미리보기
```bash
npm run preview
```

## 🤝 기여하기

발표 내용이나 디자인을 개선하고 싶으시다면 언제든지 수정해주세요!

---

**Happy Presenting! 🎤✨**
