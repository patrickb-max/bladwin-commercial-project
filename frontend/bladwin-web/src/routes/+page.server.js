/** @type {import('./$types').PageServerLoad} */
export async function load({ fetch }) {
  try {
    const response = await fetch('http://127.0.0.1:4002/api/listings/commercial');
    if (!response.ok) return { properties: [] };

    const properties = await response.json();
    return { properties };
  } catch (error) {
    console.error('Listings service fetch error:', error.message);
    return { properties: [] };
  }
}