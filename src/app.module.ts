import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CalculatorModule } from './apps/main/src/calculator/calculator.module';
import { CalculatorModule } from './apps/calculator/src/calculator/calculator.module';
import { MultiplyModule } from './apps/calculator/src/multiply/multiply.module';
import { MultiplyModule } from './apps/main/src/no--spec/multiply/multiply.module';

@Module({
  imports: [CalculatorModule, MultiplyModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
