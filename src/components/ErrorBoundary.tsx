import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'حدث خطأ غير متوقع في التطبيق.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#f4f5f7] dark:bg-[#121212] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#e6e8ec] dark:bg-[#232323] border border-black/10 dark:border-white/10 rounded-3xl p-6 text-center space-y-4">
            <h2 className="text-xl font-bold text-[#111] dark:text-white">تعذّر عرض هذه الصفحة مؤقتاً</h2>
            <p className="text-sm text-[#444] dark:text-[#aaa] leading-relaxed">
              واجه التطبيق خللاً غير متوقع. يمكنك إعادة تحميل الصفحة للمتابعة من حيث توقفت.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-[#4f8cff] dark:bg-[#2b8be0] text-white text-sm font-semibold rounded-full hover:opacity-90 transition-opacity cursor-pointer"
            >
              إعادة تحميل التطبيق
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
