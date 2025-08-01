import { getAllPokemon } from '$lib/pokemon/pokemon.remote';
import { PokemonModel } from './PokemonModel.svelte';

export class PokemonListModel {
	public generation: string = $state('');
	public pokemon: PokemonModel[] = $state([]);
	public isLoading: boolean = $state(false);

	constructor(pokemon: PokemonModel[]) {
		this.pokemon = pokemon;
	}

	public pokemonCount = $derived(this.pokemon.length);

	public async getAllPokemon(generation: string) {
		this.isLoading = true;
		try {
			const pokemon = await getAllPokemon(generation);
			this.pokemon = pokemon.map((p) => new PokemonModel(p.name, p.url));
		} catch (error) {
			console.error('Error fetching pokemon', error);
			this.pokemon = [];
			throw error;
		} finally {
			this.isLoading = false;
		}
	}
}
