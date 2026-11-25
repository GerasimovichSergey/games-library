import { useEffect, useState } from 'react';
import Spinner from '../spinner/Spinner';
import ErrorMessage from '../errorMessage/ErrorMessage';
import Skeleton from '../skeleton/Skeleton';
import VGService from '../../services/VGService';
import PropTypes from 'prop-types';
import './gameInfo.scss';


const GameInfo = (props) => {
    const [game, setGame] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);
    
    const vgService = new VGService();
    
    useEffect(() => {
        updateGame();
    }, [props.gameId]);
    
    const updateGame = async () => {
        const { gameId } = props;
        
        if (!gameId) {
            return;
        }
        
        setLoading(true);
        
        try {
            const response = await vgService.getGame(gameId);
            
            onGameLoaded(response);
        } catch (error) {
            console.log(error);
            onError();
        }
    }
    
    const onGameLoaded = (game) => {
        setGame(game);
        setLoading(false);
    }
    
    const onError = () => {
        setLoading(false);
        setError(true);
    }
    
    const renderGameInfo = () => {
        if (error) return <ErrorMessage />;
        if (loading) return <Spinner />;
        if (!game) return <Skeleton />;
        
        return <View game={game} />;
    }
    
    return (
        <div className="char__info">
            {renderGameInfo()}
        </div>
    );
}

const View = ({ game }) => {
    const { name, description, thumbnail, homepage, wiki, platforms } = game;
    
    return (
        <>
            <div className="char__basics">
                <img src={thumbnail} alt={name} />
                <div>
                    <div className="char__info-name">{name}</div>
                    <div className="char__btns">
                        <a href={homepage} className="button button__main">
                            <div className="inner">homepage</div>
                        </a>
                        <a href={wiki} className="button button__secondary">
                            <div className="inner">Wiki</div>
                        </a>
                    </div>
                </div>
            </div>
            <div className="char__descr">
                {description}
            </div>
            <div className="char__comics">Platforms:</div>
            <ul className="char__comics-list">
                {
                    platforms.map((platform, id) => {
                        return (
                            <li className="char__comics-item" key={id}>
                                {platform.platform.name}
                            </li>
                        );
                    })
                }
            </ul>
        </>
    );
};

GameInfo.propTypes = {
    gameId: PropTypes.number
}


export default GameInfo;