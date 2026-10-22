import AppHeader from '../appHeader/AppHeader';
import RandomGame from '../randomGame/RandomGame';
import GameList from '../gameList/GameList';
import CharInfo from '../charInfo/CharInfo';

import decoration from '../../resources/img/vision.png';


const App = () => {
    return (
        <div className="app">
            <AppHeader />
            <main>
                <RandomGame />
                <div className="game__content">
                    <GameList />
                    <CharInfo />
                </div>
                <img className="bg-decoration" src={decoration} alt="vision" />
            </main>
        </div>
    )
}

export default App;