import type { classes, grade, student, subject, teacher } from "./server/db/schema";

export type Class = typeof classes.$inferSelect;
export type Student = typeof student.$inferSelect;
export type Teacher = typeof teacher.$inferSelect;
export type Subject = typeof subject.$inferSelect;
export type Grade = typeof grade.$inferSelect;

export enum UserRole {
	None = 0,
	Student,
	Teacher, Admin, SuperAdmin
};

export type UserInfo = {
	name: string,
	role: UserRole
};
