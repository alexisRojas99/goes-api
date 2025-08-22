export const storeData = (data: Record<string, any>, allowedFields: string[]) => {
  return Object.fromEntries(Object.entries(data).filter(([key, value]) => allowedFields.includes(key) && value !== undefined && value !== null));
};
