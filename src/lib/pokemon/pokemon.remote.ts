import { query } from '$app/server';
import type { PokemonModel } from '$lib/pokemon/PokemonModel.svelte';
import { z } from 'zod';

let generationSchema = z.string();

export const getAllPokemon = query(
	generationSchema,
	async (generation): Promise<PokemonModel[]> => {
		await new Promise((resolve) => setTimeout(resolve, 2000));
		const response = await fetch(`https://pokeapi.co/api/v2/generation/${generation}`);
		if (!response.ok) {
			const error = await response.text();
			throw new Error(
				`Failed to fetch pokemon ${response.statusText} ${response.status} ${response.url} ${error}`
			);
		}
		const data = await response.json();
		return data.pokemon_species;
	}
);
