import React from 'react';
import './randomGame.scss';
import mjolnir from '../../resources/img/mjolnir.png';
import VGService from '../../services/VGService';
import Spinner from '../spinner/Spinner';
import ErrorMessage from '../errorMessage/ErrorMessage';


class RandomGame extends React.Component {
    state = {
        game: {},
        loading: true,
        error: false,
    }
    
    componentDidMount() {
        this.updateGame();
    }
    
    vgService = new VGService();
    
    onGameLoaded = (game) => {
        console.log(game);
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
    
    updateGame = async () => {
        this.setState({
            loading: true,
            error: false,
        });
        
        const id = Math.floor(Math.random() * 901232) + 1;
        
        try {
            const response = await this.vgService.getGame(id);
            
            this.onGameLoaded(response);
        } catch (error) {
            console.log(error);
            this.onError();
        }
    }
    
    render() {
        const { game, loading, error } = this.state;
        
        const errorMessage = error ? <ErrorMessage /> : null;
        const spinner = loading ? <Spinner /> : null;
        const content = !(errorMessage || spinner) ? <View game={game} /> : null;
        
        return (
            <div className="randomgame">
                {errorMessage}
                {spinner}
                {content}
                <div className="randomgame__static">
                    <p className="randomgame__title">
                        Random game for today!<br />
                        Do you want to get to know about better?
                    </p>
                    <p className="randomgame__title">
                        Or choose another one
                    </p>
                    <button className="button button__main">
                        <div className="inner" onClick={this.updateGame}>try it</div>
                    </button>
                    <img src={mjolnir} alt="mjolnir" className="randomgame__decoration" />
                </div>
            </div>
        );
    }
}

const View = (props) => {
    const { game } = props;
    
    return (
        <div className="randomgame__block">
            <img src={game.thumbnail} alt="Random game" className="randomgame__img"  />
            <div className="randomgame__info">
                <p className="randomgame__name">{game.name}</p>
                <p className="randomgame__descr">{game.description}</p>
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