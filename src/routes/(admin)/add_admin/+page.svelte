<script>
    import TextField from "#lib/components/TextField.svelte";
</script>

<form action='/api/add_admin' method="POST">
    <TextField text="Email" id="email" />
    <TextField text="Firstname" id="firstname" />
    <TextField text="Lastname" id="lastname" />

    <input type="submit" value="Invite user" />
</form>