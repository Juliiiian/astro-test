<script lang="ts">
	let count = $state(0);
</script>

<button onclick={() => count++}>Add 1</button>
<p>{count}</p>

<style>
	p {
		color: #111111;
	}
</style>
