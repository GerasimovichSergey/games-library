import React from 'react';
import Spinner from '../spinner/Spinner';
import ErrorMessage from '../errorMessage/ErrorMessage';
import Skeleton from '../skeleton/Skeleton';
import VGService from '../../services/VGService';
import PropTypes from 'prop-types';
import './gameInfo.scss';


class GameInfo extends React.Component {
    state = {
        game: null,
        loading: false,
        error: false,
    }
    
    vgService = new VGService();
    
    componentDidMount() {
        if (this.state.game) {
            this.updateGame();
        }
    }
    
    componentDidUpdate(prevProps) {
        if (this.props.gameId !== prevProps.gameId) {
            this.updateGame();
        }
    }
    
    updateGame = async () => {
        const { gameId } = this.props;
        
        if (!gameId) {
            return;
        }
        
        this.setState({
            loading: true,
        })
        
        try {
            const response = await this.vgService.getGame(gameId);
            
            this.onGameLoaded(response);
        } catch (error) {
            console.log(error);
            this.onError();
        }
    }
    
    onGameLoaded = (game) => {
        this.setState({
            game: game,
            loading: false,
        });
    }
    
    onError = () => {
        this.setState({
            loading: false,
            error: true,
        });
    }
    
    renderGameInfo = () => {
        const { game, loading, error } = this.state;
        
        if (error) return <ErrorMessage />;
        if (loading) return <Spinner />;
        if (!game) return <Skeleton />;
        
        return <View game={game} />;
    }
    
    render() {
        return (
            <div className="char__info">
                {this.renderGameInfo()}
            </div>
        )
    }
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