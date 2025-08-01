import { createTask, updateTask, deleteTask, toggleTask, getAllTasks } from './tasks.remote';

export type Task = {
	id: string;
	title: string;
	completed: boolean;
	createdAt: string;
	updatedAt: string;
};

export class TaskModel {
	public id: string = $state('');
	public title: string = $state('');
	public completed: boolean = $state(false);
	public createdAt: string = $state('');
	public updatedAt: string = $state('');
	public isEditing: boolean = $state(false);
	public editTitle: string = $state('');

	public formattedCreatedAt: string = $derived(new Date(this.createdAt).toLocaleDateString());
	public formattedUpdatedAt: string = $derived(new Date(this.updatedAt).toLocaleDateString());

	constructor(task: Task) {
		this.id = task.id;
		this.title = task.title;
		this.completed = task.completed;
		this.createdAt = task.createdAt;
		this.updatedAt = task.updatedAt;
		this.editTitle = task.title;
	}

	public startEditing() {
		this.isEditing = true;
		this.editTitle = this.title;
	}

	public cancelEditing() {
		this.isEditing = false;
		this.editTitle = this.title;
	}

	public saveEdit() {
		this.title = this.editTitle;
		this.isEditing = false;
	}

	public async toggleComplete() {
		this.completed = !this.completed;
		await this.save();
	}

	public async save(): Promise<void> {
		if (this.id) {
			// Update existing task
			const updatedTask = await updateTask({
				id: this.id,
				title: this.title,
				completed: this.completed
			});
			this.createdAt = updatedTask.createdAt;
			this.updatedAt = updatedTask.updatedAt;
		} else {
			// Create new task
			const newTask = await createTask({ title: this.title });
			this.id = newTask.id;
			this.createdAt = newTask.createdAt;
			this.updatedAt = newTask.updatedAt;
		}
	}

	public async delete(): Promise<void> {
		if (this.id) {
			await deleteTask(this.id);
		}
	}
}
