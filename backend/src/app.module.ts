import { Module } from '@nestjs/common';
import { CalculatorModule } from './calculator/calculator.module';
import { AppController } from './app.controller';

@Module({
  imports: [CalculatorModule],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
