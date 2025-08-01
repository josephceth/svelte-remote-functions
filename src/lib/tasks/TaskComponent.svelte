<script lang="ts">
	import { TaskModel } from './TaskModel.svelte';
	import { TaskListModel } from './TaskListModel.svelte';

	let { task, taskListModel } = $props<{
		task: TaskModel;
		taskListModel: TaskListModel;
	}>();

	async function handleToggleComplete() {
		await task.toggleComplete();
	}

	async function handleDelete() {
		if (confirm('Are you sure you want to delete this task?')) {
			await task.delete();
			taskListModel.loadTasks();
		}
	}

	async function handleSaveEdit() {
		if (task.editTitle.trim()) {
			task.saveEdit();
			await task.save();
		} else {
			task.cancelEditing();
		}
	}

	function handleKeyPress(event: KeyboardEvent) {
		if (event.key === 'Enter') {
			handleSaveEdit();
		} else if (event.key === 'Escape') {
			task.cancelEditing();
		}
	}
</script>

<div
	class="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-4 transition-shadow hover:shadow-sm"
>
	<!-- Checkbox -->
	<input
		type="checkbox"
		checked={task.completed}
		onchange={handleToggleComplete}
		class="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
	/>

	<!-- Task Content -->
	<div class="min-w-0 flex-1">
		{#if task.isEditing}
			<!-- Edit Mode -->
			<input
				type="text"
				bind:value={task.editTitle}
				onkeydown={handleKeyPress}
				onblur={handleSaveEdit}
				class="w-full rounded border border-blue-300 px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
				autofocus
			/>
		{:else}
			<!-- Display Mode -->
			<p class="text-sm text-gray-900 {task.completed ? 'text-gray-500 line-through' : ''}">
				{task.title}
			</p>
			<p class="mt-1 text-xs text-gray-500">
				Created: {task.formattedCreatedAt}
			</p>
		{/if}
	</div>

	<!-- Actions -->
	<div class="flex items-center gap-2">
		{#if !task.isEditing}
			<button
				onclick={() => task.startEditing()}
				class="p-1 text-gray-400 transition-colors hover:text-blue-600"
				title="Edit task"
			>
				<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
					/>
				</svg>
			</button>
		{/if}

		<button
			onclick={handleDelete}
			class="p-1 text-gray-400 transition-colors hover:text-red-600"
			title="Delete task"
		>
			<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
				/>
			</svg>
		</button>
	</div>
</div>
