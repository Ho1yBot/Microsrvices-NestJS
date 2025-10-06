import { Controller } from '@nestjs/common';
import { CalcService } from './calc.service';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class CalcController {
  constructor(private readonly calc: CalcService) {}

  @MessagePattern({ cmd: 'add' })
  add(@Payload() data: { a: number; b: number }) {
    return this.calc.add(data.a, data.b);
  }
}
