export interface CodeExample {
	id: string;
	language: string;
	title: string;
	description: string;
	code: string;
}

export const codeExamples: CodeExample[] = [
	{
		id: "flutter-chart",
		language: "Dart",
		title: "Flutter CustomPainter - 실시간 차트",
		description: "Canvas API를 사용하여 실시간으로 업데이트되는 차트를 구현합니다. CustomPainter를 통해 효율적인 렌더링과 애니메이션을 제공합니다.",
		code: `class RealtimeChartPainter extends CustomPainter {
  final List<double> dataPoints;
  final double animationValue;
  
  RealtimeChartPainter({
    required this.dataPoints,
    required this.animationValue,
  });

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = Colors.blue
      ..strokeWidth = 3.0
      ..style = PaintingStyle.stroke;
    
    final path = Path();
    
    if (dataPoints.isNotEmpty) {
      final stepX = size.width / (dataPoints.length - 1);
      
      for (int i = 0; i < dataPoints.length; i++) {
        final x = i * stepX;
        final y = size.height - (dataPoints[i] * size.height);
        
        if (i == 0) {
          path.moveTo(x, y);
        } else {
          path.lineTo(x, y);
        }
      }
    }
    
    // 애니메이션 효과 적용
    final animatedPath = Path.combine(
      PathOperation.union,
      path,
      path.shift(Offset(animationValue * 20, 0)),
    );
    
    canvas.drawPath(animatedPath, paint);
  }

  @override
  bool shouldRepaint(RealtimeChartPainter oldDelegate) {
    return oldDelegate.dataPoints != dataPoints ||
           oldDelegate.animationValue != animationValue;
  }
}`
	},
	{
		id: "svelte-store",
		language: "TypeScript",
		title: "Svelte Store - 복잡한 상태 관리",
		description: "Svelte Store를 사용하여 복잡한 애플리케이션 상태를 관리합니다. 구독 시스템과 반응형 업데이트를 통해 효율적인 상태 관리를 구현합니다.",
		code: `import { writable, derived, readable } from 'svelte/store';

// 사용자 인증 상태 관리
interface User {
  id: string;
  email: string;
  role: 'user' | 'admin';
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const createAuthStore = () => {
  const { subscribe, set, update } = writable<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: false,
  });

  return {
    subscribe,
    login: async (email: string, password: string) => {
      update(state => ({ ...state, isLoading: true }));
      
      try {
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });
        
        if (response.ok) {
          const user = await response.json();
          set({ user, isAuthenticated: true, isLoading: false });
        } else {
          throw new Error('Login failed');
        }
      } catch (error) {
        set({ user: null, isAuthenticated: false, isLoading: false });
        throw error;
      }
    },
    
    logout: () => {
      set({ user: null, isAuthenticated: false, isLoading: false });
    },
  };
};

export const authStore = createAuthStore();

// 파생된 상태 - 사용자 권한 확인
export const userPermissions = derived(authStore, ($auth) => {
  if (!$auth.user) return { canEdit: false, canDelete: false };
  
  return {
    canEdit: $auth.user.role === 'admin' || $auth.user.role === 'user',
    canDelete: $auth.user.role === 'admin',
  };
});

// 읽기 전용 상태 - 인증 상태 요약
export const authSummary = readable('', (set) => {
  return authStore.subscribe(($auth) => {
    if ($auth.isLoading) {
      set('인증 중...');
    } else if ($auth.isAuthenticated) {
      set(\`환영합니다, \${$auth.user?.email}님!\`);
    } else {
      set('로그인이 필요합니다.');
    }
  });
});`
	},
	{
		id: "django-websocket",
		language: "Python",
		title: "Django Channels - WebSocket 실시간 통신",
		description: "Django Channels를 사용하여 WebSocket 기반의 실시간 양방향 통신을 구현합니다. Consumer와 Routing을 통해 효율적인 메시지 처리를 제공합니다.",
		code: `import json
from channels.generic.websocket import AsyncWebsocketConsumer
from channels.db import database_sync_to_async
from django.contrib.auth.models import User
from .models import ChatRoom, Message

class ChatConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.room_name = self.scope['url_route']['kwargs']['room_name']
        self.room_group_name = f'chat_{self.room_name}'
        
        # 채팅방에 참가
        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )
        
        await self.accept()
        
        # 사용자 입장 메시지 전송
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                'type': 'chat_message',
                'message': f'{self.scope["user"].username}님이 입장했습니다.',
                'username': 'System',
                'timestamp': self.get_timestamp(),
            }
        )

    async def disconnect(self, close_code):
        # 채팅방에서 나가기
        await self.channel_layer.group_discard(
            self.room_group_name,
            self.channel_name
        )
        
        # 사용자 퇴장 메시지 전송
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                'type': 'chat_message',
                'message': f'{self.scope["user"].username}님이 퇴장했습니다.',
                'username': 'System',
                'timestamp': self.get_timestamp(),
            }
        )

    async def receive(self, text_data):
        text_data_json = json.loads(text_data)
        message = text_data_json['message']
        username = self.scope['user'].username
        
        # 메시지를 데이터베이스에 저장
        await self.save_message(username, message)
        
        # 그룹에 메시지 전송
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                'type': 'chat_message',
                'message': message,
                'username': username,
                'timestamp': self.get_timestamp(),
            }
        )

    async def chat_message(self, event):
        # WebSocket에 메시지 전송
        await self.send(text_data=json.dumps({
            'message': event['message'],
            'username': event['username'],
            'timestamp': event['timestamp'],
        }))

    @database_sync_to_async
    def save_message(self, username, message):
        user = User.objects.get(username=username)
        room = ChatRoom.objects.get(name=self.room_name)
        Message.objects.create(
            user=user,
            room=room,
            content=message
        )

    def get_timestamp(self):
        from django.utils import timezone
        return timezone.now().isoformat()

# URL 라우팅 설정
from django.urls import re_path
from . import consumers

websocket_urlpatterns = [
    re_path(r'ws/chat/(?P<room_name>\w+)/$', consumers.ChatConsumer.as_asgi()),
]`
	},
	{
		id: "shared-types",
		language: "TypeScript",
		title: "공통 비즈니스 로직 - API 응답 타입",
		description: "Flutter와 Svelte에서 공통으로 사용할 수 있는 TypeScript 인터페이스를 정의합니다. GraphQL 스키마와 연동하여 타입 안전성을 확보합니다.",
		code: `// 공통 API 응답 타입 정의
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  errors?: string[];
  timestamp: string;
}

// 사용자 관련 타입
export interface User {
  id: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  profile: UserProfile;
  createdAt: string;
  updatedAt: string;
}

export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN',
  MODERATOR = 'MODERATOR',
}

export interface UserProfile {
  avatar?: string;
  bio?: string;
  location?: string;
  website?: string;
  socialLinks: SocialLinks;
}

export interface SocialLinks {
  twitter?: string;
  github?: string;
  linkedin?: string;
}

// API 엔드포인트 타입
export interface ApiEndpoints {
  users: {
    list: '/api/users';
    detail: (id: string) => \`/api/users/\${id}\`;
    create: '/api/users';
    update: (id: string) => \`/api/users/\${id}\`;
    delete: (id: string) => \`/api/users/\${id}\`;
  };
  auth: {
    login: '/api/auth/login';
    logout: '/api/auth/logout';
    register: '/api/auth/register';
    refresh: '/api/auth/refresh';
  };
}

// GraphQL 쿼리 타입
export interface GraphQLQuery<T> {
  query: string;
  variables?: Record<string, any>;
  operationName?: string;
}

export interface GraphQLResponse<T> {
  data: T;
  errors?: GraphQLError[];
}

export interface GraphQLError {
  message: string;
  locations: { line: number; column: number }[];
  path: string[];
}

// API 클라이언트 유틸리티
export class ApiClient {
  private baseUrl: string;
  private headers: Record<string, string>;

  constructor(baseUrl: string, token?: string) {
    this.baseUrl = baseUrl;
    this.headers = {
      'Content-Type': 'application/json',
      ...(token && { Authorization: \`Bearer \${token}\` }),
    };
  }

  async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = \`\${this.baseUrl}\${endpoint}\`;
    const config: RequestInit = {
      headers: this.headers,
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'API 요청 실패');
      }

      return data;
    } catch (error) {
      throw new Error(\`API 오류: \${error.message}\`);
    }
  }

  // 사용자 관련 API 메서드
  async getUsers(): Promise<ApiResponse<User[]>> {
    return this.request<User[]>('/api/users');
  }

  async getUser(id: string): Promise<ApiResponse<User>> {
    return this.request<User>(\`/api/users/\${id}\`);
  }

  async createUser(userData: Partial<User>): Promise<ApiResponse<User>> {
    return this.request<User>('/api/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }
}`
	},
	{
		id: "cicd-pipeline",
		language: "YAML",
		title: "CI/CD 파이프라인 - GitHub Actions",
		description: "GitHub Actions를 사용하여 자동화된 테스트, 빌드, 배포 파이프라인을 구축합니다. Flutter, Svelte, Django 프로젝트를 위한 통합 CI/CD 환경을 제공합니다.",
		code: `name: Full Stack CI/CD Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

env:
  FLUTTER_VERSION: '3.19.0'
  NODE_VERSION: '18.x'
  PYTHON_VERSION: '3.11'

jobs:
  # Flutter 모바일 앱 테스트 및 빌드
  flutter:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Flutter
        uses: subosito/flutter-action@v2
        with:
          flutter-version: \${{ env.FLUTTER_VERSION }}
          channel: 'stable'
      
      - name: Install dependencies
        run: flutter pub get
      
      - name: Run tests
        run: flutter test
      
      - name: Build APK
        run: flutter build apk --release
      
      - name: Upload APK artifact
        uses: actions/upload-artifact@v4
        with:
          name: flutter-apk
          path: build/app/outputs/flutter-apk/app-release.apk

  # Svelte 웹 앱 테스트 및 빌드
  svelte:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: \${{ env.NODE_VERSION }}
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm run test
      
      - name: Build for production
        run: npm run build
      
      - name: Upload build artifact
        uses: actions/upload-artifact@v4
        with:
          name: svelte-build
          path: build/

  # Django 백엔드 테스트 및 배포
  django:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:15
        env:
          POSTGRES_PASSWORD: postgres
          POSTGRES_DB: test_db
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 5432:5432
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Python
        uses: actions/setup-python@v4
        with:
          python-version: \${{ env.PYTHON_VERSION }}
          cache: 'pip'
      
      - name: Install dependencies
        run: |
          python -m pip install --upgrade pip
          pip install -r requirements.txt
          pip install -r requirements-dev.txt
      
      - name: Run tests
        env:
          DATABASE_URL: postgres://postgres:postgres@localhost:5432/test_db
          SECRET_KEY: test-secret-key
        run: |
          python manage.py collectstatic --noinput
          python manage.py test --verbosity=2
      
      - name: Run linting
        run: |
          flake8 .
          black --check .
          isort --check-only .
      
      - name: Security check
        run: |
          bandit -r . -f json -o bandit-report.json
          safety check

  # 통합 배포
  deploy:
    needs: [flutter, svelte, django]
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Download all artifacts
        uses: actions/download-artifact@v4
      
      - name: Deploy to staging
        run: |
          echo "Deploying to staging environment..."
          # 여기에 실제 배포 스크립트 추가
      
      - name: Run integration tests
        run: |
          echo "Running integration tests..."
          # 여기에 통합 테스트 스크립트 추가
      
      - name: Deploy to production
        if: success()
        run: |
          echo "Deploying to production environment..."
          # 여기에 실제 배포 스크립트 추가
      
      - name: Notify team
        if: always()
        run: |
          echo "Deployment completed. Notifying team..."
          # 여기에 알림 스크립트 추가`
	}
];

// 코드 예제를 ID로 찾는 유틸리티 함수
export function findCodeExampleById(id: string): CodeExample | undefined {
	return codeExamples.find(example => example.id === id);
}

// 여러 코드 예제를 ID 배열로 찾는 유틸리티 함수
export function findCodeExamplesByIds(ids: string[]): CodeExample[] {
	return ids.map(id => findCodeExampleById(id)).filter(Boolean) as CodeExample[];
}
