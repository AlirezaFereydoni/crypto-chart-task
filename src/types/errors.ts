export interface AppError {
  code: string;
  message: string;
  details?: string;
  hasRetry: boolean;
}

export class DataFetchError implements AppError {
  code = 'DATA_FETCH_ERROR';
  message = 'Failed to fetch cryptocurrency data';
  details?: string;
  hasRetry = true;

  constructor(details?: string) {
    this.details = details;
  }
}

export class DataProcessingError implements AppError {
  code = 'DATA_PROCESSING_ERROR';
  message = 'Failed to process cryptocurrency data';
  details?: string;
  hasRetry = false;

  constructor(details?: string) {
    this.details = details;
  }
}

export class ChartRenderError implements AppError {
  code = 'CHART_RENDER_ERROR';
  message = 'Failed to render cryptocurrency chart';
  details?: string;
  hasRetry = true;

  constructor(details?: string) {
    this.details = details;
  }
}
