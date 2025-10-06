import { Controller, Get, Query } from '@nestjs/common';
import { CalcService } from './calc.service';

@Controller('calc')
export class CalcController {
  constructor(private readonly calc: CalcService) {}

  @Get('add')
  add(@Query('a') a, @Query('b') b) {
    return this.calc.add(+a, +b);
  }

  @Get('sub') sub(@Query('a') a: string, @Query('b') b: string) {
    return this.calc.sub(+a, +b);
  }
}
