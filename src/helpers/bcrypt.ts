import bcrypt from 'bcryptjs';

export const hashString = async (text: string) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(text, salt);
};

export const compareString = async (text: string, hash: string) => {
  return bcrypt.compare(text, hash);
};
