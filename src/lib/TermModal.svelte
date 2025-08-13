<script lang="ts">
	import { fade, scale } from 'svelte/transition';
	import type { TechTerm } from './techTerms';
	
	export let term: TechTerm | null = null;
	export let isVisible = false;
	
	function closeModal() {
		isVisible = false;
		term = null;
	}
	
	function handleBackdropClick(event: MouseEvent) {
		if (event.target === event.currentTarget) {
			closeModal();
		}
	}
	
	function getCategoryColor(category: string): string {
		const colors: Record<string, string> = {
			frontend: '#22c55e',
			backend: '#3b82f6',
			mobile: '#a855f7',
			devops: '#f59e0b',
			database: '#ef4444',
			general: '#6b7280'
		};
		return colors[category] || '#6b7280';
	}
</script>

{#if isVisible && term}
	<div 
		class="modal-backdrop" 
		on:click={handleBackdropClick}
		transition:fade={{ duration: 200 }}
	>
		<div 
			class="modal-content"
			transition:scale={{ duration: 300, start: 0.8 }}
		>
			<div class="modal-header" style="--category-color: {getCategoryColor(term.category)}">
				<div class="term-info">
					<h2 class="term-title">{term.term}</h2>
					<span class="term-category">{term.category}</span>
				</div>
				<button class="close-button" on:click={closeModal}>
					<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<line x1="18" y1="6" x2="6" y2="18"></line>
						<line x1="6" y1="6" x2="18" y2="18"></line>
					</svg>
				</button>
			</div>
			
			<div class="modal-body">
				<div class="term-description">
					{term.description}
				</div>
				
				<div class="term-examples">
					<h3>사용 예시</h3>
					<div class="example-content">
						{#if term.category === 'mobile'}
							<p>Flutter에서 {term.term}는 모바일 앱의 성능과 사용자 경험을 향상시키는 데 사용됩니다.</p>
						{:else if term.category === 'frontend'}
							<p>Svelte에서 {term.term}는 웹 애플리케이션의 반응성과 성능을 개선합니다.</p>
						{:else if term.category === 'backend'}
							<p>Django에서 {term.term}는 서버의 안정성과 확장성을 보장합니다.</p>
						{:else if term.category === 'database'}
							<p>{term.term}는 데이터 처리와 저장의 효율성을 높입니다.</p>
						{:else if term.category === 'devops'}
							<p>{term.term}는 개발과 배포 과정을 자동화하고 안정화합니다.</p>
						{:else}
							<p>{term.term}는 전체 시스템의 성능과 안정성을 향상시킵니다.</p>
						{/if}
					</div>
				</div>
			</div>
			
			<div class="modal-footer">
				<button class="close-btn" on:click={closeModal}>
					닫기
				</button>
			</div>
		</div>
	</div>
{/if}

<style>
	.modal-backdrop {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background: rgba(0, 0, 0, 0.8);
		backdrop-filter: blur(8px);
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 10000;
		padding: 2rem;
	}

	.modal-content {
		background: linear-gradient(135deg, #1a1a1a, #2a2a2a);
		border-radius: 16px;
		width: 100%;
		max-width: 600px;
		max-height: 80vh;
		overflow: hidden;
		box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
		border: 1px solid rgba(255, 255, 255, 0.1);
		position: relative;
	}

	.modal-header {
		background: linear-gradient(135deg, var(--category-color), rgba(var(--category-color), 0.3));
		padding: 1.5rem 2rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);
	}

	.term-info {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.term-title {
		margin: 0;
		color: white;
		font-size: 2rem;
		font-weight: 700;
		text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
	}

	.term-category {
		background: rgba(255, 255, 255, 0.2);
		color: white;
		padding: 0.5rem 1rem;
		border-radius: 20px;
		font-size: 0.9rem;
		text-transform: uppercase;
		font-weight: 600;
		letter-spacing: 0.5px;
		align-self: flex-start;
	}

	.close-button {
		background: rgba(255, 255, 255, 0.1);
		border: none;
		color: white;
		width: 40px;
		height: 40px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		transition: all 0.3s ease;
		backdrop-filter: blur(10px);
	}

	.close-button:hover {
		background: rgba(255, 255, 255, 0.2);
		transform: scale(1.1);
	}

	.modal-body {
		padding: 2rem;
		overflow-y: auto;
		max-height: 60vh;
	}

	.term-description {
		color: rgba(255, 255, 255, 0.9);
		font-size: 1.1rem;
		line-height: 1.7;
		margin-bottom: 2rem;
		padding: 1.5rem;
		background: rgba(255, 255, 255, 0.05);
		border-radius: 12px;
		border-left: 4px solid var(--category-color);
	}

	.term-examples h3 {
		color: white;
		font-size: 1.3rem;
		margin: 0 0 1rem 0;
		font-weight: 600;
	}

	.example-content {
		color: rgba(255, 255, 255, 0.8);
		font-size: 1rem;
		line-height: 1.6;
		padding: 1rem;
		background: rgba(255, 255, 255, 0.03);
		border-radius: 8px;
		border: 1px solid rgba(255, 255, 255, 0.1);
	}

	.modal-footer {
		padding: 1.5rem 2rem;
		display: flex;
		justify-content: flex-end;
		border-top: 1px solid rgba(255, 255, 255, 0.1);
		background: rgba(0, 0, 0, 0.2);
	}

	.close-btn {
		background: linear-gradient(135deg, #ef4444, #dc2626);
		color: white;
		border: none;
		padding: 0.75rem 2rem;
		border-radius: 8px;
		font-size: 1rem;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.3s ease;
	}

	.close-btn:hover {
		transform: translateY(-2px);
		box-shadow: 0 8px 25px rgba(239, 68, 68, 0.4);
	}

	/* Custom scrollbar */
	.modal-body::-webkit-scrollbar {
		width: 6px;
	}

	.modal-body::-webkit-scrollbar-track {
		background: rgba(255, 255, 255, 0.1);
		border-radius: 3px;
	}

	.modal-body::-webkit-scrollbar-thumb {
		background: rgba(255, 255, 255, 0.3);
		border-radius: 3px;
	}

	.modal-body::-webkit-scrollbar-thumb:hover {
		background: rgba(255, 255, 255, 0.5);
	}

	@media (max-width: 768px) {
		.modal-backdrop {
			padding: 1rem;
		}
		
		.modal-content {
			max-width: 100%;
			max-height: 90vh;
		}
		
		.modal-header {
			padding: 1rem 1.5rem;
		}
		
		.term-title {
			font-size: 1.5rem;
		}
		
		.modal-body {
			padding: 1.5rem;
		}
		
		.term-description {
			font-size: 1rem;
			padding: 1rem;
		}
	}
</style>

