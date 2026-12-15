<script lang="ts">
    const { user_id, firstname, lastname, email, class: className = "" } = $props();
</script>

<div class="bg-(--color-primary) dark:bg-(--color-primary-dark) { className } flex flex-row justify-between full-w mx-[10vw] min-[768px]:mx-[20vw] min-[1100px]:mx-[25vw] p-2 px-3 rounded-2xl">
    <span>{ user_id }</span>
    <div class="gap-1 flex flex-row"><span>{ firstname }</span> <span class="font-bold">{ lastname }</span></div>
    <span>{ email }</span>

    <form action='/api/remove_admin' method="POST">
        <button type="submit" class="flex items-center justify-center">
            <img src="/svg/delete_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg" alt=""/>
        </button>
    </form>
</div>