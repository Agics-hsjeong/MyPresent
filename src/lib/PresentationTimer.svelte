<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	
	let startTime: number;
	let currentTime: number;
	let timerInterval: number;
	let isRunning = false;
	
	function startTimer() {
		if (!isRunning) {
			startTime = Date.now();
			isRunning = true;
			timerInterval = setInterval(() => {
				currentTime = Date.now();
			}, 1000);
		}
	}
	
	function stopTimer() {
		if (isRunning) {
			clearInterval(timerInterval);
			isRunning = false;
		}
	}
	
	function resetTimer() {
		stopTimer();
		startTime = Date.now();
		currentTime = startTime;
	}
	
	function formatTime(ms: number): string {
		const totalSeconds = Math.floor(ms / 1000);
		const minutes = Math.floor(totalSeconds / 60);
		const seconds = totalSeconds % 60;
		return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
	}
	
	$: elapsedTime = startTime && currentTime ? currentTime - startTime : 0;
	
	onMount(() => {
		startTime = Date.now();
		currentTime = startTime;
		startTimer();
	});
	
	onDestroy(() => {
		stopTimer();
	});
</script>

<div class="timer-container">
	<div class="timer-display">
		<div class="timer-label">발표 시간</div>
		<div class="timer-time">{formatTime(elapsedTime)}</div>
	</div>
	
	<div class="timer-controls">
		<button 
			class="timer-btn"
			on:click={isRunning ? stopTimer : startTimer}
		>
			{isRunning ? '⏸️' : '▶️'}
		</button>
		<button 
			class="timer-btn"
			on:click={resetTimer}
		>
			🔄
		</button>
	</div>
</div>

<style>
	.timer-container {
		position: fixed;
		top: 100px;
		right: 20px;
		z-index: 1000;
		background: rgba(0, 0, 0, 0.8);
		border-radius: 12px;
		padding: 1rem;
		backdrop-filter: blur(10px);
		border: 1px solid rgba(255, 255, 255, 0.1);
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
	}

	.timer-display {
		text-align: center;
		margin-bottom: 1rem;
	}

	.timer-label {
		color: rgba(255, 255, 255, 0.7);
		font-size: 0.9rem;
		margin-bottom: 0.5rem;
	}

	.timer-time {
		color: white;
		font-size: 1.8rem;
		font-weight: 700;
		font-family: 'Courier New', monospace;
		text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
	}

	.timer-controls {
		display: flex;
		gap: 0.5rem;
		justify-content: center;
	}

	.timer-btn {
		background: rgba(255, 255, 255, 0.2);
		border: none;
		border-radius: 8px;
		color: white;
		cursor: pointer;
		padding: 0.5rem;
		width: 40px;
		height: 40px;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: all 0.3s ease;
		font-size: 1.2rem;
	}

	.timer-btn:hover {
		background: rgba(255, 255, 255, 0.3);
		transform: translateY(-2px);
	}

	@media (max-width: 768px) {
		.timer-container {
			top: 80px;
			right: 10px;
			padding: 0.75rem;
		}
		
		.timer-time {
			font-size: 1.5rem;
		}
		
		.timer-btn {
			width: 35px;
			height: 35px;
			font-size: 1rem;
		}
	}
</style>

