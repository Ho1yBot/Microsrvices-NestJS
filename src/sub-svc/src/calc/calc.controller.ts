import { Controller } from '@nestjs/common';
import { CalcService } from './calc.service';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class CalcController {
  constructor(private readonly calc: CalcService) {}

  @MessagePattern({ cmd: 'sub' })
  sub(@Payload() data: { a: number; b: number }) {
    return this.calc.sub(data.a, data.b);
  }
}
