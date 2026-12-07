import { Component, inject, input, numberAttribute } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { DatePipe } from '@angular/common';
import { catchError, of, switchMap } from 'rxjs';
import { PostService } from '../../services/post';
import { RouterLink } from '@angular/router';

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-post-details',
  styleUrl: './post-details.css',
  templateUrl: './post-details.html',
})
export class PostDetails {
  private postService = inject(PostService);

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
}
