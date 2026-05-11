<script lang='ts'>
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
</script>

<h1>Bejelentkezés</h1>

<form method="post" action="?/signInEmail" use:enhance>
	<label>
		Email cím
		<input type="email" name="email" />
	</label>
	<label>
		Jelszó
		<input type="password" name="password" />
	</label>
	<button>Bejelentkezés</button>
</form>

<p style="color: red">{form?.message ?? ''}</p>
