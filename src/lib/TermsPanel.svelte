<script lang="ts">
	import { slide } from 'svelte/transition';
	import type { TechTerm } from './techTerms';
	
	export let terms: TechTerm[] = [];
	export let isVisible = false;
	
	function togglePanel() {
		isVisible = !isVisible;
	}
	
	function getCategoryColor(category: TechTerm['category']): string {
		const colors: Record<TechTerm['category'], string> = {
			frontend: '#22c55e',
			backend: '#3b82f6',
			mobile: '#a855f7',
			devops: '#f59e0b',
			database: '#ef4444',
			general: '#6b7280'
		};
		return colors[category];
	}
</script>

<div class="terms-panel-container">
	<button 
		class="terms-toggle" 
		on:click={togglePanel}
		class:active={isVisible}
	>
		📚 용어 설명 ({terms.length})
	</button>
	
	{#if isVisible && terms.length > 0}
		<div class="terms-panel" transition:slide={{ duration: 300 }}>
			<div class="terms-header">
				<h3>이 슬라이드의 주요 용어</h3>
				<button class="close-btn" on:click={togglePanel}>×</button>
			</div>
			<div class="terms-grid">
				{#each terms as term}
					<div class="term-card" style="--category-color: {getCategoryColor(term.category)}">
						<div class="term-header">
							<span class="term-name">{term.term}</span>
							<span class="term-category">{term.category}</span>
						</div>
						<div class="term-description">
							{term.description}
						</div>
					</div>
				{/each}
			</div>
		</div>
	{/if}
</div>

<style>
	.terms-panel-container {
		position: fixed;
		bottom: 20px;
		left: 20px;
		z-index: 1000;
	}

	.terms-toggle {
		padding: 0.75rem 1.5rem;
		border: none;
		border-radius: 25px;
		background: rgba(255, 255, 255, 0.2);
		color: white;
		cursor: pointer;
		transition: all 0.3s ease;
		font-size: 1rem;
		backdrop-filter: blur(10px);
		border: 1px solid rgba(255, 255, 255, 0.3);
	}

	.terms-toggle:hover {
		background: rgba(255, 255, 255, 0.3);
		transform: translateY(-2px);
	}

	.terms-toggle.active {
		background: rgba(34, 197, 94, 0.3);
		border-color: rgba(34, 197, 94, 0.5);
	}

	.terms-panel {
		position: absolute;
		bottom: 60px;
		left: 0;
		width: 600px;
		max-height: 500px;
		background: rgba(0, 0, 0, 0.9);
		border-radius: 12px;
		backdrop-filter: blur(20px);
		border: 1px solid rgba(255, 255, 255, 0.1);
		box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
		overflow: hidden;
	}

	.terms-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 1rem 1.5rem;
		background: rgba(255, 255, 255, 0.1);
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);
	}

	.terms-header h3 {
		margin: 0;
		color: white;
		font-size: 1.1rem;
		font-weight: 600;
	}

	.close-btn {
		background: none;
		border: none;
		color: rgba(255, 255, 255, 0.7);
		font-size: 1.5rem;
		cursor: pointer;
		padding: 0;
		width: 30px;
		height: 30px;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 50%;
		transition: all 0.3s ease;
	}

	.close-btn:hover {
		background: rgba(255, 255, 255, 0.1);
		color: white;
	}

	.terms-grid {
		padding: 1.5rem;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
		gap: 1rem;
		max-height: 400px;
		overflow-y: auto;
	}

	.term-card {
		background: rgba(255, 255, 255, 0.1);
		border: 2px solid transparent;
		border-radius: 8px;
		padding: 1rem;
		transition: all 0.3s ease;
		border-left-color: var(--category-color);
	}

	.term-card:hover {
		background: rgba(255, 255, 255, 0.15);
		transform: translateY(-2px);
	}

	.term-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 0.75rem;
	}

	.term-name {
		font-weight: 600;
		color: var(--category-color);
		font-size: 1.1rem;
	}

	.term-category {
		background: rgba(255, 255, 255, 0.2);
		padding: 0.25rem 0.5rem;
		border-radius: 12px;
		font-size: 0.7rem;
		text-transform: uppercase;
		font-weight: 500;
		color: white;
	}

	.term-description {
		color: rgba(255, 255, 255, 0.9);
		line-height: 1.5;
		font-size: 0.9rem;
	}

	/* Custom scrollbar */
	.terms-grid::-webkit-scrollbar {
		width: 6px;
	}

	.terms-grid::-webkit-scrollbar-track {
		background: rgba(255, 255, 255, 0.1);
		border-radius: 3px;
	}

	.terms-grid::-webkit-scrollbar-thumb {
		background: rgba(255, 255, 255, 0.3);
		border-radius: 3px;
	}

	.terms-grid::-webkit-scrollbar-thumb:hover {
		background: rgba(255, 255, 255, 0.5);
	}

	@media (max-width: 768px) {
		.terms-panel {
			width: 350px;
			left: -50px;
		}
		
		.terms-grid {
			grid-template-columns: 1fr;
			gap: 0.75rem;
		}
		
		.terms-toggle {
			padding: 0.5rem 1rem;
			font-size: 0.9rem;
		}
	}
</style>
