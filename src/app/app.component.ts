import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppService, Quote } from './app.service';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  quote!: Quote;
  constructor(private appService: AppService) {}

  async ngOnInit() {
    this.quote = await this.appService.getRandomQuote();
  }
  async generateRandomQuote() {
    this.quote = await this.appService.getRandomQuote();
  }
}
