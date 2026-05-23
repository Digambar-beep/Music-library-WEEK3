import { Component } from '@angular/core';
import { MusicListComponent } from './components/music-list/music-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MusicListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

}