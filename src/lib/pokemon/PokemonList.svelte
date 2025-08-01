<script lang="ts">
	import { PokemonListModel } from './PokemonListModel.svelte';

	let pokemonList = new PokemonListModel([]);

	async function getPokemon() {
		try {
			await pokemonList.getAllPokemon(pokemonList.generation.toString());
		} catch (error) {
			alert('Error fetching pokemon');
			console.error(error);
		}
	}
</script>

<div class="mx-auto max-w-4xl space-y-6 p-6">
	<!-- Header -->
	<div class="space-y-2 text-center">
		<h1 class="text-3xl font-bold text-gray-900">Pokemon Explorer</h1>
		<p class="text-gray-600">Discover Pokemon by generation</p>
	</div>

	<!-- Generation Input -->
	<div class="flex items-center justify-center gap-4">
		<label for="generation" class="text-sm font-medium text-gray-700">Generation:</label>
		<input
			id="generation"
			type="number"
			min="1"
			max="9"
			placeholder="1-9"
			bind:value={pokemonList.generation}
			class="w-20 rounded-md border border-gray-300 px-3 py-2 focus:border-transparent focus:ring-2 focus:ring-blue-500 focus:outline-none"
		/>
		<button
			onclick={getPokemon}
			class="rounded-md bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
		>
			Get Pokemon
		</button>
	</div>

	<!-- Pokemon Count -->
	{#if pokemonList.pokemonCount > 0}
		<p class="text-center text-sm text-gray-600">
			Found {pokemonList.pokemonCount} Pokemon
		</p>
	{/if}

	<!-- Loading State -->
	{#if pokemonList.isLoading}
		<div class="flex justify-center">
			<p class="loading-pulse text-lg text-gray-600">Loading Pokemon...</p>
		</div>
	{:else if pokemonList.pokemonCount > 0}
		<!-- Pokemon Grid -->
		<div class="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
			{#each pokemonList.pokemon as p}
				<button
					onclick={() => p.viewPokedex()}
					class="rounded-lg border border-gray-200 bg-white p-3 text-sm font-medium text-gray-700 capitalize transition-all duration-200 hover:border-blue-300 hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
				>
					{p.name}
				</button>
			{/each}
		</div>
	{:else if pokemonList.generation}
		<!-- Empty State -->
		<div class="py-12 text-center">
			<p class="text-gray-500">No Pokemon found for generation {pokemonList.generation}</p>
		</div>
	{:else}
		<!-- Initial State -->
		<div class="py-12 text-center">
			<p class="text-gray-500">Enter a generation number to get started</p>
		</div>
	{/if}

	<style>
		.loading-pulse {
			animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
		}

		@keyframes pulse {
			0%,
			100% {
				opacity: 1;
			}
			50% {
				opacity: 0.5;
			}
		}
	</style>
</div>
