/* eslint-disable no-prototype-builtins */
export const getProperty = (obj: { [key: string]: any }, prop: string): any => {
  if (obj.hasOwnProperty(prop)) {
    return obj[prop];
  }

  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const value = obj[key];
      if (typeof value === 'object') {
        const result = getProperty(value, prop);
        if (result) {
          return result;
        }
      }
    }
  }
};
