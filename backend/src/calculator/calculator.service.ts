import { HttpException, HttpStatus, Injectable } from '@nestjs/common';

@Injectable()
export class CalculatorService {
  calculate(op: string, a: number, b: number): number {
    const x = Number(a);
    const y = Number(b);
    switch (op) {
      case '+':
        return x + y;
      case '-':
        return x - y;
      case '*':
        return x * y;
      case '/':
        if (y === 0) {
          throw new HttpException('Division by zero', HttpStatus.BAD_REQUEST);
        }
        return x / y;
      default:
        throw new HttpException('Unsupported operation', HttpStatus.BAD_REQUEST);
    }
  }
}
