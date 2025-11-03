export async function onRequest(context) {
    const { request, env } = context;
    const url = new URL(request.url);
    const city = url.searchParams.get('city');

    // Validate input
    if (!city) {
        return new Response(
            JSON.stringify({ error: 'City parameter is required' }),
            { 
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            }
        );
    }

    try {
        // Get API key from environment variable (secret)
        const apiKey = env.WEATHER_API_KEY;
        
        // Call the weather API
        const weatherUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}&aqi=no`;
        const weatherResponse = await fetch(weatherUrl);

        if (!weatherResponse.ok) {
            throw new Error('Weather API request failed');
        }

        const weatherData = await weatherResponse.json();

        // Return the weather data
        return new Response(
            JSON.stringify(weatherData),
            {
                headers: {
                    'Content-Type': 'application/json',
                    'Cache-Control': 'public, max-age=600' // Cache for 10 minutes
                }
            }
        );
    } catch (error) {
        return new Response(
            JSON.stringify({ error: 'Failed to fetch weather data' }),
            { 
                status: 500,
                headers: { 'Content-Type': 'application/json' }
            }
        );
    }
}
