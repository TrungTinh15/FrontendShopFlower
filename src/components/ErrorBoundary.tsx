import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FDFCFB] p-4">
          <div className="max-w-md w-full bg-white rounded-[2.5rem] p-12 shadow-xl border border-zinc-100 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-rose-50 text-rose-500 mb-8">
              <AlertTriangle className="h-10 w-10" />
            </div>
            <h2 className="text-3xl font-serif font-light text-zinc-900 mb-4">Đã có lỗi xảy ra</h2>
            <p className="text-zinc-400 font-serif italic mb-8 leading-relaxed">
              Chúng tôi rất tiếc vì sự cố này. Vui lòng thử tải lại trang hoặc liên hệ hỗ trợ nếu vấn đề vẫn tiếp diễn.
            </p>
            <div className="bg-zinc-50 rounded-2xl p-4 mb-8 text-left overflow-auto max-h-40">
              <code className="text-xs text-rose-600 font-mono">
                {this.state.error?.message}
              </code>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="flora-button-primary w-full flex items-center justify-center gap-3"
            >
              <RefreshCcw className="h-4 w-4" />
              TẢI LẠI TRANG
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
