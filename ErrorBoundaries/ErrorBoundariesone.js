// mamin one

import React, { Component } from "react";

class ErrorBoundary extends Component {
    constructor() {
        super();
        this.state = { hasError: false };
    }

    componentDidCatch(error) {
        console.log(error);
        this.setState({ hasError: true });
    }

    render() {
        if (this.state.hasError) {
            // Render a fallback UI when an error is caught
            return <h1>Something went wrong.</h1>;
        }

        // Otherwise, render the child components
        return this.props.children;
    }
}

export default ErrorBoundary;
