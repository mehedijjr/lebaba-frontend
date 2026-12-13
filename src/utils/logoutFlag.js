let isLoggingOut = false;

export const setLoggingOut = (val) => {
  isLoggingOut = Boolean(val);
};

export const getLoggingOut = () => isLoggingOut;