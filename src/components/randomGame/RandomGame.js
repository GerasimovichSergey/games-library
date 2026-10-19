import React from 'react';
import './randomGame.scss';
import mjolnir from '../../resources/img/mjolnir.png';
import VGService from '../../services/VGService';


class RandomGame extends React.Component {
    constructor(props) {
        super(props);
        
        this.updateGame();
    }
    
    state = {
        game: {},
    }
    
    vgService = new VGService();
    
    onGameLoaded = (game) => {
        this.setState({ game: game });
    }
    
    updateGame = async () => {
        const id = Math.floor(Math.random() * (901232 - 1) + 1);
        const response = await this.vgService.getGame(id);
        
        this.onGameLoaded(response);
    }
    
    render() {
        const { game } = this.state;
        
        return (
            <div className="randomgame">
                <div className="randomgame__block">
                    <img src={game.thumbnail} alt="Random game" className="randomgame__img" />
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
                <div className="randomgame__static">
                    <p className="randomgame__title">
                        Random game for today!<br />
                        Do you want to get to know about better?
                    </p>
                    <p className="randomgame__title">
                        Or choose another one
                    </p>
                    <button className="button button__main">
                        <div className="inner">try it</div>
                    </button>
                    <img src={mjolnir} alt="mjolnir" className="randomgame__decoration" />
                </div>
            </div>
        )
    }
}

export default RandomGame;