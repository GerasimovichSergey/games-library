import RandomGame from '../randomGame/RandomGame';
import GamesList from '../gamesList/GamesList';
import GameInfo from '../gameInfo/GameInfo';
import ErrorBoundary from '../errorBoundary/ErrorBoundary';
import decoration from '../../resources/img/vision.png';
import { useState } from 'react';


const MainPage = () => {
    const [selectedGame, setSelectedGame] = useState(null);
    
    const onGameSelected = (id) => {
        setSelectedGame(id);
    };
    
    return (
        <>
            <ErrorBoundary>
                <RandomGame />
            </ErrorBoundary>
            <div className="game__content">
                <ErrorBoundary>
                    <GamesList onGameSelected={onGameSelected} gameId={selectedGame} />
                </ErrorBoundary>
                <ErrorBoundary>
                    <GameInfo gameId={selectedGame} />
                </ErrorBoundary>
            </div>
            <img className="bg-decoration" src={decoration} alt="vision" />
        </>
    );
};


export default MainPage;