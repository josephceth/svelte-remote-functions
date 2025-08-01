<script lang="ts">
	import PokemonList from '$lib/pokemon/PokemonList.svelte';
</script>

<main class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
	<!-- Navigation -->
	<nav class="border-b bg-white shadow-sm">
		<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
			<div class="flex h-16 justify-between">
				<div class="flex items-center">
					<h1 class="text-xl font-semibold text-gray-900">Remote Functions Demo</h1>
				</div>
				<div class="flex items-center space-x-4">
					<a
						href="/"
						class="rounded-md px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:text-blue-600"
					>
						Pokemon
					</a>
					<a
						href="/tasks"
						class="rounded-md px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:text-green-600"
					>
						Tasks
					</a>
				</div>
			</div>
		</div>
	</nav>

	<!-- Content -->
	<div class="py-8">
		<PokemonList />
	</div>
</main>
