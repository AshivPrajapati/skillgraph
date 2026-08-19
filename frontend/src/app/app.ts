import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RecommendationService } from './services/recommendation.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  candidateName = 'Rahul';

  recommendations: any[] = [];
  relatedRecommendations: any[] = [];

  loading = false;
  errorMessage = '';

  constructor(
    private recommendationService: RecommendationService,
    private cdr: ChangeDetectorRef
  ) {}

  findJobs(): void {

    this.loading = true;
    this.errorMessage = '';

    this.recommendations = [];
    this.relatedRecommendations = [];

    let directCompleted = false;
    let relatedCompleted = false;
    let hasError = false;

    this.recommendationService
      .getRecommendations(this.candidateName)
      .subscribe({
        next: (data) => {
          this.recommendations = data;
          directCompleted = true;

          if (directCompleted && relatedCompleted) {
            this.loading = false;
          }

          this.cdr.detectChanges();
        },

        error: (error) => {
          console.error('Direct recommendation error:', error);

          hasError = true;
          this.errorMessage =
            'Unable to load recommendations. Please try again.';

          this.loading = false;

          this.cdr.detectChanges();
        }
      });

    this.recommendationService
      .getRelatedRecommendations(this.candidateName)
      .subscribe({
        next: (data) => {
          this.relatedRecommendations = data;
          relatedCompleted = true;

          if (directCompleted && relatedCompleted) {
            this.loading = false;
          }

          this.cdr.detectChanges();
        },

        error: (error) => {
          console.error('Related recommendation error:', error);

          if (!hasError) {
            this.errorMessage =
              'Unable to load related recommendations. Please try again.';
          }

          this.loading = false;

          this.cdr.detectChanges();
        }
      });
  }
}