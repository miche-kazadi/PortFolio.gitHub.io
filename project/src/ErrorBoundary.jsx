import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    // Met à jour l'état pour afficher un message de fallback
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Tu peux logger l'erreur dans un service externe
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <h1>Oups, quelque chose a mal tourné.</h1>;
    }

    return this.props.children;
  }
}
