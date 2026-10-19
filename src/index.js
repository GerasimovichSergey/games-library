import React from 'react';
import ReactDOM from 'react-dom';
import App from './components/app/App';
import './style/style.scss';
// import VGService from './services/VGService';
//
//
// const vgService = new VGService();
// vgService.getAllGames().then(response => console.log(response));

ReactDOM.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
    document.getElementById('root')
);

