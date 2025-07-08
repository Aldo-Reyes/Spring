import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tarea2',
  imports: [FormsModule],
  templateUrl: './tarea2.html',
  styleUrl: './tarea2.css'
})
export class Tarea2 {
  public nombre: string = 'Aldooo'
public edad = 23


public img: string = 'https://pbs.twimg.com/media/FyI82X4WwAEBdLR.jpg'


public actualizar(){
  this.nombre  = 'daniel'
  this.edad = 34
  this.img = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFpZEA_sLRYagN_e3iyA8vYk9_IKVTxHpwDA&s'
}

}
