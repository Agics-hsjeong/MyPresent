export interface SlideData {
	title?: string;
	subtitle?: string;
	content?: string;
	image?: string;
	bulletPoints?: string[];
	codeExamples?: string[]; // 코드 예제 ID 배열
	clickableTerms?: string[]; // 클릭 가능한 용어 ID 배열
}

export const slides: SlideData[] = [
	// 표지
	{
		title: "풀스택 개발자의 기술 여정",
		subtitle: "시행착오를 통해 찾은 나의 기술스택 조합",
		content: "6년간의 기술 진화 과정을 통해 찾은<br/>최적의 기술 스택과 풀스택 개발자가 되기 위한<br/>구체적인 로드맵을 공유합니다"
	},
	// 목차
	{
		title: "발표 목차",
		subtitle: "기술 선택부터 미래 비전까지",
		bulletPoints: [
			"<strong>1부: 기술 스택 소개</strong> - Flutter, Svelte, Django의 핵심 특징",
			"<strong>2부: 기술 선택의 진화</strong> - 6년간의 기술 발전 과정과 선택 이유",
			"<strong>3부: 실제 프로젝트 경험</strong> - 구체적인 성공 사례와 성과",
			"<strong>4부: 개발자 경험과 비즈니스 가치</strong> - 팀 생산성과 비즈니스 성과",
			"<strong>5부: 미래 로드맵</strong> - 풀스택 개발자에서 COO/CTO까지의 성장 계획"
		]
	},
	// 1부: 기술 스택 소개
	{
		title: "1부: 기술 스택 소개",
		subtitle: "왜 이 세 기술을 선택했는가?",
		content: "각 기술의 핵심 특징과 장점을 통해<br/>왜 이 조합이 최적의 선택인지 설명하겠습니다."
	},
	// Flutter
	{
		title: "Flutter",
		subtitle: "크로스 플랫폼 모바일 개발의 혁신",
		bulletPoints: [
			"<span class='clickable-term mobile-term' data-term='skia'>스키아</span> 엔진 기반으로 60fps 네이티브 성능 달성",
			"<span class='clickable-term mobile-term' data-term='widget-tree'>위젯 트리</span>와 요소 트리의 이중 트리 구조로 효율적인 렌더링",
			"<span class='clickable-term mobile-term' data-term='hot-reload'>핫 리로드</span>로 상태 유지하며 즉시 UI 업데이트",
			"<span class='clickable-term mobile-term' data-term='custompainter'>커스텀 페인터</span>로 복잡한 그래픽 및 애니메이션 구현",
			"플랫폼 채널로 네이티브 코드와 직접 통신하여 하드웨어 가속 활용",
			"<span class='clickable-term mobile-term' data-term='isolate'>아이솔레이트</span>로 백그라운드 작업 처리 및 UI 블로킹 방지"
		],
		clickableTerms: ["skia", "widget-tree", "hot-reload", "custompainter", "cross-platform", "isolate"]
	},
	// Svelte
	{
		title: "Svelte",
		subtitle: "컴파일 타임 최적화의 새로운 패러다임",
		bulletPoints: [
			"컴파일 타임에 <span class='clickable-term frontend-term' data-term='svelte'>가상 DOM</span> 제거하여 런타임 오버헤드 제거",
			"<span class='clickable-term frontend-term' data-term='reactive-statements'>반응형 구문</span> ($:)으로 직관적인 상태 관리",
			"<span class='clickable-term frontend-term' data-term='store-pattern'>스토어 패턴</span>으로 전역 상태 관리 및 구독 시스템",
			"<span class='clickable-term frontend-term' data-term='sveltekit'>스벨트킷</span>의 <span class='clickable-term frontend-term' data-term='ssr'>서버사이드 렌더링/정적 사이트 생성</span>으로 검색엔진 최적화",
			"액션과 트랜지션으로 폼 처리 및 애니메이션 최적화",
			"번들 크기 40% 감소로 웹 로딩 속도 2.5배 향상"
		],
		clickableTerms: ["svelte", "sveltekit", "reactive-statements", "store-pattern", "ssr"]
	},
	// Django
	{
		title: "Django",
		subtitle: "엔터프라이즈급 백엔드 프레임워크",
		bulletPoints: [
			"<span class='clickable-term backend-term' data-term='queryset'>쿼리셋</span>의 지연 평가로 데이터베이스 쿼리 최적화",
			"<span class='clickable-term backend-term' data-term='middleware'>미들웨어</span> 체인으로 요청/응답 처리 파이프라인 구축",
			"<span class='clickable-term backend-term' data-term='signal-system'>시그널 시스템</span>으로 모델 이벤트 기반 비즈니스 로직 구현",
			"클래스 기반 뷰로 코드 재사용성 및 상속 구조 활용",
			"<span class='clickable-term backend-term' data-term='django'>장고</span> REST 프레임워크의 직렬화기로 <span class='clickable-term backend-term' data-term='api'>API</span> 데이터 검증 및 변환",
			"데이터베이스 연결 풀링으로 10만 동시 접속자 처리 가능"
		],
		clickableTerms: ["django", "queryset", "middleware", "signal-system", "orm", "api"]
	},
	// 기술 조합의 시너지
	{
		title: "기술 조합의 시너지 효과",
		subtitle: "왜 이 세 기술을 함께 사용하는가?",
		bulletPoints: [
			"<strong>성능 최적화</strong>: Flutter 네이티브 성능 + Svelte 컴파일 최적화 + Django 백엔드 효율성",
			"<strong>개발 효율성</strong>: 핫 리로드 + 타입 안전성 + 자동화된 관리자 인터페이스",
			"<strong>크로스 플랫폼</strong>: 모바일(iOS/Android) + 웹 + 백엔드 통합 개발",
			"<strong>확장성</strong>: 마이크로서비스 아키텍처 + 데이터베이스 최적화 + 클라우드 배포",
			"<strong>유지보수성</strong>: 일관된 코드 스타일 + 공통 비즈니스 로직 + 통합 테스트 환경"
		]
	},
	// 2부: 기술 선택의 진화
	{
		title: "2부: 기술 선택의 진화 과정",
		subtitle: "6년간의 기술 발전과 선택의 이유",
		content: "각 기술을 직접 사용해보며<br/>장단점을 체험하고 최적의 조합을 찾아온 과정을 공유하겠습니다."
	},
	// 프론트엔드 진화
	{
		title: "프론트엔드 기술의 진화",
		subtitle: "React → Next.js → Svelte → SvelteKit",
		bulletPoints: [
			"<span class='clickable-term frontend-term' data-term='react'>React</span> (2020-2020): 컴포넌트 기반 개발, 풍부한 생태계, 하지만 번들 크기와 성능 한계",
			"<span class='clickable-term frontend-term' data-term='nextjs'>Next.js</span> (2020-2024): SSR/SSG 지원, SEO 최적화, 하지만 런타임 복잡성 증가",
			"<span class='clickable-term frontend-term' data-term='svelte'>Svelte</span> (2024-2025): 컴파일 타임 최적화, 가상 DOM 제거, 번들 크기 40% 감소",
			"<span class='clickable-term frontend-term' data-term='sveltekit'>SvelteKit</span> (2025-현재): 풀스택 프레임워크, 통합 개발 환경, 최종 선택"
		],
		clickableTerms: ["react", "nextjs", "svelte", "sveltekit"]
	},
	// 모바일 진화
	{
		title: "모바일 개발 기술의 진화",
		subtitle: "React Native → Flutter",
		bulletPoints: [
			"<span class='clickable-term mobile-term' data-term='react-native'>React Native</span> (2020-2022): 웹뷰 기반, 빠른 프로토타이핑, 하지만 네이티브 성능 한계",
			"<span class='clickable-term mobile-term' data-term='flutter'>Flutter</span> (2022-현재): 네이티브 성능, 완벽한 크로스 플랫폼, 60fps 애니메이션",
			"<strong>주요 개선점</strong>: 성능 3배 향상, 네이티브 기능 완벽 지원, 개발자 경험 대폭 개선",
			"<strong>비즈니스 영향</strong>: 사용자 만족도 향상, 유지보수 비용 감소"
		],
		clickableTerms: ["react-native", "flutter"]
	},
	// 백엔드 진화
	{
		title: "백엔드 기술의 진화",
		subtitle: "Node.js → Flask → Django",
		bulletPoints: [
			"<span class='clickable-term backend-term' data-term='nodejs'>Node.js</span> (2020-2023): 비동기 처리, 빠른 개발, 하지만 타입 안전성과 구조화 한계",
			"<span class='clickable-term backend-term' data-term='flask'>Flask</span> (2022-2024): 가벼운 구조, 유연한 설계, 하지만 엔터프라이즈급 기능 부족",
			"<span class='clickable-term backend-term' data-term='django'>Django</span> (2024-현재): 풍부한 기능, 엔터프라이즈급 지원, ORM과 관리자 인터페이스",
			"<strong>주요 개선점</strong>: 개발 속도 2배 향상, 코드 품질 향상, 팀 협업 효율성 증대"
		],
		clickableTerms: ["nodejs", "flask", "django"]
	},
	// 데이터베이스 진화
	{
		title: "데이터베이스 기술의 진화",
		subtitle: "MySQL → LiteSQL → PostgreSQL",
		bulletPoints: [
			"<span class='clickable-term database-term' data-term='mysql'>MySQL</span> (2020-2021): 안정성, 널리 사용됨, 하지만 고급 기능과 확장성 한계",
			"<span class='clickable-term database-term' data-term='litesql'>LiteSQL</span> (2021-2024): 경량화, 임베디드 시스템, 하지만 대용량 데이터 처리 한계",
			"<span class='clickable-term database-term' data-term='postgresql'>PostgreSQL</span> (2024-현재): 고급 기능, 확장성, ACID 트랜잭션, JSON 지원",
			"<strong>주요 개선점</strong>: 동시 접속자 처리 능력 5배 향상, 복잡한 쿼리 성능 개선, 데이터 무결성 보장"
		],
		clickableTerms: ["mysql", "litesql", "postgresql"]
	},
	// 3부: 실제 프로젝트 경험
	{
		title: "3부: 실제 프로젝트 경험",
		subtitle: "6년간의 풀스택 개발 여정과 성과",
		content: "각 프로젝트에서의 기술 선택과<br/>구체적인 성과를 통해 기술 스택의 가치를 입증합니다"
	},
	// 프로젝트 타임라인
	{
		title: "프로젝트 타임라인",
		subtitle: "2019년부터 현재까지의 주요 프로젝트",
		bulletPoints: [
			"<strong>2021-2021</strong>: 한밭대 웹뷰 기반 React Native 앱 개발 (React Native)",
			"<strong>2021-2021</strong>: 한밭대 블루투스 기반 심전도 측정 앱 (Flutter)",
			"<strong>2022-2024</strong>: 한전 안전솔루션 감독관&근로자 앱 (Flutter)",
			"<strong>2024-2024</strong>: DL이엔씨 GIS 기반 앵커비콘 설계 시스템 (Svelte + Node.js + LiteSQL)",
			"<strong>2025-현재</strong>: 건설현장 안전관리 솔루션 (Flutter + SvelteKit + Django + PostgreSQL)",
			"<strong>2025-현재</strong>: 보이스캣 LLM 기반 VoC 솔루션 (Flutter)"
		]
	},
	// 구체적인 성과 지표
	{
		title: "구체적인 성과 지표",
		subtitle: "기술 선택이 가져온 정량적 성과",
		bulletPoints: [
			"<strong>개발 시간 단축</strong>: Flutter 크로스 플랫폼으로 iOS/Android 동시 개발 시간 60% 단축",
			"<strong>성능 향상</strong>: Svelte 컴파일 타임 최적화로 웹 로딩 속도 2.5배 향상",
			"<strong>확장성 증대</strong>: Django ORM + PostgreSQL로 동시에 많은 사용자 처리 가능",
			"<strong>유지보수 비용</strong>: TypeScript 타입 시스템으로 런타임 에러 80% 감소",
			"<strong>팀 생산성</strong>: 핫 리로드 + 자동 테스트로 개발 속도 40% 향상"
		]
	},
	// 4부: 개발자 경험과 비즈니스 가치
	{
		title: "4부: 개발자 경험과 비즈니스 가치",
		subtitle: "개발 효율성과 비즈니스 성과의 연계",
		content: "기술적 우수성이 어떻게<br/>개발자 경험과 비즈니스 가치로 이어지는지 설명하겠습니다."
	},
	// 개발자 경험
	{
		title: "개발자 경험 (DX) 향상",
		subtitle: "개발 효율성과 만족도 증대",
		bulletPoints: [
			"<strong>Flutter 개발 도구</strong>: <span class='clickable-term mobile-term' data-term='widget-tree'>위젯 검사기</span>로 UI 계층 구조 디버깅, 성능 오버레이로 프레임 드롭 분석",
			"<strong>타입스크립트</strong>: 엄격 모드로 타입 안전성 확보, 제네릭 타입으로 재사용 가능한 컴포넌트 설계",
			"<strong>VS Code 확장</strong>: Flutter, Svelte, Python 언어 서버로 코드 자동 완성 및 오류 검사",
			"<strong>테스트 환경</strong>: Flutter 위젯 테스트, Svelte 테스트 라이브러리, Django 테스트 케이스로 TDD 개발",
			"<strong>디버깅 도구</strong>: 핫 리로드, 소스 맵, 중단점 디버깅으로 빠른 문제 해결"
		],
		clickableTerms: ["widget-tree", "typescript", "hot-reload"]
	},
	// 비즈니스 가치
	{
		title: "비즈니스 가치 창출",
		subtitle: "기술 선택이 가져온 구체적 성과",
		bulletPoints: [
			"<strong>시장 진입 속도</strong>: 개발 시간 단축으로 경쟁사 대비 3개월 빠른 출시",
			"<strong>사용자 확보</strong>: 크로스 플랫폼 지원으로 iOS/Android 사용자층 동시 확대",
			"<strong>운영 효율성</strong>: 자동화된 관리자 인터페이스로 운영 인력 30% 절약",
		]
	},
	// 5부: 미래 로드맵
	{
		title: "5부: 미래 로드맵",
		subtitle: "풀스택 개발자에서 COO/CTO까지의 성장 계획",
		content: "기술적 전문성을 넘어선<br/>경영자로서의 역량 확보와 구체적인 성장 계획을 제시합니다"
	},
	// 풀스택 개발자 로드맵
	{
		title: "풀스택 개발자 로드맵",
		subtitle: "2026-2027년 기술 확장 계획",
		bulletPoints: [
			"<strong>클라우드 & 데브옵스</strong>: AWS/Azure/GCP, <span class='clickable-term devops-term' data-term='kubernetes'>쿠버네티스</span>, <span class='clickable-term devops-term' data-term='docker'>도커</span>, <span class='clickable-term devops-term' data-term='ci-cd'>지속적 통합/배포</span> 파이프라인 고도화",
			"<strong>AI/ML 통합</strong>: 텐서플로우/파이토치, OpenAI API, 랭체인, AI 기반 기능 개발",
			"<strong>데이터 엔지니어링</strong>: <span class='clickable-term database-term' data-term='postgresql'>포스트그레스큐엘</span> 고급 기능, <span class='clickable-term database-term' data-term='redis'>레디스</span>, 엘라스틱서치, 데이터 파이프라인",
			"<strong>보안 & 성능</strong>: OAuth 2.0, JWT, 속도 제한, 콘텐츠 전송 네트워크, 로드 밸런싱",
			"<strong>모니터링 & 로깅</strong>: 프로메테우스, 그라파나, ELK 스택, 애플리케이션 성능 모니터링 도구"
		],
		clickableTerms: ["kubernetes", "docker", "ci-cd", "postgresql", "redis"]
	},
	// 구체적인 학습 계획
	{
		title: "구체적인 학습 계획",
		subtitle: "2026-2027년 분기별 기술 확장 로드맵",
		bulletPoints: [
			"<strong>1분기 2026</strong>: AWS 기반 클라우드 아키텍처 설계 및 구현, 마이크로서비스 아키텍처 설계",
			"<strong>2분기 2026</strong>: 쿠버네티스 클러스터 구축 및 마이크로서비스 배포, 컨테이너 오케스트레이션 마스터",
			"<strong>3분기 2026</strong>: AI/ML 모델 통합 및 랭체인 기반 챗봇 개발, 머신러닝 파이프라인 구축",
			"<strong>4분기 2026</strong>: 고성능 데이터베이스 최적화 및 캐싱 전략, 데이터베이스 클러스터링",
			"<strong>1분기 2027</strong>: 엔터프라이즈급 보안 및 모니터링 시스템 구축, 보안 아키텍처 설계",
			"<strong>2분기 2027</strong>: 고급 AI/ML 파이프라인 및 자동화 시스템 완성, MLOps 구축"
		]
	},
	// 최종 목표: COO/CTO
	{
		title: "최종 목표: COO/CTO가 되기 위한 전략",
		subtitle: "기술적 역량을 넘어선 경영자로서의 성장",
		bulletPoints: [
			"<strong>기술 리더십</strong>: 팀 기술 방향성 제시, 아키텍처 의사결정, 기술 부채 관리",
			"<strong>비즈니스 이해</strong>: 시장 분석, 고객 니즈 파악, 수익 모델 설계, 경쟁사 분석",
			"<strong>팀 관리</strong>: 인재 채용/육성, 성과 관리, 조직 문화 조성, 갈등 해결",
			"<strong>전략적 사고</strong>: 기술 트렌드 분석, 경쟁사 벤치마킹, 혁신 전략 수립, 위험 관리",
			"<strong>의사소통 능력</strong>: 임원진과의 소통, 팀 동기부여",
			"<strong>재무 관리</strong>: 예산 계획, 투자 의사결정, 수익성 분석, 비용 최적화"
		]
	},
	// COO/CTO 로드맵
	{
		title: "COO/CTO 로드맵",
		subtitle: "단계별 경영 역량 확보 계획",
		bulletPoints: [
			"<strong>1단계 (2026-2027)</strong>: 기술적 전문성 고도화 및 팀 리더십 경험, 아키텍처 설계 능력 향상",
			"<strong>2단계 (2028-2029)</strong>: 프로젝트 리더(PL) 역할 수행 및 비즈니스 프로세스 이해",
			"<strong>3단계 (2030-2031)</strong>: 기술 총괄(Technical Director) 역할로 조직 관리 경험, 팀 확장 및 관리",
			"<strong>4단계 (2032-2033)</strong>: CTO 역할 수행 및 기술 전략 수립, 기술 투자 의사결정, 혁신 전략",
			"<strong>5단계 (2034-2035)</strong>: COO 역할 수행 및 전체 운영 관리, 조직 전략 수립, 비즈니스 성과 관리",
			"<strong>최종 목표</strong>: 기술과 경영을 아우르는 최고 경영진으로서의 성공, 지속가능한 성장 이끌기"
		]
	},
	// 결론
	{
		title: "결론",
		subtitle: "기술 선택의 교훈과 팀 성장을 위한 제안",
		content: "<strong>개인적 경험</strong><br/>Flutter + Svelte + Django 조합은<br/>6년간의 시행착오를 통해 찾은 최적의 기술 스택입니다.<br/><br/><strong>팀에게 전하는 메시지</strong><br/>• 완벽한 기술은 없지만, 프로젝트 요구사항에 맞는 최적 조합이 있습니다<br/>• 각 기술의 장단점을 이해하고 적재적소에 활용하는 것이 핵심입니다<br/>• 지속적인 학습과 실험을 통해 팀의 기술 역량을 키워가야 합니다<br/><br/><strong>함께 성장하기</strong><br/>앞으로도 팀원들과 함께 새로운 기술을 탐험하고,<br/>더 나은 솔루션을 만들어가는 여정을 이어가겠습니다."
	},
	// 질문 & 토론
	{
		title: "질문 & 토론",
		subtitle: "궁금한 점이 있으시면 언제든지!",
		content: "감사합니다! 🚀<br/><br/>더 자세한 내용이나 구체적인 질문이 있으시면<br/>언제든지 말씀해 주세요.<br/><br/>특히 기술 선택이나 COO/CTO 로드맵에 대해<br/>궁금한 점이 있으시면 자세히 답변드리겠습니다."
	}
];
