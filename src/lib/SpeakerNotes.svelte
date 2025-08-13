<script lang="ts">
	import { slide } from 'svelte/transition';
	import type { SpeakerNote } from './speakerNotes';
	
	export let notes: SpeakerNote | null;
	export let isVisible: boolean = false;
	
	function toggleNotes() {
		isVisible = !isVisible;
	}
</script>

<div class="speaker-notes-container">
	<button 
		class="notes-toggle" 
		on:click={toggleNotes}
		class:active={isVisible}
	>
		📝 발표자 노트
	</button>
	
	{#if isVisible && notes}
		<div class="notes-panel" transition:slide={{ duration: 300 }}>
			<div class="notes-header">
				<h3>발표자 노트</h3>
				<button class="close-btn" on:click={toggleNotes}>×</button>
			</div>
			<div class="notes-content">
				{#each notes.notes as note}
					<p class="note-item">{note}</p>
				{/each}
			</div>
		</div>
	{/if}
</div>

<style>
	.speaker-notes-container {
		position: fixed;
		bottom: 100px;
		right: 20px;
		z-index: 1000;
	}

	.notes-toggle {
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

	.notes-toggle:hover {
		background: rgba(255, 255, 255, 0.3);
		transform: translateY(-2px);
	}

	.notes-toggle.active {
		background: rgba(74, 222, 128, 0.3);
		border-color: rgba(74, 222, 128, 0.5);
	}

	.notes-panel {
		position: absolute;
		bottom: 60px;
		right: 0;
		width: 400px;
		max-height: 500px;
		background: rgba(0, 0, 0, 0.9);
		border-radius: 12px;
		backdrop-filter: blur(20px);
		border: 1px solid rgba(255, 255, 255, 0.1);
		box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
		overflow: hidden;
	}

	.notes-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 1rem 1.5rem;
		background: rgba(255, 255, 255, 0.1);
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);
	}

	.notes-header h3 {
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

	.notes-content {
		padding: 1.5rem;
		max-height: 400px;
		overflow-y: auto;
	}

	.note-item {
		margin: 0 0 1rem 0;
		color: rgba(255, 255, 255, 0.9);
		line-height: 1.6;
		font-size: 0.95rem;
	}

	.note-item:last-child {
		margin-bottom: 0;
	}

	/* Custom scrollbar for notes */
	.notes-content::-webkit-scrollbar {
		width: 6px;
	}

	.notes-content::-webkit-scrollbar-track {
		background: rgba(255, 255, 255, 0.1);
		border-radius: 3px;
	}

	.notes-content::-webkit-scrollbar-thumb {
		background: rgba(255, 255, 255, 0.3);
		border-radius: 3px;
	}

	.notes-content::-webkit-scrollbar-thumb:hover {
		background: rgba(255, 255, 255, 0.5);
	}

	@media (max-width: 768px) {
		.notes-panel {
			width: 300px;
			right: -50px;
		}
		
		.notes-toggle {
			padding: 0.5rem 1rem;
			font-size: 0.9rem;
		}
	}
</style>

