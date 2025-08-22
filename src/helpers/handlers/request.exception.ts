import BaseError from './base.error';

export default class RequestException extends BaseError {
  constructor(description = 'Invalid values', exception = 'BAD_REQUEST', statusCode = 400) {
    super(exception, statusCode, description);
  }
}
