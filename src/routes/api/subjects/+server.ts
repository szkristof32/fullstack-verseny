import { db } from '$lib/server/db/index.js';
import { session, subject } from "$lib/server/db/schema.js";
import { error, json } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';

export const GET = async ({ url }) => {
	const userId = url.searchParams.get("userId") ?? "0";
	const sessions = await db.select().from(session).where(eq(session.userId, userId));
	if (!sessions || sessions.length === 0)
		throw error(401);

	const subjects = await db.select().from(subject);

	return json(subjects);
};

export const PUT = async ({ url, request }) => {
	const userId = url.searchParams.get("userId") ?? "0";
	const sessions = await db.select().from(session).where(eq(session.userId, userId));
	if (!sessions || sessions.length === 0)
		throw error(401);

	const body = await request.json();
	const insert = await db.insert(subject).values(body);

	return json(insert);
};

