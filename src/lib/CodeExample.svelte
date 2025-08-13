<script lang="ts">
	export let language: string;
	export let code: string;
	export let title: string;
	export let description: string;
	
	let isExpanded = false;
	
	function toggleExpanded() {
		isExpanded = !isExpanded;
	}
	
	function copyCode() {
		navigator.clipboard.writeText(code);
	}
</script>

<div class="code-example">
	<div class="code-header">
		<div class="code-info">
			<span class="language-badge">{language}</span>
			<h4 class="code-title">{title}</h4>
		</div>
		<div class="code-actions">
			<button class="action-btn" on:click={copyCode} title="코드 복사">
				📋
			</button>
			<button class="action-btn" on:click={toggleExpanded} title="코드 확장/축소">
				{isExpanded ? '📉' : '📈'}
			</button>
		</div>
	</div>
	
	<p class="code-description">{description}</p>
	
	<div class="code-container" class:expanded={isExpanded}>
		<pre class="code-block"><code class="language-{language.toLowerCase()}">{code}</code></pre>
	</div>
</div>

<style>
	.code-example {
		background: rgba(0, 0, 0, 0.8);
		border-radius: 12px;
		padding: 1.5rem;
		margin: 1.5rem 0;
		border: 1px solid rgba(255, 255, 255, 0.1);
		backdrop-filter: blur(10px);
	}

	.code-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 1rem;
	}

	.code-info {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.language-badge {
		background: linear-gradient(45deg, #3b82f6, #1d4ed8);
		color: white;
		padding: 0.25rem 0.75rem;
		border-radius: 20px;
		font-size: 0.8rem;
		font-weight: 600;
		text-transform: uppercase;
	}

	.code-title {
		color: white;
		margin: 0;
		font-size: 1.1rem;
		font-weight: 600;
	}

	.code-actions {
		display: flex;
		gap: 0.5rem;
	}

	.action-btn {
		background: rgba(255, 255, 255, 0.1);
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

	.action-btn:hover {
		background: rgba(255, 255, 255, 0.2);
		transform: translateY(-2px);
	}

	.code-description {
		color: rgba(255, 255, 255, 0.9);
		margin: 0 0 1rem 0;
		line-height: 1.6;
		font-size: 0.95rem;
	}

	.code-container {
		max-height: 300px;
		overflow: hidden;
		transition: max-height 0.3s ease;
		border-radius: 8px;
		background: rgba(0, 0, 0, 0.5);
	}

	.code-container.expanded {
		max-height: 800px;
	}

	.code-block {
		margin: 0;
		padding: 1.5rem;
		background: transparent;
		color: #e5e7eb;
		font-family: 'Fira Code', 'Monaco', 'Consolas', monospace;
		font-size: 0.9rem;
		line-height: 1.5;
		overflow-x: auto;
		white-space: pre;
	}

	/* Syntax highlighting */
	.code-block .language-dart .keyword { color: #c084fc; }
	.code-block .language-dart .string { color: #86efac; }
	.code-block .language-dart .comment { color: #6b7280; }
	.code-block .language-dart .class { color: #60a5fa; }
	.code-block .language-dart .function { color: #fbbf24; }

	.code-block .language-typescript .keyword { color: #c084fc; }
	.code-block .language-typescript .string { color: #86efac; }
	.code-block .language-typescript .comment { color: #6b7280; }
	.code-block .language-typescript .class { color: #60a5fa; }
	.code-block .language-typescript .function { color: #fbbf24; }

	.code-block .language-python .keyword { color: #c084fc; }
	.code-block .language-python .string { color: #86efac; }
	.code-block .language-python .comment { color: #6b7280; }
	.code-block .language-python .class { color: #60a5fa; }
	.code-block .language-python .function { color: #fbbf24; }

	@media (max-width: 768px) {
		.code-example {
			padding: 1rem;
		}
		
		.code-header {
			flex-direction: column;
			align-items: flex-start;
			gap: 1rem;
		}
		
		.code-block {
			font-size: 0.8rem;
			padding: 1rem;
		}
	}
</style>

