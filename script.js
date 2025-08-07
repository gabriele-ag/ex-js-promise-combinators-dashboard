// In questo esercizio, utilizzerai Promise.all() per creare la funzione getDashboardData(query), che accetta una città come input e recupera simultaneamente:
// Nome completo della città e paese da  /destinations?search=[query]
// (result.name, result.country, nelle nuove proprietà city e country).
// Il meteo attuale da /weathers?search={query}
// (result.temperature e result.weather_description nella nuove proprietà temperature e weather).
// Il nome dell’aeroporto principale da /airports?search={query}
// (result.name nella nuova proprietà airport).
// Utilizzerai Promise.all() per eseguire queste richieste in parallelo e poi restituirai un oggetto con i dati aggregati.


// Esercizio
// Scrivi la funzione getDashboardData(query), che deve:
// Essere asincrona (async).
// Utilizzare Promise.all() per eseguire più richieste in parallelo.
// Restituire una Promise che risolve un oggetto contenente i dati aggregati.
// Stampare i dati in console in un messaggio ben formattato.
// Testa la funzione con la query "london"

async function fetchJson(url) {
    const response = await fetch(url)
    const result = await response.json()
    return result
}

async function getDashboardData(query) {

    try {
    const baseUrl = `http://localhost:3333/`

    const destinationPromise = fetchJson(`${baseUrl}destinations?search=${query}`)
    const weatherPromise = fetchJson(`${baseUrl}weathers?search=${query}`)
    const airportPromise = fetchJson(`${baseUrl}airports?search=${query}`)

    const promises = [destinationPromise, weatherPromise, airportPromise];
    const [destination, weather, airport] = await Promise.all(promises)

    const info = {
            city: destination[0].name,
            country: destination[0].country,
            temperature: weather[0].temperature,
            weather: weather[0].weather_description,
            airport: airport[0].name
        }

    return info

    } catch(error) {
        throw new Error(`Impossibile estrarre i dati di ${info}`)
    }

}


(async () => {
    try {
        const results = await getDashboardData("london");
        console.log(results);
    } catch (error) {
        console.error(error.message);
    } finally {
        console.log("Fine!");
    }
})();