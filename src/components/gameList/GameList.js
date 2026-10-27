import React from 'react';
import './gameList.scss';
import VGService from '../../services/VGService';
import ErrorMessage from '../errorMessage/ErrorMessage';
import Spinner from '../spinner/Spinner';


class GameList extends React.Component {
    state = {
        games: [],
        loading: true,
        error: false,
    }
    
    vgService = new VGService();
    
    onGamesLoaded = (games) => {
        this.setState({
            games: games,
            loading: false,
        });
    }
    
    onGamesError = () => {
        this.setState({
            loading: false,
            error: true,
        });
    }
    
    getGames = async () => {
        try {
            const response = await this.vgService.getAllGames();
            
            this.onGamesLoaded(response);
        } catch (error) {
            console.log(error);
            this.onGamesError();
        }
    }
    
    renderGames = (games) => {
        const items = games.map((game) => {
            return (
                <li className="game__item" key={game.id} onClick={() => this.props.onGameSelected(game.id)}>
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
    
    renderContent = ({ games, loading, error }) => {
        if (loading) return <Spinner />
        if (error) return <ErrorMessage />
        
        return this.renderGames(games);
    }
    
    componentDidMount() {
        this.getGames();
    }
    
    render() {
        return (
            <div className="game__list">
                {this.renderContent(this.state)}
                <button className="button button__main button__long">
                    <div className="inner">load more</div>
                </button>
            </div>
        );
    }
}


export default GameList;