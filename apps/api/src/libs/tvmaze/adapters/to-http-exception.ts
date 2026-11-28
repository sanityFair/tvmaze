import { BadGatewayException, HttpException, HttpStatus, NotFoundException } from '@nestjs/common';

import { TvMazeError } from '../core/request-tvmaze.js';

export const toHttpException = (reason: unknown): unknown => {
  if (!(reason instanceof TvMazeError)) return reason;
  if (reason.status === null) return new BadGatewayException('TVMaze is unreachable');
  if (reason.status === HttpStatus.NOT_FOUND) return new NotFoundException('Show not found');
  if (reason.status === HttpStatus.TOO_MANY_REQUESTS) {
    return new HttpException('TVMaze is limiting requests', HttpStatus.TOO_MANY_REQUESTS);
  }
  return new BadGatewayException(`TVMaze responded with error ${reason.status}`);
};
