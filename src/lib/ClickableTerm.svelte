<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import { fade } from 'svelte/transition';
	import type { TechTerm } from './techTerms';
	
	export let term: TechTerm;
	export let showTooltip = false;
	
	const dispatch = createEventDispatcher();
	
	function handleClick() {
		dispatch('termClick', { term });
	}
	
	function handleMouseEnter() {
		showTooltip = true;
	}
	
	function handleMouseLeave() {
		showTooltip = false;
	}
</script>

<span 
	class="clickable-term"
	on:click={handleClick}
	on:mouseenter={handleMouseEnter}
	on:mouseleave={handleMouseLeave}
	role="button"
	tabindex="0"
>
	{term.term}
</span>

{#if showTooltip}
	<div class="tooltip" transition:fade={{ duration: 200 }}>
		<div class="tooltip-header">
			<span class="tooltip-term">{term.term}</span>
			<span class="tooltip-category">{term.category}</span>
		</div>
		<div class="tooltip-description">
			{term.description}
		</div>
	</div>
{/if}

<style>
	.clickable-term {
		color: #60a5fa;
		cursor: pointer;
		text-decoration: underline;
		text-decoration-style: dotted;
		position: relative;
		transition: all 0.2s ease;
	}

	.clickable-term:hover {
		color: #3b82f6;
		text-decoration-color: #3b82f6;
	}

	.clickable-term:focus {
		outline: 2px solid #3b82f6;
		outline-offset: 2px;
		border-radius: 4px;
	}

	.tooltip {
		position: absolute;
		bottom: 100%;
		left: 50%;
		transform: translateX(-50%);
		background: rgba(0, 0, 0, 0.95);
		color: white;
		padding: 1rem;
		border-radius: 8px;
		width: 300px;
		z-index: 1000;
		box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
		border: 1px solid rgba(255, 255, 255, 0.1);
		backdrop-filter: blur(10px);
		margin-bottom: 0.5rem;
	}

	.tooltip::after {
		content: '';
		position: absolute;
		top: 100%;
		left: 50%;
		transform: translateX(-50%);
		border: 8px solid transparent;
		border-top-color: rgba(0, 0, 0, 0.95);
	}

	.tooltip-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 0.75rem;
		padding-bottom: 0.5rem;
		border-bottom: 1px solid rgba(255, 255, 255, 0.2);
	}

	.tooltip-term {
		font-weight: 600;
		font-size: 1.1rem;
		color: #60a5fa;
	}

	.tooltip-category {
		background: rgba(255, 255, 255, 0.2);
		padding: 0.25rem 0.5rem;
		border-radius: 12px;
		font-size: 0.8rem;
		text-transform: uppercase;
		font-weight: 500;
	}

	.tooltip-description {
		line-height: 1.5;
		font-size: 0.9rem;
		color: rgba(255, 255, 255, 0.9);
	}

	/* 카테고리별 색상 */
	.tooltip-category[data-category="frontend"] {
		background: rgba(34, 197, 94, 0.3);
		color: #22c55e;
	}

	.tooltip-category[data-category="backend"] {
		background: rgba(59, 130, 246, 0.3);
		color: #3b82f6;
	}

	.tooltip-category[data-category="mobile"] {
		background: rgba(168, 85, 247, 0.3);
		color: #a855f7;
	}

	.tooltip-category[data-category="devops"] {
		background: rgba(245, 158, 11, 0.3);
		color: #f59e0b;
	}

	.tooltip-category[data-category="database"] {
		background: rgba(239, 68, 68, 0.3);
		color: #ef4444;
	}

	.tooltip-category[data-category="general"] {
		background: rgba(107, 114, 128, 0.3);
		color: #6b7280;
	}

	@media (max-width: 768px) {
		.tooltip {
			width: 250px;
			font-size: 0.85rem;
		}
	}
</style>
