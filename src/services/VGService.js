import { useHttp } from '../components/hooks/http.hook';


const VGService = () => {
    const { loading, request, error, clearError } = useHttp();
    
    const apiUrl = process.env.REACT_APP_API_URL;
    const apiKey = process.env.REACT_APP_API_KEY;
    const pageSize = 9;
    const defaultPage = 1;
    
    const getAllGames = async (page = defaultPage) => {
        const response = await request(`${apiUrl}/games?page_size=${pageSize}&page=${page}&key=${apiKey}`);
        
        return response.results.map((game) => _transformGameData(game));
    };
    
    const getGame = async (id) => {
        const response = await request(`${apiUrl}/games/${id}?key=${apiKey}`);
        
        return _transformGameData(response);
    };
    
    const _transformGameData = (game) => {
        return {
            id: game.id,
            name: game.name,
            description: game.description_raw,
            thumbnail: game.background_image,
            homepage: game.website,
            wiki: game.website,
            platforms: game.platforms,
        };
    };
    
    return { error, loading, clearError, getAllGames, getGame };
}


export default VGService;