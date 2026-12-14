<script lang="ts">
    import Header from '#lib/components/Header.svelte';
    import Admin from '#lib/components/Admin.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<Header text="Manage admins" />

<section id="faq" class="flex flex-col gap-2 text-(--color-text-secondary) dark:text-(--color-text-secondary-dark) mb-2">
    {#each data.admins as admin}
        <Admin user_id={ admin.user_id } firstname={ admin.firstname } lastname={ admin.lastname } email={ admin.email } />
    {/each}
</section>

<div class="flex justify-center">
    <a href='/add_admin' class="text-xl bg-primary dark:bg-(--color-primary-dark) shadow-xl rounded-xl font-display md:text-2xl transition p-2 hover:cursor-pointer hover:bg-(--color-hovered) text-(--color-text-primary) hover:dark:bg-(--color-hovered-dark) hover:text-(--color-text-hovered) hover:dark:text-(--color-text-hovered-dark)">Add admin</a>
</div>