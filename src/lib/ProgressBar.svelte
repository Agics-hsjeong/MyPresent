<script lang="ts">
	export let currentSlide: number;
	export let totalSlides: number;
	
	$: progress = (currentSlide / (totalSlides - 1)) * 100;
</script>

<div class="progress-container">
	<div class="progress-bar">
		<div class="progress-fill" style="width: {progress}%"></div>
	</div>
	<div class="progress-text">
		{currentSlide + 1} / {totalSlides}
	</div>
</div>

<style>
	.progress-container {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 1000;
		padding: 1rem;
		background: rgba(0, 0, 0, 0.1);
		backdrop-filter: blur(10px);
	}

	.progress-bar {
		width: 100%;
		height: 4px;
		background: rgba(255, 255, 255, 0.2);
		border-radius: 2px;
		overflow: hidden;
		margin-bottom: 0.5rem;
	}

	.progress-fill {
		height: 100%;
		background: linear-gradient(90deg, #4ade80, #22c55e);
		border-radius: 2px;
		transition: width 0.3s ease;
		box-shadow: 0 0 10px rgba(74, 222, 128, 0.5);
	}

	.progress-text {
		text-align: center;
		color: rgba(255, 255, 255, 0.8);
		font-size: 0.9rem;
		font-weight: 500;
	}
</style>

