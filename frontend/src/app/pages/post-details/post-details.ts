import { Component, inject, input, numberAttribute, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { DatePipe } from '@angular/common';
import { catchError, of, switchMap } from 'rxjs';
import { PostService } from '../../services/post';
import { RouterLink, Router } from '@angular/router';

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-post-details',
  styleUrl: './post-details.css',
  templateUrl: './post-details.html',
})
export class PostDetails {
  private postService = inject(PostService);
  private router = inject(Router);

  id = input.required({ transform: numberAttribute });
  
  post = toSignal(
    toObservable(this.id).pipe(
      switchMap(id => 
        this.postService.getById(id).pipe(
          catchError(() => of(null))
        )
      )
    ),
    { initialValue: null }
  );

  deleting = signal(false);
  errorMessage = signal<string | null>(null);

  onDelete() {
    if (!confirm('Delete this post?')) return;

    this.deleting.set(true);
    this.errorMessage.set(null);

    this.postService.deletePost(this.id()).subscribe({
      next: () => this.router.navigate(['/posts']),
      error: err => {
        this.deleting.set(false);
        this.errorMessage.set(`Could not delete the post. Error ${err}. Please try again.`);
      }
    });
  }
}
