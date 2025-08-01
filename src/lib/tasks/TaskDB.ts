import { writeFile, readFile, mkdir } from 'fs/promises';
import { join } from 'path';
import type { Task } from './TaskModel.svelte';

// Mock DB class to simulate an ORM like Prisma
export class TaskDB {
	//#region File Storage Configuration
	private static readonly DATA_DIR = join(process.cwd(), 'data');
	private static readonly TASKS_FILE = join(TaskDB.DATA_DIR, 'tasks.json');
	//#endregion

	//#region File Storage Helpers
	private static async ensureDataDir(): Promise<void> {
		try {
			await mkdir(TaskDB.DATA_DIR, { recursive: true });
		} catch (error) {
			// Directory might already exist
		}
	}

	private static async readTasksFromFile(): Promise<Task[]> {
		try {
			await TaskDB.ensureDataDir();
			const data = await readFile(TaskDB.TASKS_FILE, 'utf-8');
			return JSON.parse(data);
		} catch (error) {
			// File doesn't exist or is invalid, return empty array
			return [];
		}
	}

	private static async writeTasksToFile(tasks: Task[]): Promise<void> {
		try {
			await TaskDB.ensureDataDir();
			await writeFile(TaskDB.TASKS_FILE, JSON.stringify(tasks, null, 2), 'utf-8');
		} catch (error) {
			console.error('Error saving tasks to file:', error);
			throw new Error('Failed to save tasks');
		}
	}
	//#endregion

	//#region Basic CRUD Operations
	static async findMany(): Promise<Task[]> {
		return await TaskDB.readTasksFromFile();
	}

	static async create(data: { title: string; createdAt: string }): Promise<Task> {
		const newTask: Task = {
			id: crypto.randomUUID(),
			title: data.title,
			completed: false,
			createdAt: data.createdAt,
			updatedAt: data.createdAt
		};

		const tasks = await TaskDB.readTasksFromFile();
		tasks.push(newTask);
		await TaskDB.writeTasksToFile(tasks);

		return newTask;
	}

	static async update(id: string, data: { title?: string; completed?: boolean }): Promise<Task> {
		const tasks = await TaskDB.readTasksFromFile();
		const taskIndex = tasks.findIndex((task) => task.id === id);

		if (taskIndex === -1) {
			throw new Error('Task not found');
		}

		const updatedTask: Task = {
			...tasks[taskIndex],
			title: data.title ?? tasks[taskIndex].title,
			completed: data.completed ?? tasks[taskIndex].completed,
			updatedAt: new Date().toISOString()
		};

		tasks[taskIndex] = updatedTask;
		await TaskDB.writeTasksToFile(tasks);

		return updatedTask;
	}

	static async delete(id: string): Promise<{ success: boolean }> {
		const tasks = await TaskDB.readTasksFromFile();
		const filteredTasks = tasks.filter((task) => task.id !== id);

		if (tasks.length === filteredTasks.length) {
			throw new Error('Task not found');
		}

		await TaskDB.writeTasksToFile(filteredTasks);
		return { success: true };
	}

	static async toggle(id: string): Promise<Task> {
		const tasks = await TaskDB.readTasksFromFile();
		const taskIndex = tasks.findIndex((task) => task.id === id);

		if (taskIndex === -1) {
			throw new Error('Task not found');
		}

		const updatedTask: Task = {
			...tasks[taskIndex],
			completed: !tasks[taskIndex].completed,
			updatedAt: new Date().toISOString()
		};

		tasks[taskIndex] = updatedTask;
		await TaskDB.writeTasksToFile(tasks);

		return updatedTask;
	}
	//#endregion

	//#region Additional ORM-like Methods
	static async findUnique(id: string): Promise<Task | null> {
		const tasks = await TaskDB.findMany();
		return tasks.find((task) => task.id === id) ?? null;
	}

	static async count(): Promise<number> {
		const tasks = await TaskDB.findMany();
		return tasks.length;
	}

	static async deleteMany(ids: string[]): Promise<{ success: boolean }> {
		const tasks = await TaskDB.readTasksFromFile();
		const filteredTasks = tasks.filter((task) => !ids.includes(task.id));
		await TaskDB.writeTasksToFile(filteredTasks);
		return { success: true };
	}
	//#endregion
}
