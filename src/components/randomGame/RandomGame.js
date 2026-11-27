import { useEffect, useState } from 'react';
import mjolnir from '../../resources/img/mjolnir.png';
import VGService from '../../services/VGService';
import Spinner from '../spinner/Spinner';
import ErrorMessage from '../errorMessage/ErrorMessage';
import './randomGame.scss';


const RandomGame = () => {
    const [game, setGame] = useState(null);
    const { loading, error, getGame, clearError } = VGService();
    
    useEffect(() => {
        updateGame();
    }, []);
    
    const onGameLoaded = (game) => {
        setGame(game);
    };
    
    const updateGame = async () => {
        clearError();
        
        const id = Math.floor(Math.random() * 901232) + 1;
        
        try {
            const response = await getGame(id);
            
            onGameLoaded(response);
        } catch (error) {
            console.log(error);
        }
    };
    
    const renderContent = () => {
        if (loading) return <Spinner />;
        if (error) return <ErrorMessage />;
        
        return <View game={game} />
    };
    
    return (
        <div className="randomgame">
            {renderContent()}
            <div className="randomgame__static">
                <p className="randomgame__title">
                    Random game for today!<br />
                    Do you want to get to know about better?
                </p>
                <p className="randomgame__title">
                    Or choose another one
                </p>
                <button className="button button__main">
                    <div className="inner" onClick={updateGame}>try it</div>
                </button>
                <img src={mjolnir} alt="mjolnir" className="randomgame__decoration" />
            </div>
        </div>
    );
}

const View = (props) => {
    const { game } = props;
    
    if (!game) return null;
    
    return (
        <div className="randomgame__block">
            <img src={game.thumbnail} alt="Random game" className="randomgame__img" />
            <div className="randomgame__info">
                <p className="randomgame__name">{game.name}</p>
                <p className="randomgame__descr">{game.description ? `${game.description.slice(0, 210).trimEnd()}...` : 'There is no description for this game'}</p>
                <div className="randomgame__btns">
                    <a href={game.homepage} className="button button__main">
                        <div className="inner">homepage</div>
                    </a>
                    <a href={game.wiki} className="button button__secondary">
                        <div className="inner">Wiki</div>
                    </a>
                </div>
            </div>
        </div>
    );
}


export default RandomGame;