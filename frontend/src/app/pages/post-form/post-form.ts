import { Component, inject, signal } from '@angular/core';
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

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.errorMessage.set(null);

    this.postService.createPost(this.form.getRawValue()).subscribe({
      next: post => this.router.navigate(['/posts', post.id]),
      error: err => {
        console.error(err);
        this.errorMessage.set(`Could not save the post (status ${err.status}). Please try again.`);
      }
    });
  }
}
