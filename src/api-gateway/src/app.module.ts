import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CalcController } from './calc/calc.controller';
import { CalcService } from './calc/calc.service';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'ADD',
        transport: Transport.TCP,
        options: { host: '127.0.0.1', port: 4011 },
      },
      {
        name: 'SUB',
        transport: Transport.TCP,
        options: { host: '127.0.0.1', port: 4012 },
      },
    ]),
  ],
  controllers: [AppController, CalcController],
  providers: [AppService, CalcService],
})
export class AppModule {}
