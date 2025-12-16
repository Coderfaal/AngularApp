import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = ' Harry Potter';
  subject = "Introduction to Defence Against Dark Arts Architecture";
    begins = new Date();
    location = "Slytherin Dungens";
}
