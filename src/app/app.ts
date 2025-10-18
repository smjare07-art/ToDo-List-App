import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  public items: { task: string; time: string }[] = [];
  public newTask: string = '';
  public taskTime: string = '';
  public darkMode: boolean = false;

  public addToList() {
    if (this.newTask.trim() !== '' && this.taskTime !== '') {
      this.items.push({ task: this.newTask, time: this.taskTime });
      this.newTask = '';
      this.taskTime = '';
    }
  }

  public deleteTask(index: number) {
    this.items.splice(index, 1);
  }

  public toggleTheme() {
    this.darkMode = !this.darkMode;
    document.body.classList.toggle('dark-mode', this.darkMode);
  }

  public checkAlarms() {
    const now = new Date();
    const currentTime = now.toTimeString().slice(0, 5); // hh:mm format

    this.items.forEach((item, index) => {
      if (item.time === currentTime) {
        const audio = new Audio('assets/alarm.mp3');
        audio.play();
        alert(`🔔 Reminder: ${item.task}`);
        this.items.splice(index, 1); // remove after alarm
      }
    });
  }

  constructor() {
    // check every 30 seconds
    setInterval(() => this.checkAlarms(), 30000);
  }
}
