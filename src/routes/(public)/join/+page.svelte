<script lang="ts">
    import Header from "#lib/components/Header.svelte";
    import TextField from "#lib/components/TextField.svelte";
    import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<Header text="Join Kiwi Youth Jam" />

<form action='/api/join' method="POST">
    <TextField text="Email" id="email" readonly value={data.email} />
    <TextField text="First name" id="firstname" readonly value={data.firstname} />
    <TextField text="Last name" id="lastname" readonly value={data.lastname} />
    <input name="invite" value={data.invite} style="display: none;" />

    <TextField text="Password" id="password" type="password" />
    <input type="submit" value="Join" />
</form>