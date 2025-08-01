<script lang="ts">
	import { onMount } from 'svelte';
	import { TaskListModel } from './TaskListModel.svelte';
	import TaskComponent from './TaskComponent.svelte';

	let taskListModel = new TaskListModel();

	onMount(() => {
		taskListModel.loadTasks();
	});

	async function handleAddTask() {
		await taskListModel.addTask();
	}

	function handleKeyPress(event: KeyboardEvent) {
		if (event.key === 'Enter') {
			handleAddTask();
		}
	}
</script>

<div class="mx-auto max-w-2xl space-y-6 p-6">
	<!-- Header -->
	<div class="space-y-2 text-center">
		<h1 class="text-3xl font-bold text-gray-900">Todo App</h1>
		<p class="text-gray-600">Manage your tasks efficiently</p>
	</div>

	<!-- Add Task Form -->
	<div class="flex gap-3">
		<input
			type="text"
			bind:value={taskListModel.newTaskTitle}
			onkeydown={handleKeyPress}
			placeholder="Add a new task..."
			class="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none"
		/>
		<button
			onclick={handleAddTask}
			disabled={taskListModel.isLoading || !taskListModel.newTaskTitle.trim()}
			class="rounded-lg bg-blue-600 px-6 py-2 text-white transition-colors hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
		>
			Add
		</button>
	</div>

	<!-- Error Display -->
	{#if taskListModel.error}
		<div class="rounded-lg border border-red-200 bg-red-50 p-3">
			<p class="text-sm text-red-700">{taskListModel.error}</p>
		</div>
	{/if}

	<!-- Stats -->
	<div class="flex items-center justify-between text-sm text-gray-600">
		<div class="flex gap-4">
			<span>Total: {taskListModel.taskCount}</span>
			<span>Pending: {taskListModel.pendingCount}</span>
			<span>Completed: {taskListModel.completedCount}</span>
		</div>
	</div>

	<!-- Loading State -->
	{#if taskListModel.isLoading && taskListModel.taskCount === 0}
		<div class="flex justify-center py-8">
			<div class="loading-pulse text-lg text-gray-600">Loading tasks...</div>
		</div>
	{:else if taskListModel.taskCount === 0}
		<!-- Empty State -->
		<div class="py-12 text-center">
			<div class="mb-4 text-gray-400">
				<svg class="mx-auto h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
					/>
				</svg>
			</div>
			<p class="text-gray-500">No tasks yet. Add your first task above!</p>
		</div>
	{:else}
		<!-- Task List -->
		<div class="space-y-3">
			{#each taskListModel.tasks as task (task.id)}
				<TaskComponent {task} {taskListModel} />
			{/each}
		</div>
	{/if}

	<style>
		.loading-pulse {
			animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
		}

		@keyframes pulse {
			0%,
			100% {
				opacity: 1;
			}
			50% {
				opacity: 0.5;
			}
		}
	</style>
</div>
