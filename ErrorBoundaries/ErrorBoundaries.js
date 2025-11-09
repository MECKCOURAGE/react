// improved oneo

import React, { Component } from "react";

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error) {
        // Update state to render fallback UI on the next render
        return { hasError: true };
    }

    componentDidCatch(error, info) {
        // You can also log the error to an error reporting service
        console.error("ErrorBoundary caught an error", error, info);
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
