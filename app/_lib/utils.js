const isDevelopment = process.env.NODE_ENV === 'development';

export const logger = {
 info: (...args) => {
  if (isDevelopment) {
   console.log('[INFO]', ...args);
  }
 },
 error: (...args) => {
  if (isDevelopment) {
   console.error('[ERROR]', ...args);
  }
 },
 warn: (...args) => {
  if (isDevelopment) {
   console.warn('[WARN]', ...args);
  }
 },
};

export const handleApiError = (
 error,
 defaultMessage = 'خطا در اتصال به سرور'
) => {
 logger.error(error);

 if (error.response) {
  return { error: error.response.data.message || defaultMessage };
 }

 return { error: defaultMessage };
};

export const createApiResponse = (
 data,
 message = 'عملیات با موفقیت انجام شد'
) => {
 return {
  success: true,
  data,
  message,
 };
};

export const createErrorResponse = (message) => {
 return {
  success: false,
  error: message,
 };
};
