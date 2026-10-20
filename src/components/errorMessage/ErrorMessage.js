import img from './error.gif';
import './errorMessage.scss';

const ErrorMessage = () => {
    return (
        <img className="error__img" src={img} alt="Error mesage with robot" />
    );
};


export default ErrorMessage;