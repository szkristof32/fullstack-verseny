import { user } from '$lib/server/db/auth.schema.js';
import { db } from '$lib/server/db/index.js';
import { error, json } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';

export const GET = async ({ url }) => {
	const userId = url.searchParams.get("userId");
	if (!userId)
		throw error(401);
	
	const userInfo = await db.select({ name: user.name, role: user.role }).from(user).where(eq(user.id, userId));

	return json(userInfo[0]);
};