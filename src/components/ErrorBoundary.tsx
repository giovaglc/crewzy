import { Component, type ErrorInfo, type ReactNode } from 'react';

type Props = { children: ReactNode };
type State = { hasError: boolean; message?: string };

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error?.message };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // eslint-disable-next-line no-console
    console.error('ErrorBoundary capturó un error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 px-6 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-zinc-800">
            <span className="text-3xl">⚠️</span>
          </div>
          <h1 className="text-lg font-bold text-zinc-100">Algo falló en la carrera</h1>
          <p className="max-w-md text-sm text-zinc-500">
            {this.state.message ? `Error: ${this.state.message}` : 'Error inesperado al cargar esta pantalla.'}
          </p>
          <p className="text-xs text-zinc-600">Puedes volver al inicio y reintentar.</p>
        </div>
      );
    }
    return this.props.children;
  }
}
