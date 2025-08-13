export interface TechTerm {
	id: string;
	term: string;
	description: string;
	category: 'frontend' | 'backend' | 'mobile' | 'devops' | 'database' | 'general';
}

export const techTerms: TechTerm[] = [
	// Flutter 관련 용어
	{
		id: 'flutter',
		term: 'Flutter',
		description: 'Google에서 개발한 크로스 플랫폼 모바일 앱 개발 프레임워크. 한 번의 코드로 iOS와 Android 모두를 지원하며, 네이티브에 가까운 성능을 제공합니다.',
		category: 'mobile'
	},
	{
		id: 'skia',
		term: '스키아',
		description: 'Google에서 개발한 2D 그래픽 라이브러리. Flutter에서 사용되어 60fps의 부드러운 애니메이션과 그래픽을 구현합니다.',
		category: 'mobile'
	},
	{
		id: 'widget-tree',
		term: '위젯 트리',
		description: 'Flutter에서 UI를 구성하는 위젯들의 계층 구조. 화면에 표시되는 모든 요소가 트리 형태로 구성되어 효율적인 렌더링을 가능하게 합니다.',
		category: 'mobile'
	},
	{
		id: 'custompainter',
		term: '커스텀 페인터',
		description: 'Flutter에서 복잡한 그래픽과 애니메이션을 직접 구현할 수 있게 해주는 클래스. Canvas API를 사용하여 자유로운 그리기가 가능합니다.',
		category: 'mobile'
	},
	{
		id: 'isolate',
		term: '아이솔레이트',
		description: 'Flutter에서 백그라운드 작업을 처리하는 독립적인 실행 단위. UI를 블로킹하지 않고 무거운 작업을 수행할 수 있습니다.',
		category: 'mobile'
	},

	// Svelte 관련 용어
	{
		id: 'svelte',
		term: 'Svelte',
		description: '컴파일 타임에 최적화되는 현대적인 프론트엔드 프레임워크. 가상 DOM을 사용하지 않아 런타임 성능이 뛰어나고 번들 크기가 작습니다.',
		category: 'frontend'
	},
	{
		id: 'sveltekit',
		term: 'SvelteKit',
		description: 'Svelte 기반의 풀스택 웹 프레임워크. SSR(서버 사이드 렌더링), SSG(정적 사이트 생성), 라우팅 등을 지원합니다.',
		category: 'frontend'
	},
	{
		id: 'reactive-statements',
		term: '반응형 구문',
		description: 'Svelte에서 $: 기호로 시작하는 반응형 구문. 의존성이 변경될 때 자동으로 재실행되어 상태 관리를 효율적으로 처리합니다.',
		category: 'frontend'
	},
	{
		id: 'store-pattern',
		term: '스토어 패턴',
		description: 'Svelte에서 전역 상태를 관리하는 패턴. 구독 시스템을 통해 컴포넌트 간 상태 공유를 효율적으로 처리합니다.',
		category: 'frontend'
	},

	// Django 관련 용어
	{
		id: 'django',
		term: 'Django',
		description: 'Python 기반의 강력한 백엔드 웹 프레임워크. Admin 인터페이스, ORM, 보안 기능 등이 기본으로 제공되어 빠른 개발이 가능합니다.',
		category: 'backend'
	},
	{
		id: 'queryset',
		term: '쿼리셋',
		description: 'Django ORM에서 데이터베이스 쿼리를 표현하는 객체. 지연 평가를 통해 필요한 시점에만 실제 쿼리를 실행하여 성능을 최적화합니다.',
		category: 'backend'
	},
	{
		id: 'middleware',
		term: '미들웨어',
		description: 'Django에서 요청과 응답을 처리하는 파이프라인. 인증, 로깅, CORS 처리 등을 중간에서 처리할 수 있습니다.',
		category: 'backend'
	},
	{
		id: 'signal-system',
		term: '시그널 시스템',
		description: 'Django에서 모델의 생성, 수정, 삭제 이벤트를 감지하여 비즈니스 로직을 실행할 수 있게 해주는 시스템.',
		category: 'backend'
	},

	// 일반 IT 용어
	{
		id: 'cross-platform',
		term: '크로스 플랫폼',
		description: '한 번의 코드로 여러 플랫폼(iOS, Android, Web 등)에서 동작하는 애플리케이션을 개발하는 방식.',
		category: 'general'
	},
	{
		id: 'hot-reload',
		term: '핫 리로드',
		description: '코드를 수정한 후 앱을 재시작하지 않고도 즉시 변경사항을 확인할 수 있는 기능. 개발 속도를 크게 향상시킵니다.',
		category: 'general'
	},
	{
		id: 'api',
		term: 'API',
		description: 'Application Programming Interface의 약자. 서로 다른 소프트웨어 간에 데이터를 주고받기 위한 규약과 도구.',
		category: 'general'
	},
	{
		id: 'orm',
		term: 'ORM',
		description: 'Object-Relational Mapping의 약자. 객체 지향 언어의 객체를 관계형 데이터베이스의 테이블과 연결해주는 기술.',
		category: 'database'
	},
	{
		id: 'ssr',
		term: 'SSR',
		description: 'Server-Side Rendering의 약자. 서버에서 HTML을 완성하여 클라이언트에 전송하는 방식. SEO와 초기 로딩 속도에 유리합니다.',
		category: 'frontend'
	},
	{
		id: 'websocket',
		term: '웹소켓',
		description: '클라이언트와 서버 간에 실시간 양방향 통신을 가능하게 하는 프로토콜. 채팅, 실시간 알림 등에 사용됩니다.',
		category: 'backend'
	},
	{
		id: 'docker',
		term: 'Docker',
		description: '애플리케이션을 컨테이너로 패키징하여 어디서든 동일하게 실행할 수 있게 해주는 플랫폼.',
		category: 'devops'
	},
	{
		id: 'kubernetes',
		term: '쿠버네티스',
		description: '컨테이너 오케스트레이션 플랫폼. 여러 서버에 분산된 컨테이너를 효율적으로 관리하고 확장할 수 있습니다.',
		category: 'devops'
	},
	{
		id: 'postgresql',
		term: '포스트그레스큐엘',
		description: '강력한 오픈소스 관계형 데이터베이스. ACID 트랜잭션, JSON 지원, 확장성 등 엔터프라이즈급 기능을 제공합니다.',
		category: 'database'
	},
	{
		id: 'git',
		term: 'Git',
		description: '분산 버전 관리 시스템. 소스 코드의 변경 이력을 추적하고, 여러 개발자가 협업할 수 있게 해줍니다.',
		category: 'devops'
	},
	{
		id: 'ci-cd',
		term: '지속적 통합/배포',
		description: 'Continuous Integration/Continuous Deployment의 약자. 코드 변경사항을 자동으로 테스트하고 배포하는 파이프라인.',
		category: 'devops'
	},
	{
		id: 'typescript',
		term: '타입스크립트',
		description: 'JavaScript에 타입 시스템을 추가한 프로그래밍 언어. 컴파일 시점에 오류를 잡을 수 있어 안정적인 개발이 가능합니다.',
		category: 'frontend'
	},
	{
		id: 'gis',
		term: '지리정보시스템',
		description: 'Geographic Information System의 약자. 지리적 정보를 수집, 저장, 분석, 시각화하는 시스템.',
		category: 'general'
	},
	{
		id: 'llm',
		term: '대규모 언어 모델',
		description: 'Large Language Model의 약자. 대량의 텍스트 데이터로 학습된 인공지능 모델. ChatGPT, GPT 등이 대표적입니다.',
		category: 'general'
	},
	{
		id: 'voc',
		term: '고객의 소리',
		description: 'Voice of Customer의 약자. 고객의 의견, 요구사항, 피드백을 체계적으로 수집하고 분석하는 시스템.',
		category: 'general'
	},
	{
		id: 'redis',
		term: '레디스',
		description: '인메모리 데이터 구조 저장소. 캐싱, 세션 저장, 메시지 큐 등에 사용되며 매우 빠른 읽기/쓰기 성능을 제공합니다.',
		category: 'database'
	},
	{
		id: 'cross-platform',
		term: '크로스 플랫폼',
		description: '한 번의 코드로 여러 플랫폼(iOS, Android, Web 등)에서 동작하는 애플리케이션을 개발하는 방식.',
		category: 'mobile'
	},
	// 새로운 기술 용어들 추가
	{
		id: 'react',
		term: 'React',
		description: 'Facebook에서 개발한 JavaScript 라이브러리. 컴포넌트 기반 개발과 가상 DOM을 사용하여 효율적인 UI 구축이 가능합니다.',
		category: 'frontend'
	},
	{
		id: 'nextjs',
		term: 'Next.js',
		description: 'React 기반의 풀스택 프레임워크. SSR(서버 사이드 렌더링), SSG(정적 사이트 생성), API 라우트 등을 지원합니다.',
		category: 'frontend'
	},
	{
		id: 'react-native',
		term: 'React Native',
		description: 'React 기반의 크로스 플랫폼 모바일 앱 개발 프레임워크. 웹뷰 기반으로 빠른 개발이 가능하지만 네이티브 성능에는 한계가 있습니다.',
		category: 'mobile'
	},
	{
		id: 'nodejs',
		term: 'Node.js',
		description: 'JavaScript 런타임 환경. 비동기 이벤트 기반으로 빠른 개발이 가능하고, npm 생태계를 활용할 수 있습니다.',
		category: 'backend'
	},
	{
		id: 'flask',
		term: 'Flask',
		description: 'Python 기반의 가벼운 웹 프레임워크. 최소한의 구조로 유연한 설계가 가능하고, 마이크로서비스에 적합합니다.',
		category: 'backend'
	},
	{
		id: 'mysql',
		term: 'MySQL',
		description: '오라클에서 개발한 오픈소스 관계형 데이터베이스. 안정성과 성능이 검증되어 널리 사용됩니다.',
		category: 'database'
	},
	{
		id: 'litesql',
		term: 'LiteSQL',
		description: '경량화된 SQL 데이터베이스. 임베디드 시스템이나 모바일 앱에서 사용하기 적합하며, 리소스 사용량이 적습니다.',
		category: 'database'
	}
];

// 용어를 ID로 찾는 유틸리티 함수
export function findTechTermById(id: string): TechTerm | undefined {
	return techTerms.find(term => term.id === id);
}

// 카테고리별로 용어를 찾는 유틸리티 함수
export function findTechTermsByCategory(category: TechTerm['category']): TechTerm[] {
	return techTerms.filter(term => term.category === category);
}
