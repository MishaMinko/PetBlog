import { Component, computed, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { PostService } from '../../services/post';
import { toObservable } from '@angular/core/rxjs-interop';
import { tap, filter, switchMap, catchError, EMPTY } from 'rxjs';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-post-form',
  styleUrl: './post-form.css',
  templateUrl: './post-form.html',
})
export class PostForm {
  private fb = inject(FormBuilder);
  private postService = inject(PostService);
  private router = inject(Router);

  form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.maxLength(200)]],
    content: ['', Validators.required],
  });

  errorMessage = signal<string | null>(null);

  loading = signal(false);

  id = input<string>();
  isEdit = computed(() => this.id() !== undefined);
  loadError = signal(false);

  constructor() {
    toObservable(this.id).pipe(
      tap(id => { 
        this.loadError.set(false);
        this.loading.set(id !== undefined);
      }),
      filter(id => id !== undefined),
      switchMap(id =>
        this.postService.getById(Number(id)).pipe(
          catchError(() => {
            this.loadError.set(true);
            this.loading.set(false);
            return EMPTY;
          })
        )
      )
    ).subscribe(post => { 
        this.form.patchValue({
          title: post.title,
          content: post.content,
        });
        this.loading.set(false);
      });
  }

  saving = signal(false);

  submit() {
    if (this.saving()) return;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.errorMessage.set(null);

    const data = this.form.getRawValue();
    const id = this.id();

    if (id === undefined) {
      this.postService.createPost(data).subscribe({
        next: post => this.router.navigate(['/posts', post.id]),
        error: () => { 
          this.saving.set(false);
          this.errorMessage.set('Could not save the post. Please try again.');
        }
      });
    } else {
      this.postService.updatePost(Number(id), data).subscribe({
        next: () => this.router.navigate(['/posts', id]),
        error: () => {
          this.saving.set(false);
          this.errorMessage.set('Could not update the post. Please try again.')
        }
      });
    }
  }
}
