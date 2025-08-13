'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AppError } from '@/types/errors';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error | AppError;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error | AppError): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error | AppError, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);

    if (process.env.NODE_ENV === 'production') {
      console.error('Production error logged:', {
        error: error.message,
        stack: 'stack' in error ? error.stack : undefined,
        errorInfo,
        timestamp: new Date().toISOString(),
      });
    }
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className='min-h-screen flex items-center justify-center bg-gray-50'>
          <div className='max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center'>
            <div className='mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4'>
              <svg
                className='h-6 w-6 text-red-600'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z'
                />
              </svg>
            </div>
            <h3 className='text-lg font-medium text-gray-900 mb-2'>Something went wrong</h3>
            <p className='text-sm text-gray-500 mb-6'>
              {this.state.error?.message ||
                'An unexpected error occurred while rendering the chart.'}
            </p>
            <button
              onClick={() => window.location.reload()}
              className='inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
