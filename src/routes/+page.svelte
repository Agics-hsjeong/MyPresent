<script lang="ts">
	import { onMount } from 'svelte';
	import Slide from '$lib/Slide.svelte';
	import ProgressBar from '$lib/ProgressBar.svelte';
	import SpeakerNotes from '$lib/SpeakerNotes.svelte';
	import SlideThumbnails from '$lib/SlideThumbnails.svelte';
	import PresentationTimer from '$lib/PresentationTimer.svelte';
	import TermsPanel from '$lib/TermsPanel.svelte';
	import { slides } from '$lib/slides';
	import { speakerNotes } from '$lib/speakerNotes';
	import { techTerms, type TechTerm } from '$lib/techTerms';

	let currentSlide = 0;
	let isFullscreen = false;

	function nextSlide() {
		if (currentSlide < slides.length - 1) {
			currentSlide++;
		}
	}

	function prevSlide() {
		if (currentSlide > 0) {
			currentSlide--;
		}
	}

	function toggleFullscreen() {
		if (!document.fullscreenElement) {
			document.documentElement.requestFullscreen();
			isFullscreen = true;
		} else {
			document.exitFullscreen();
			isFullscreen = false;
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		switch (event.key) {
			case 'ArrowRight':
			case ' ':
				nextSlide();
				break;
			case 'ArrowLeft':
				prevSlide();
				break;
			case 'f':
				toggleFullscreen();
				break;
		}
	}

	onMount(() => {
		document.addEventListener('keydown', handleKeydown);
		return () => {
			document.removeEventListener('keydown', handleKeydown);
		};
	});
</script>

<svelte:head>
	<title>Flutter/Svelte/Django 풀스택 개발자 - 발표자료</title>
</svelte:head>

	<div class="presentation-container">
	<ProgressBar {currentSlide} totalSlides={slides.length} />
	<PresentationTimer />
	<div class="slide-container">
		<Slide {slides} {currentSlide} />
	</div>
	
	<SpeakerNotes 
		notes={speakerNotes.find(note => note.slideIndex === currentSlide) || null}
	/>
	
	<SlideThumbnails {slides} {currentSlide} />
	
	<TermsPanel terms={slides[currentSlide]?.clickableTerms ? 
		slides[currentSlide]!.clickableTerms!
			.map(id => techTerms.find(term => term.id === id))
			.filter((term): term is TechTerm => term !== undefined) : []} />
	
	<div class="controls">
		<button on:click={prevSlide} disabled={currentSlide === 0}>
			← 이전
		</button>
		
		<span class="slide-counter">
			{currentSlide + 1} / {slides.length}
		</span>
		
		<button on:click={nextSlide} disabled={currentSlide === slides.length - 1}>
			다음 →
		</button>
		
		<button on:click={toggleFullscreen} class="fullscreen-btn">
			{isFullscreen ? '전체화면 해제' : '전체화면'}
		</button>
	</div>
	
	<div class="instructions">
		<p>키보드 단축키: ← → (이전/다음), 스페이스바 (다음), F (전체화면)</p>
	</div>
</div>

<style>
	.presentation-container {
		height: 100vh;
		display: flex;
		flex-direction: column;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
	}

	.slide-container {
		flex: 1;
		display: flex;
		align-items: flex-start;
		justify-content: center;
		padding: 2rem;
		overflow: hidden;
	}

	.controls {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 1rem;
		padding: 1rem;
		background: rgba(255, 255, 255, 0.1);
		backdrop-filter: blur(10px);
	}

	.controls button {
		padding: 0.5rem 1rem;
		border: none;
		border-radius: 8px;
		background: rgba(255, 255, 255, 0.2);
		color: white;
		cursor: pointer;
		transition: all 0.3s ease;
		font-size: 1rem;
	}

	.controls button:hover:not(:disabled) {
		background: rgba(255, 255, 255, 0.3);
		transform: translateY(-2px);
	}

	.controls button:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	.fullscreen-btn {
		background: rgba(255, 255, 255, 0.15) !important;
		border: 1px solid rgba(255, 255, 255, 0.3);
	}

	.slide-counter {
		color: white;
		font-size: 1.1rem;
		font-weight: 600;
		min-width: 80px;
		text-align: center;
	}

	.instructions {
		text-align: center;
		padding: 0.5rem;
		background: rgba(0, 0, 0, 0.2);
		color: rgba(255, 255, 255, 0.8);
		font-size: 0.9rem;
	}

	.instructions p {
		margin: 0;
	}
</style>
