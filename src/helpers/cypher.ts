import { scryptSync, createDecipheriv, createCipheriv } from 'crypto';
import dayjs from 'dayjs';
import configEnv from '@constants/config.env';
import RequestException from './handlers/request.exception';

const signature = configEnv.TOKEN_SIGNATURE;
const salt = 'salt';

export const encrypt = (data: any, expirationInSeconds: number, algorithm = 'aes-192-cbc', key = scryptSync(signature, salt, 24)): string => {
  const iv = Buffer.alloc(16, 0);

  const cipher = createCipheriv(algorithm, key, iv);

  const payload = {
    data,
    expiration: dayjs().add(expirationInSeconds, 'seconds').valueOf(),
  };

  let encrypted = cipher.update(JSON.stringify(payload), 'utf-8', 'hex');
  encrypted += cipher.final('hex');

  return encrypted;
};

export const decrypt = (encryptedData: string, algorithm = 'aes-192-cbc', key = scryptSync(signature, salt, 24)): string => {
  const iv = Buffer.alloc(16, 0);

  const decipher = createDecipheriv(algorithm, key, iv);

  try {
    let decrypted = decipher.update(encryptedData, 'hex', 'utf-8');
    decrypted += decipher.final('utf-8');

    const payload = JSON.parse(decrypted);

    if (!dayjs().isBefore(payload.expiration)) {
      const data = JSON.stringify({
        message: 'The token has expired',
      });

      return JSON.parse(data);
    }

    return JSON.parse(decrypted);
  } catch (err: any) {
    throw new RequestException('Token invalid', 'UNAUTHORIZED', 401);
  }
};
