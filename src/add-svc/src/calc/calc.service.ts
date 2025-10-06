import { Injectable } from '@nestjs/common';

@Injectable()
export class CalcService {
  add(a: number, b: number) {
    const result = +a + +b;
    return { result };
  }
}
