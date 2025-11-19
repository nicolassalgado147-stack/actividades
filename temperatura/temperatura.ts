import { Component } from '@angular/core';

@Component({
  selector: 'app-temperatura',
  standalone: false,
  templateUrl: './temperatura.html',
  styleUrl: './temperatura.css',
})
export class Temperatura {
  tempS : string = "30°C";
  clima : string = "";
  
  evaluar() {
    const temp = Number(this.tempS);

    if (temp >= 30) {
      this.clima = "Hace calor";
    } else if (temp >= 15) {
      this.clima = "Hace clima templado";
    } else {
      this.clima = "Hace frio";
    }
  }

  checkTemperature() {
    this.evaluar();
  }

}
