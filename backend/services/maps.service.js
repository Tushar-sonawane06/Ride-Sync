const axios = require('axios');

module.exports.getAddressCoordinate = async (address) => {
	if (!address?.trim()) {
		throw new Error('Address is required');
	}

	const response = await axios.get('https://photon.komoot.io/api/', {
		params: { q: address, limit: 1 },
		headers: { 'User-Agent': 'RideSync/1.0' },
		timeout: 5000
	});

	const coordinates = response.data.features?.[0]?.geometry?.coordinates;
	if (!coordinates) {
		throw new Error('No coordinates found for the provided address');
	}

	const [longitude, latitude] = coordinates;
	return { latitude, longitude };
};

module.exports.getDistanceTime = async (origin, destination) => {
    if (!origin || !destination) {
        throw new Error('Origin and destination are required');
    }

    try {
        const [from, to] = await Promise.all([
            module.exports.getAddressCoordinate(origin),
            module.exports.getAddressCoordinate(destination)
        ]);

        // OSRM expects longitude,latitude
        const url = `https://router.project-osrm.org/route/v1/driving/${from.longitude},${from.latitude};${to.longitude},${to.latitude}`;

        const response = await axios.get(url, {
            params: { overview: false },
            headers: { 'User-Agent': 'RideSync/1.0' },
            timeout: 5000
        });

        const route = response.data.routes?.[0];
        if (response.data.code !== 'Ok' || !route) {
            throw new Error('No route found');
        }

        return {
            distance: {
                text: `${(route.distance / 1000).toFixed(1)} km`,
                value: route.distance // metres
            },
            duration: {
                text: `${Math.round(route.duration / 60)} mins`,
                value: route.duration // seconds
            }
        };
    } catch (err) {
        console.error(err.message);
        throw err;
    }
};

module.exports.getAutoCompleteSuggestions = async (input) => {
    if (!input) {
        throw new Error('Query is required');
    }

    try {
        const response = await axios.get('https://photon.komoot.io/api/', {
            params: { q: input, limit: 5, lat: 18.52, lon: 73.86 }, // favours Pune
            headers: { 'User-Agent': 'RideSync/1.0' },
            timeout: 5000
        });

        return response.data.features.map(({ properties: p, geometry }) => ({
            description: [...new Set([p.name, p.street, p.city, p.state, p.country].filter(Boolean))].join(', '),
            latitude: geometry.coordinates[1],
            longitude: geometry.coordinates[0]
        }));
    } catch (err) {
        console.error(err.message);
        throw err;
    }
};