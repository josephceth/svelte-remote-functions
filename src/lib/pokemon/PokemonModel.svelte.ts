export type Pokemon = {
	name: string;
	url: string;
};

export class PokemonModel {
	public name: string = $state('');
	public url: string = $state('');

	constructor(name: string, url: string) {
		this.name = name;
		this.url = url;
	}

	public viewPokedex() {
		//open a new tab with the url
		//https://www.pokemon.com/us/pokedex/
		window.open(`https://www.pokemon.com/us/pokedex/${this.name}`, '_blank');
	}
}
