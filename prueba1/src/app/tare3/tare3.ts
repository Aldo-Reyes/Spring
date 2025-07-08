import { Component } from '@angular/core';

@Component({
  selector: 'app-tare3',
  imports: [],
  templateUrl: './tare3.html',
  styleUrl: './tare3.css'
})
export class Tare3 {
  public click: number = 0

  public Aumento(){
    this.click += 1;
  }

  public Reinicio(){
    this.click = 0
  }

}
