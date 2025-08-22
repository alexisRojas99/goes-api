import HttpCode from 'http-status';
import BaseError from './base.error';

export default class BadRequestException extends BaseError {
  constructor(description = 'Invalid values') {
    super('BAD_REQUEST', HttpCode.BAD_REQUEST, description);
  }
}
