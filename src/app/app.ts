import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/components/navbar/navbar';
import { Footer } from './shared/components/footer/footer';
import { Hero } from './features/home/components/hero/hero';
import { Apresentacao } from './features/home/components/apresentacao/apresentacao';
import { Procedimentos } from './features/home/components/procedimentos/procedimentos';

@Component({
  imports: [RouterOutlet, Navbar, Footer, Hero, Apresentacao, Procedimentos],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('clinica-suzane');
}
