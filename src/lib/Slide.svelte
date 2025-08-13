<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { quintOut } from 'svelte/easing';
	import { onMount } from 'svelte';
	import type { SlideData } from './slides';
	import CodeExample from './CodeExample.svelte';
	import { findCodeExamplesByIds } from './codeExamples';
	import { techTerms, type TechTerm } from './techTerms';
	import TermModal from './TermModal.svelte';

	export let slides: SlideData[];
	export let currentSlide: number;

	$: currentSlideData = slides[currentSlide];
	
	let selectedTerm: TechTerm | null = null;
	let isModalVisible = false;
	
	onMount(() => {
		setupClickableTerms();
	});
	
	$: if (currentSlideData) {
		setupClickableTerms();
	}
	
	function setupClickableTerms() {
		if (typeof document !== 'undefined') {
			setTimeout(() => {
				const clickableTerms = document.querySelectorAll('.clickable-term');
				clickableTerms.forEach(term => {
					const termId = term.getAttribute('data-term');
					if (termId) {
						const techTerm = techTerms.find(t => t.id === termId);
						if (techTerm) {
							term.addEventListener('click', () => showTermModal(techTerm));
						}
					}
				});
			}, 100);
		}
	}
	
	function showTermModal(term: TechTerm) {
		selectedTerm = term;
		isModalVisible = true;
	}
</script>

{#if currentSlideData}
	<div 
		class="slide"
		in:fly={{ x: 300, duration: 600, easing: quintOut }}
		out:fade={{ duration: 400 }}
	>
		<div class="slide-content">
			{#if currentSlideData.title}
				<h1 class="slide-title">{currentSlideData.title}</h1>
			{/if}
			
			{#if currentSlideData.subtitle}
				<h2 class="slide-subtitle">{currentSlideData.subtitle}</h2>
			{/if}
			
			{#if currentSlideData.content}
				<div class="slide-body">
					{@html currentSlideData.content}
				</div>
			{/if}
			
			{#if currentSlideData.image}
				<div class="slide-image">
					<img src={currentSlideData.image} alt={currentSlideData.title || '슬라이드 이미지'} />
				</div>
			{/if}
			
			{#if currentSlideData.bulletPoints}
				<ul class="bullet-points">
					{#each currentSlideData.bulletPoints as point}
						<li bind:innerHTML={point} contenteditable="false"></li>
					{/each}
				</ul>
			{/if}
			
			{#if currentSlideData.codeExamples}
				<div class="code-examples-section">
					<h3 class="code-section-title">코드 예제</h3>
					{#each findCodeExamplesByIds(currentSlideData.codeExamples) as example}
						<CodeExample 
							language={example.language}
							title={example.title}
							description={example.description}
							code={example.code}
						/>
					{/each}
				</div>
			{/if}
		</div>
	</div>
{/if}

<TermModal 
	term={selectedTerm} 
	bind:isVisible={isModalVisible} 
/>

<style>
	.slide {
		width: 100%;
		max-width: 1200px;
		height: 100%;
		display: flex;
		align-items: flex-start;
		justify-content: center;
		text-align: center;
		color: white;
		overflow-y: auto;
		padding: 2rem 0;
	}

	/* Custom scrollbar for slide */
	.slide::-webkit-scrollbar {
		width: 8px;
	}

	.slide::-webkit-scrollbar-track {
		background: rgba(255, 255, 255, 0.1);
		border-radius: 4px;
	}

	.slide::-webkit-scrollbar-thumb {
		background: rgba(255, 255, 255, 0.3);
		border-radius: 4px;
	}

	.slide::-webkit-scrollbar-thumb:hover {
		background: rgba(255, 255, 255, 0.5);
	}

	.slide-content {
		width: 100%;
		padding: 2rem;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.slide-title {
		font-size: 3.5rem;
		font-weight: 700;
		margin: 0 0 1rem 0;
		background: linear-gradient(45deg, #fff, #f0f0f0);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
		text-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
	}

	.slide-subtitle {
		font-size: 2rem;
		font-weight: 500;
		margin: 0 0 2rem 0;
		color: #e0e0e0;
		opacity: 0.9;
	}

	.slide-body {
		font-size: 1.5rem;
		line-height: 1.6;
		margin: 0 0 2rem 0;
		max-width: 800px;
		margin-left: auto;
		margin-right: auto;
	}

	.slide-image {
		margin: 2rem 0;
	}

	.slide-image img {
		max-width: 100%;
		max-height: 400px;
		border-radius: 12px;
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
	}

	.bullet-points {
		list-style: none;
		padding: 0;
		margin: 2rem 0;
		text-align: left;
		max-width: 800px;
		margin-left: auto;
		margin-right: auto;
	}

	.bullet-points li {
		font-size: 1.4rem;
		margin: 1rem 0;
		padding: 0.5rem 0;
		position: relative;
		padding-left: 2rem;
	}
	
	.clickable-term {
		cursor: pointer;
		text-decoration: underline;
		text-decoration-style: dotted;
		transition: all 0.3s ease;
		font-weight: 600;
	}
	
	/* 카테고리별 색상 구분 */
	.mobile-term {
		color: #a855f7; /* 보라색 - Mobile */
	}
	
	.frontend-term {
		color: #22c55e; /* 초록색 - Frontend */
	}
	
	.backend-term {
		color: #3b82f6; /* 파란색 - Backend */
	}
	
	.devops-term {
		color: #f59e0b; /* 노란색 - DevOps */
	}
	
	.database-term {
		color: #ef4444; /* 빨간색 - Database */
	}
	
	.general-term {
		color: #6b7280; /* 회색 - General */
	}
	
	/* 호버 효과 */
	.mobile-term:hover {
		color: #9333ea;
		text-decoration-color: #9333ea;
		transform: scale(1.05);
	}
	
	.frontend-term:hover {
		color: #16a34a;
		text-decoration-color: #16a34a;
		transform: scale(1.05);
	}
	
	.backend-term:hover {
		color: #2563eb;
		text-decoration-color: #2563eb;
		transform: scale(1.05);
	}
	
	.devops-term:hover {
		color: #d97706;
		text-decoration-color: #d97706;
		transform: scale(1.05);
	}
	
	.database-term:hover {
		color: #dc2626;
		text-decoration-color: #dc2626;
		transform: scale(1.05);
	}
	
	.general-term:hover {
		color: #4b5560;
		text-decoration-color: #4b5560;
		transform: scale(1.05);
	}

	.bullet-points li::before {
		content: '▶';
		position: absolute;
		left: 0;
		color: #4ade80;
		font-size: 1.2rem;
	}

	.code-examples-section {
		margin-top: 2rem;
		text-align: left;
		width: 100%;
	}

	.code-section-title {
		color: white;
		font-size: 1.8rem;
		margin: 0 0 1.5rem 0;
		text-align: center;
		font-weight: 600;
	}

	@media (max-width: 768px) {
		.slide-title {
			font-size: 2.5rem;
		}
		
		.slide-subtitle {
			font-size: 1.5rem;
		}
		
		.slide-body {
			font-size: 1.2rem;
		}
		
		.bullet-points li {
			font-size: 1.1rem;
		}
		
		.code-section-title {
			font-size: 1.5rem;
		}
	}
</style>
