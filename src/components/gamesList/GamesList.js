import { useEffect, useState } from 'react';
import './gamesList.scss';
import VGService from '../../services/VGService';
import ErrorMessage from '../errorMessage/ErrorMessage';
import Spinner from '../spinner/Spinner';
import PropTypes from 'prop-types';


const GamesList = (props) => {
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [newItemsLoading, setNewItemsLoading] = useState(true);
    const [page, setPage] = useState(0);
    
    const vgService = new VGService();
    
    useEffect(() => {
        getGames();
    }, []);
    
    const onGamesLoaded = (games) => {
        setGames((prevGames) => [...prevGames, ...games]);
        setLoading(false);
        setNewItemsLoading(false);
    }
    
    const onGamesError = () => {
        setLoading(false);
        setError(true);
    }
    
    const getGames = async (page) => {
        setNewItemsLoading(true);
        
        try {
            const response = await vgService.getAllGames(page);
            
            onGamesLoaded(response);
            setPage((prevPage) => prevPage + 1);
        } catch (error) {
            console.log(error);
            onGamesError();
        }
    }
    
    const renderGames = (games) => {
        const items = games.map((game) => {
            return (
                <li className={game.id === props.gameId ? 'game__item game__item_selected' : 'game__item'}
                    key={game.id}
                    onClick={() => props.onGameSelected(game.id)}>
                    <img src={game.thumbnail} alt={game.name} />
                    <div className="game__name">{game.name}</div>
                </li>
            );
        });
        
        return (
            <ul className="game__grid">
                {items}
            </ul>
        );
    }
    
    const renderContent = (games, loading, error) => {
        if (loading) return <Spinner />
        if (error) return <ErrorMessage />
        
        return renderGames(games);
    }
    
    return (
        <div className="game__list">
            {renderContent(games, loading, error)}
            <button className="button button__main button__long"
                    onClick={() => getGames(page + 1)}
                    disabled={newItemsLoading}
            >
                <div className="inner">load more</div>
            </button>
        </div>
    );
}

GamesList.propTypes = {
    onGameSelected: PropTypes.func.isRequired,
}


export default GamesList;