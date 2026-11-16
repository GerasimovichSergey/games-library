import React from 'react';
import './gamesList.scss';
import VGService from '../../services/VGService';
import ErrorMessage from '../errorMessage/ErrorMessage';
import Spinner from '../spinner/Spinner';
import PropTypes from 'prop-types';


class GamesList extends React.Component {
    state = {
        games: [],
        loading: true,
        error: false,
        newItemsLoading: true,
        page: 0,
    }
    
    vgService = new VGService();
    
    componentDidMount() {
        this.getGames();
    }
    
    onGamesLoaded = (games) => {
        this.setState((prevState) => {
            return ({
                games: [...prevState.games, ...games],
                loading: false,
                newItemsLoading: false,
            });
        });
    }
    
    onGamesError = () => {
        this.setState({
            loading: false,
            error: true,
        });
    }
    
    getGames = async (page) => {
        this.setState({ newItemsLoading: true });
        
        try {
            const response = await this.vgService.getAllGames(page);
            
            this.onGamesLoaded(response);
            this.setState((prevState) => ({ page: prevState.page + 1 }));
        } catch (error) {
            console.log(error);
            this.onGamesError();
        }
    }
    
    renderGames = (games) => {
        console.log(this.props.gameId);
        const items = games.map((game) => {
            return (
                <li className={game.id === this.props.gameId ? 'game__item game__item_selected' : 'game__item'}
                    key={game.id}
                    onClick={() => this.props.onGameSelected(game.id)}>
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
    
    render() {
        return (
            <div className="game__list">
                {this.renderContent(this.state)}
                <button className="button button__main button__long"
                        onClick={() => this.getGames(this.state.page + 1)}
                        disabled={this.state.newItemsLoading}
                >
                    <div className="inner">load more</div>
                </button>
            </div>
        );
    }
}

GamesList.propTypes = {
    onGameSelected: PropTypes.func.isRequired,
}


export default GamesList;