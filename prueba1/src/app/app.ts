import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { Saludo } from "./saludo/saludo";
import { Tarea } from "./tarea/tarea";
import { Tarea2 } from "./tarea2/tarea2";
import { Tare3 } from "./tare3/tare3";
import { Calculadora } from "./calculadora/calculadora";


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Saludo, FormsModule, Tarea, Tarea2, Tare3, Calculadora],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App  implements OnInit{
  protected title = 'prueba1';
  nombre: string = 'Aldo';
  public edad = 30;

  public val: string  = 'https://angular.io/assets/images/logos/angular/angular.svg'

  

  ngOnInit(): void {
    console.log(this.nombre);
    this.prueba_Datos();
    this.prueba_Datos2();
  }

  button(){
      let aux: string = 'jdxnfkjdnfkjdf'
      console.log(aux);
  }

  prueba_Datos(){
    let apellidos = 'Reyes'
    console.log(apellidos);
  }

  prueba_Datos2(){
    const edad=30;
    console.log(edad);
  }

}
