<script lang="ts">
	import { enhance } from "$app/forms";
	import { UserRole } from "$lib/types.js";

	let { data } = $props();
</script>

<h1>Üdv, {data.user.name}!</h1>

<form method="post" action="?/signOut" use:enhance>
	<button>Kijelentkezés</button>
</form>

{#if data.role == UserRole.SuperAdmin}
	<h2>Új felhasználó</h2>

	<form method="post" action="/auth/login?/signUpEmail" use:enhance>
		<label>
			Email cím
			<input type="email" name="email" />
		</label>
		<label>
			Jelszó
			<input type="password" name="password" />
		</label>
		<label>
			Név
			<input name="name" />
		</label>
		<button>Register</button>
	</form>
{/if}

<h2>Tanárok</h2>

{#await data.teachers}
	Loading...
{:then teachers}
	<table>
		<thead>
			<tr>
				<th>id</th>
				<th>Név</th>
				<th>Tárgyak</th>
				<th></th>
			</tr>
		</thead>
		<tbody>
			{#each teachers as teacher}
				<tr>
					<td>{teacher.id}</td>
					<td>{teacher.name}</td>
					<td>
						{#await data.subjects then subjects}
							<ul>
								{#each subjects.filter((sub) => sub.teacher === teacher.id) as subject}
									<li>{subject.name}</li>
								{/each}
							</ul>
						{/await}
					</td>
					<td>
						<a href="/edit/teacher?id={teacher.id}">
							<button>Szerkesztés</button>
						</a>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>

	<a href="/new/teacher">
		<button>Új</button>
	</a>
{/await}

<h2>Osztályok</h2>

{#await data.classes}
	Loading...
{:then classes}
	<table>
		<thead>
			<tr>
				<th>id</th>
				<th>Azonosító</th>
				<th>Tárgyak</th>
				<th></th>
			</tr>
		</thead>
		<tbody>
			{#each classes as _class}
				<tr>
					<td>{_class.id}</td>
					<td>{_class.startYear}/{_class.variant}</td>
					<td>
						{#await data.subjects then subjects}
							<ul>
								{#each subjects.filter((sub) => _class.subjects.split(",").includes(`${sub.id}`)) as subject}
									<li>{subject.name}</li>
								{/each}
							</ul>
						{/await}
					</td>
					<td>
						<a href="/edit/class?id={_class.id}">
							<button>Szerkesztés</button>
						</a>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>

	<a href="/new/class">
		<button>Új</button>
	</a>
{/await}

<h2>Diákok</h2>

{#await data.students}
	Loading...
{:then students}
	<table>
		<thead>
			<tr>
				<th>id</th>
				<th>Név</th>
				<th>Osztály</th>
				<th></th>
			</tr>
		</thead>
		<tbody>
			{#each students as student}
				<tr>
					<td>{student.id}</td>
					<td>{student.name}</td>
					<td>
						{#await data.classes then classes}
							{classes.find((cls) => cls.id === student.class)?.startYear}
							/
							{classes.find((cls) => cls.id === student.class)?.variant}
						{/await}
					</td>
					<td>
						<a href="/edit/student?id={student.id}">
							<button>Szerkesztés</button>
						</a>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>

	<a href="/new/student">
		<button>Új</button>
	</a>
{/await}

<h2>Tárgyak</h2>

{#await data.subjects}
	Loading...
{:then subjects}
	<table>
		<thead>
			<tr>
				<th>id</th>
				<th>Név</th>
				<th>Leírás</th>
				<th>Tanár</th>
				<th></th>
			</tr>
		</thead>
		<tbody>
			{#each subjects as subject}
				<tr>
					<td>{subject.id}</td>
					<td>{subject.name}</td>
					<td>{subject.description}</td>
					{#await data.teachers then teachers}
						<td>{teachers.find((tch) => tch.id === subject.teacher)?.name ?? "Nincs tanár"}</td>
					{/await}
					<td>
						<a href="/edit/subject?id={subject.id}">
							<button>Szerkesztés</button>
						</a>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>

	<a href="/new/subject">
		<button>Új</button>
	</a>
{/await}
