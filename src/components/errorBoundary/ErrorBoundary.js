import React from 'react';


class ErrorBoundary extends React.Component {
    state = {
        error: false,
    }
    
    componentDidCatch(error, errorInfo) {
        console.log(error);
        console.log(errorInfo);
        
        this.setState({
            error: true,
        })
    }
    
    render() {
        if (this.state.error) {
            return <h1>Something went WRONG!</h1>
        }
        
        return this.props.children;
    }
}


export default ErrorBoundary;