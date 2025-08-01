import { query, command } from '$app/server';
import { z } from 'zod';
import { TaskDB } from './TaskDB';

const taskSchema = z.object({
	id: z.string(),
	title: z.string().min(1, 'Title is required'),
	completed: z.boolean(),
	createdAt: z.string(),
	updatedAt: z.string()
});

const createTaskSchema = z.object({
	title: z.string().min(1, 'Title is required')
});

const updateTaskSchema = z.object({
	id: z.string(),
	title: z.string().min(1, 'Title is required'),
	completed: z.boolean()
});

const toggleTaskSchema = z.string();

// Query function to get all tasks
export const getAllTasks = query(async () => {
	const tasks = await TaskDB.findMany();
	return tasks; // Return plain Task objects, not TaskModel instances
});

// Command function to create a new task
export const createTask = command(createTaskSchema, async (data) => {
	return await TaskDB.create({
		title: data.title,
		createdAt: new Date().toISOString()
	});
});

// Command function to update a task
export const updateTask = command(updateTaskSchema, async (data) => {
	return await TaskDB.update(data.id, {
		title: data.title,
		completed: data.completed
	});
});

// Command function to delete a task
export const deleteTask = command(z.string(), async (id) => {
	return await TaskDB.delete(id);
});

// Command function to toggle task completion
export const toggleTask = command(toggleTaskSchema, async (id) => {
	return await TaskDB.toggle(id);
});
