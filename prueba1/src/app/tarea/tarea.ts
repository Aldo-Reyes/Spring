import { Component } from '@angular/core';

@Component({
  selector: 'app-tarea',
  imports: [],
  templateUrl: './tarea.html',
  styleUrl: './tarea.css'
})
export class Tarea {
public nombre: string = 'Aldooo'
public edad = 23


public img: string = 'https://pbs.twimg.com/media/FyI82X4WwAEBdLR.jpg'


public actualizar(){
  this.nombre  = 'daniel'
  this.edad = 34
  this.img = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFpZEA_sLRYagN_e3iyA8vYk9_IKVTxHpwDA&s'
}
}
