import ajv from '@helpers/ajv.instance';
import { Response, NextFunction } from 'express';
import httpStatus from 'http-status';

type dataObject = {
  message?: string | undefined;
};

const validateAjv = (schema: any, type = 'body') => {
  const ajvValidate = ajv.compile(schema);

  return (req: any, res: Response, next: NextFunction) => {
    const valid = ajvValidate(req[type]);

    if (!valid) {
      const { errors } = ajvValidate;

      const respErrors = errors
        ?.map((err) => {
          const data: dataObject = {};
          data.message = err.message;
          if (data.message === 'must match "then" schema' || data.message === 'must match "else" schema') {
            return null;
          }

          return data;
        })
        .filter((err) => err !== null);

      return res.status(httpStatus.BAD_REQUEST).json({
        errors: respErrors,
      });
    }

    return next();
  };
};

export default validateAjv;
