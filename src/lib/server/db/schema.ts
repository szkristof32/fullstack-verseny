import { int, mysqlTable, text, varchar } from 'drizzle-orm/mysql-core';
import { user } from './auth.schema';

export * from './auth.schema';

export const classes = mysqlTable("class", {
	id: int("id").primaryKey(),
	startYear: int("start_year").notNull(),
	variant: varchar("variant", { length: 1 }).notNull(),
	subjects: text("subjects").notNull()
});

export const student = mysqlTable("student", {
	id: int("id").primaryKey(),
	name: varchar("name", { length: 255 }),
	userId: varchar("userId", { length: 36 }).references(() => user.id),
	class: int("class").references(() => classes.id),
});

export const teacher = mysqlTable("teacher", {
	id: int("id").primaryKey(),
	name: varchar("name", { length: 255 }),
	userId: varchar("userId", { length: 36 }).references(() => user.id),
});

export const subject = mysqlTable("subject", {
	id: int("id").primaryKey(),
	name: varchar("name", { length: 32 }),
	description: varchar("description", { length: 2048 }),
	teacher: int("teacher").references(() => teacher.id)
});

export const grade = mysqlTable("grade", {
	id: int("id").primaryKey(),
	value: int("value").notNull(),
	weight: int("weight").notNull(),
	student: int("id").references(() => student.id),
	subject: int("subject").references(() => subject.id),
})
