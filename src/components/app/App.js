import { useState } from 'react';
import AppHeader from '../appHeader/AppHeader';
import RandomGame from '../randomGame/RandomGame';
import GamesList from '../gamesList/GamesList';
import GameInfo from '../gameInfo/GameInfo';
import decoration from '../../resources/img/vision.png';
import ErrorBoundary from '../errorBoundary/ErrorBoundary';


const App = () => {
    const [selectedGame, setSelectedGame] = useState(null);
    
    const onGameSelected = (id) => {
        setSelectedGame(id);
    };
    
    return (
        <div className="app">
            <AppHeader />
            <main>
                <ErrorBoundary>
                    <RandomGame />
                </ErrorBoundary>
                <div className="game__content">
                    <ErrorBoundary>
                        <GamesList onGameSelected={onGameSelected} gameId={selectedGame} />
                    </ErrorBoundary>
                    {/*<ErrorBoundary>*/}
                    {/*    <GameInfo gameId={selectedGame} />*/}
                    {/*</ErrorBoundary>*/}
                </div>
                <img className="bg-decoration" src={decoration} alt="vision" />
            </main>
        </div>
    );
}


export default App;