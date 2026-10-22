class VGService {
    apiUrl = process.env.REACT_APP_API_URL;
    apiKey = process.env.REACT_APP_API_KEY;
    
    getData = async (url) => {
        let response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`Could not fetch ${url}, status: ${response.status}`);
        }
        
        return await response.json();
    }
    
    getAllGames = async () => {
        const response = await this.getData(`${this.apiUrl}/games?page_size=9&key=${this.apiKey}`);
        
        return response.results.map((game) => this._transformGameData(game));
    }
    
    getGame = async (id) => {
        const response = await this.getData(`${this.apiUrl}/games/${id}?key=${this.apiKey}`);
        
        return this._transformGameData(response);
    }
    
    _transformGameData = (game) => {
        return {
            id: game.id,
            name: game.name,
            description: game.description_raw ? `${game.description_raw.slice(0, 210).trimEnd()}...` : 'There is no description for this game',
            thumbnail: game.background_image,
            homepage: game.website,
            wiki: game.website,
        };
    }
}


export default VGService;