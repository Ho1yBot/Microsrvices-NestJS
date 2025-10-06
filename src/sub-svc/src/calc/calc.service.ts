import { Injectable } from '@nestjs/common';

@Injectable()
export class CalcService {
  sub(a: number, b: number) {
    return { result: Number(a) - Number(b) };
  }
}
