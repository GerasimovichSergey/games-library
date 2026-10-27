import React from 'react';
import AppHeader from '../appHeader/AppHeader';
import RandomGame from '../randomGame/RandomGame';
import GameList from '../gameList/GameList';
import GameInfo from '../charInfo/GameInfo';

import decoration from '../../resources/img/vision.png';


class App extends React.Component {
    state = {
        selectedGame: null,
    }
    
    onGameSelected = (id) => {
        this.setState({
            selectedGame: id,
        })
    }
    
    render() {
        return (
            <div className="app">
                <AppHeader />
                <main>
                    <RandomGame />
                    <div className="game__content">
                        <GameList onGameSelected={this.onGameSelected} />
                        <GameInfo gameId={this.state.selectedGame} />
                    </div>
                    <img className="bg-decoration" src={decoration} alt="vision" />
                </main>
            </div>
        )
    }
}


export default App;