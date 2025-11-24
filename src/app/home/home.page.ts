import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [IonicModule, CommonModule, FormsModule],
})
export class HomePage {
  quetzales: number | null = null;
  resultado: string | null = null;

  readonly TASA = 8;

  convert() {
    const q = Number(this.quetzales);
    if (!q && q !== 0) return;

    const usd = q / this.TASA;
    this.resultado = usd.toFixed(2);
  }

  reset() {
    this.quetzales = null;
    this.resultado = null;
  }
}
