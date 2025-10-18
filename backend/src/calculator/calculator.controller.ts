import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { CalculatorService } from './calculator.service';
import { IsIn, IsNumber } from 'class-validator';

class CalculateDto {
  @IsIn(['+', '-', '*', '/'])
  op!: string;

  @IsNumber()
  a!: number;

  @IsNumber()
  b!: number;
}

@Controller('calculate')
export class CalculatorController {
  constructor(private readonly calculatorService: CalculatorService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  calculate(@Body() body: CalculateDto) {
    const { op, a, b } = body;
    const result = this.calculatorService.calculate(op, a, b);
    return { result };
  }
}
