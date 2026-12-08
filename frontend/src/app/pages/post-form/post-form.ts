import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { PostService } from '../../services/post';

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

  id = input<string>();
  isEdit = computed(() => this.id() !== undefined);
  loadError = signal(false);

  constructor() {
    effect(() => {
      const id = this.id();
      this.loadError = signal(false);
      if (id === undefined) return;

      this.postService.getById(Number(id)).subscribe({
        next: post => this.form.patchValue({
          title: post.title,
          content: post.content
        }),
        error: () => this.loadError.set(true)
      });
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.errorMessage.set(null);
    const data = this.form.getRawValue();
    const id = this.id();

    if (id === undefined) {
      this.postService.createPost(data).subscribe({
        next: post => this.router.navigate(['/posts', post.id]),
        error: () => this.errorMessage.set('Could not save the post. Please try again.')
      });
    } else {
      this.postService.updatePost(Number(id), data).subscribe({
        next: () => this.router.navigate(['/posts', id]),
        error: () => this.errorMessage.set('Could not update the post. Please try again.')
      });
    }
  }
}
