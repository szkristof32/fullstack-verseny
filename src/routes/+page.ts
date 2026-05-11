import { UserRole, type Class, type Student, type Subject, type Teacher, type UserInfo } from '$lib/types.js';

export const load = async ({ data, fetch }) => {
	const userInfo = await fetch(`/api/userInfo?userId=${data.user.id}`).then(response => response.json()) as UserInfo;

	if (userInfo.role === UserRole.SuperAdmin || userInfo.role === UserRole.Admin)
	{
		const teachers = fetch(`/api/teachers?userId=${data.user.id}`).then(response => response.json()) as Promise<Teacher[]>;
		const classes = fetch(`/api/classes?userId=${data.user.id}`).then(response => response.json()) as Promise<Class[]>;
		const students = fetch(`/api/students?userId=${data.user.id}`).then(response => response.json()) as Promise<Student[]>;
		const subjects = fetch(`/api/subjects?userId=${data.user.id}`).then(response => response.json()) as Promise<Subject[]>;

		return {
			user: data.user,
			role: userInfo.role,
			teachers,
			classes,
			students,
			subjects
		};
	}

	return {
		user: data.user,
		role: userInfo.role,
		teachers: [],
		classes: [],
		students: [],
		subjects: []
	};
};