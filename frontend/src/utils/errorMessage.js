const STATUS_MESSAGES = {
  400: 'Invalid request. Please check your input and try again.',
  401: 'Invalid credentials. Please check your email/username and password.',
  403: 'You do not have permission to perform this action.',
  404: 'Account not found. Please check your details and try again.',
  409: 'This account or email already exists.',
  422: 'Please check the information you entered and try again.',
  429: 'Too many attempts. Please wait a moment and try again.',
  500: 'Something went wrong on our server. Please try again later.',
  502: 'Server is temporarily unavailable. Please try again shortly.',
  503: 'Service is currently unavailable. Please try again in a moment.'
};

export const getFriendlyError = (error, fallback = 'Something went wrong. Please try again.') => {
  if (!error) return fallback;

  if (error.code === 'ECONNABORTED' || error.message?.toLowerCase().includes('timeout')) {
    return 'Server took too long to respond. Please try again in a moment.';
  }

  if (error.message === 'Network Error') {
    return 'Unable to connect to the server. Please check your internet connection.';
  }

  const backendDetail =
    error?.response?.data?.detail ||
    error?.response?.data?.error ||
    error?.response?.data?.message;

  if (typeof backendDetail === 'string' && backendDetail.trim()) {
    return backendDetail;
  }

  const status = error?.response?.status;
  if (status && STATUS_MESSAGES[status]) {
    return STATUS_MESSAGES[status];
  }

  if (
    typeof error.message === 'string' &&
    error.message.trim() &&
    !/request failed with status code/i.test(error.message)
  ) {
    return error.message;
  }

  return fallback;
};

