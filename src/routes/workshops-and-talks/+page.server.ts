import { dev } from '$app/environment';
import { workshops } from '$lib/server/teaching';

export function load() {
	return {
		workshops: workshops.map(({ id, title, deck, details }) => ({
			id, title, deck, details
		})),
		// The local teaching repository is never sent with a production page response.
		library: dev ? workshops.map(({ id, title, links }) => ({ id, title, links })) : []
	};
}
