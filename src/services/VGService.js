class VGService {
    apiUrl = process.env.REACT_APP_API_URL;
    apiKey = process.env.REACT_APP_API_KEY;
    pageSize = 9;
    defaultPage = 1;
    
    getData = async (url) => {
        let response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`Could not fetch ${url}, status: ${response.status}`);
        }
        
        return await response.json();
    }
    
    getAllGames = async (page = this.defaultPage) => {
        const response = await this.getData(`${this.apiUrl}/games?page_size=${this.pageSize}&page=${page}&key=${this.apiKey}`);
        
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
            description: game.description_raw,
            thumbnail: game.background_image,
            homepage: game.website,
            wiki: game.website,
            platforms: game.platforms,
        };
    }
}


export default VGService;