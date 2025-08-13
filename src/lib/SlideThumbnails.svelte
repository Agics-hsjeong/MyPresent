<script lang="ts">
	import { slide } from 'svelte/transition';
	import type { SlideData } from './slides';
	
	export let slides: SlideData[];
	export let currentSlide: number;
	export let isVisible: boolean = false;
	
	function goToSlide(index: number) {
		currentSlide = index;
	}
	
	function toggleThumbnails() {
		isVisible = !isVisible;
	}
</script>

<div class="thumbnails-container">
	<button 
		class="thumbnails-toggle" 
		on:click={toggleThumbnails}
		class:active={isVisible}
	>
		🖼️ 썸네일
	</button>
	
	{#if isVisible}
		<div class="thumbnails-panel" transition:slide={{ duration: 300 }}>
			<div class="thumbnails-header">
				<h3>슬라이드 네비게이션</h3>
				<button class="close-btn" on:click={toggleThumbnails}>×</button>
			</div>
			<div class="thumbnails-grid">
				{#each slides as slide, index}
					<button 
						class="thumbnail-item"
						class:active={index === currentSlide}
						on:click={() => goToSlide(index)}
					>
						<div class="thumbnail-number">{index + 1}</div>
						<div class="thumbnail-title">
							{slide.title || `슬라이드 ${index + 1}`}
						</div>
					</button>
				{/each}
			</div>
		</div>
	{/if}
</div>

<style>
	.thumbnails-container {
		position: fixed;
		bottom: 20px;
		right: 20px;
		z-index: 1000;
	}

	.thumbnails-toggle {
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

	.thumbnails-toggle:hover {
		background: rgba(255, 255, 255, 0.3);
		transform: translateY(-2px);
	}

	.thumbnails-toggle.active {
		background: rgba(59, 130, 246, 0.3);
		border-color: rgba(59, 130, 246, 0.5);
	}

	.thumbnails-panel {
		position: absolute;
		bottom: 60px;
		right: 0;
		width: 500px;
		max-height: 600px;
		background: rgba(0, 0, 0, 0.9);
		border-radius: 12px;
		backdrop-filter: blur(20px);
		border: 1px solid rgba(255, 255, 255, 0.1);
		box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
		overflow: hidden;
	}

	.thumbnails-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 1rem 1.5rem;
		background: rgba(255, 255, 255, 0.1);
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);
	}

	.thumbnails-header h3 {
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

	.thumbnails-grid {
		padding: 1.5rem;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
		gap: 1rem;
		max-height: 500px;
		overflow-y: auto;
	}

	.thumbnail-item {
		background: rgba(255, 255, 255, 0.1);
		border: 2px solid transparent;
		border-radius: 8px;
		padding: 1rem;
		cursor: pointer;
		transition: all 0.3s ease;
		text-align: center;
		min-height: 80px;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.thumbnail-item:hover {
		background: rgba(255, 255, 255, 0.2);
		transform: translateY(-2px);
	}

	.thumbnail-item.active {
		border-color: #3b82f6;
		background: rgba(59, 130, 246, 0.2);
	}

	.thumbnail-number {
		font-size: 1.5rem;
		font-weight: 700;
		color: #3b82f6;
		margin-bottom: 0.5rem;
	}

	.thumbnail-title {
		font-size: 0.8rem;
		color: rgba(255, 255, 255, 0.9);
		line-height: 1.3;
		word-break: break-word;
	}

	/* Custom scrollbar */
	.thumbnails-grid::-webkit-scrollbar {
		width: 6px;
	}

	.thumbnails-grid::-webkit-scrollbar-track {
		background: rgba(255, 255, 255, 0.1);
		border-radius: 3px;
	}

	.thumbnails-grid::-webkit-scrollbar-thumb {
		background: rgba(255, 255, 255, 0.3);
		border-radius: 3px;
	}

	.thumbnails-grid::-webkit-scrollbar-thumb:hover {
		background: rgba(255, 255, 255, 0.5);
	}

	@media (max-width: 768px) {
		.thumbnails-panel {
			width: 350px;
			right: -50px;
		}
		
		.thumbnails-grid {
			grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
			gap: 0.75rem;
		}
		
		.thumbnail-item {
			min-height: 70px;
			padding: 0.75rem;
		}
		
		.thumbnail-number {
			font-size: 1.2rem;
		}
		
		.thumbnail-title {
			font-size: 0.7rem;
		}
	}
</style>

