import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService, WeatherForecast } from '../services/weather';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './weather.html',
  styleUrl: './weather.css'
})
export class WeatherComponent implements OnInit {

  private service = inject(WeatherService);

  weather = signal<WeatherForecast[]>([]);
  loading = signal(true);
  error = signal('');

  ngOnInit(): void {
    this.loadWeather();
  }

  loadWeather(): void {

    this.loading.set(true);
    this.error.set('');

    this.service.getWeather().subscribe({

      next: (data) => {
        console.log('Received:', data);
        this.weather.set(data);
        this.loading.set(false);
      },

      error: (err) => {
        console.error(err);
        this.error.set('Unable to load weather data.');
        this.loading.set(false);
      }

    });

  }

}