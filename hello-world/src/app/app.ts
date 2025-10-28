import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <div class="container">
      <h1>{{ title() }}</h1>
    </div>
    <router-outlet />
  `,
  styles: [`
    .container {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      margin: 0;
    }
    h1 {
      font-size: 3em;
      color: #333;
    }
  `],
})
export class App {
  protected readonly title = signal('Hello World');
}
