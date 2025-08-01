import { TaskModel } from './TaskModel.svelte';
import { createTask, getAllTasks } from './tasks.remote';

export class TaskListModel {
	public tasks: TaskModel[] = $state([]);
	public isLoading: boolean = $state(false);
	public newTaskTitle: string = $state('');
	public error: string = $state('');

	constructor(tasks: TaskModel[] = []) {
		this.tasks = tasks;
	}

	public taskCount = $derived(this.tasks.length);
	public completedCount = $derived(this.tasks.filter((task) => task.completed).length);
	public pendingCount = $derived(this.tasks.filter((task) => !task.completed).length);

	public async loadTasks() {
		this.isLoading = true;
		this.error = '';

		try {
			const taskData = await getAllTasks();
			this.tasks = taskData.map((task) => new TaskModel(task));
		} catch (error) {
			console.error('Error loading tasks:', error);
			this.error = 'Failed to load tasks';
		} finally {
			this.isLoading = false;
		}
	}

	public async addTask() {
		if (!this.newTaskTitle.trim()) return;

		this.isLoading = true;
		this.error = '';

		try {
			const newTask = await createTask({
				title: this.newTaskTitle.trim()
			});
			this.tasks.push(new TaskModel(newTask));
			this.newTaskTitle = '';
		} catch (error) {
			console.error('Error creating task:', error);
			this.error = 'Failed to create task';
		} finally {
			this.isLoading = false;
		}
	}
}
