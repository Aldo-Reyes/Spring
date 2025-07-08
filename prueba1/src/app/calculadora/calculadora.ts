import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-calculadora',
  imports: [FormsModule],
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.css'
})
export class Calculadora {

  public num1: number = 0;

  public num2: number = 0;
  public resul: number = 0


public sumar(){
  this.resul = this.num1 + this.num2;

}
public restar(){
  this.resul = this.num1 - this.num2;

}

public multiplicar(){
  this.resul = this.num1 * this.num2;

}


public dividir(){
  this.resul = this.num1 / this.num2;

}

}
