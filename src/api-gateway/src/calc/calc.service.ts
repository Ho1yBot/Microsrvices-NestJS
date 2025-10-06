import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, timeout } from 'rxjs';

@Injectable()
export class CalcService {
  constructor(
    @Inject('ADD') private addClient: ClientProxy,
    @Inject('SUB') private subClient: ClientProxy,
  ) {}

  add(a: number, b: number) {
    return firstValueFrom(
      this.addClient.send({ cmd: 'add' }, { a, b }).pipe(timeout(2000)),
    );
  }

  sub(a: number, b: number) {
    return firstValueFrom(
      this.subClient.send({ cmd: 'sub' }, { a, b }).pipe(timeout(2000)),
    );
  }
}
