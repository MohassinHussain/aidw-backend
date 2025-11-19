const API_KEY = "HfGJTYQdHm39O1cK62Gju9mMI2X39i84"; // replace with your key

async function getCoordinates(address) {
  if (!address.trim()) return null;

  const url = `https://api.tomtom.com/search/2/geocode/${encodeURIComponent(
    address
  )}.json?key=${API_KEY}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      console.error("Error:", response.status, await response.text());
      return null;
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      console.log("No results found.");
      return null;
    }

    // Pick the best (first) result
    const bestResult = data.results[0];
    const { freeformAddress } = bestResult.address;
    const { lat, lon } = bestResult.position;

    console.log("Best match:");
    console.log(`  Address: ${freeformAddress}`);
    console.log(`  Latitude: ${lat}, Longitude: ${lon}`);

    return { lat, lon, freeformAddress };
  } catch (err) {
    console.error("Request failed:", err.message);
  }

  return null;
}

// Example usage
getCoordinates("Vignana ,Pragathi Nagar, Nizampet(S.O, Hyderabad");
