import React from 'react';
import AppHeader from '../appHeader/AppHeader';
import RandomGame from '../randomGame/RandomGame';
import GamesList from '../gamesList/GamesList';
import GameInfo from '../gameInfo/GameInfo';
import decoration from '../../resources/img/vision.png';
import ErrorBoundary from '../errorBoundary/ErrorBoundary';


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
                    <ErrorBoundary>
                        <RandomGame />
                    </ErrorBoundary>
                    <div className="game__content">
                        <ErrorBoundary>
                            <GamesList onGameSelected={this.onGameSelected} gameId={this.state.selectedGame} />
                        </ErrorBoundary>
                        <ErrorBoundary>
                            <GameInfo gameId={this.state.selectedGame} />
                        </ErrorBoundary>
                    </div>
                    <img className="bg-decoration" src={decoration} alt="vision" />
                </main>
            </div>
        )
    }
}


export default App;