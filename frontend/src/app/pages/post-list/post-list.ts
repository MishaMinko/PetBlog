import { Component, inject, OnInit, signal } from '@angular/core';
import { PostService } from '../../services/post';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Post } from '../../models/post';
import { finalize } from 'rxjs';

@Component({
  imports: [RouterLink, DatePipe],
  selector: 'app-post-list',
  styleUrl: './post-list.css',
  templateUrl: './post-list.html',
})
export class PostList implements OnInit {
  private postService = inject(PostService);

  posts = signal<Post[]>([]);
  loading = signal(true);
  error = signal(false);

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.error.set(false);

    this.postService.getAll().subscribe({
      next: data => {
        this.posts.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      }
    });
  }

  deleteError = signal<string | null>(null);
  deletingIds = signal<Set<number>>(new Set());

  isDeleting(id: number) {
    return this.deletingIds().has(id);
  }

  onDelete(post: Post) {
    if (this.isDeleting(post.id)) return;
    if (!confirm(`Delete "${post.title}"?`)) return;

    this.deleteError.set(null);
    this.deletingIds.update(ids => new Set(ids).add(post.id));

    this.postService.deletePost(post.id).pipe(
      finalize(() => this.deletingIds.update(ids => {
        const next = new Set(ids);
        next.delete(post.id);
        return next;
      }))
    ).subscribe({
      next: () => this.posts.update(list => list.filter(p => p.id !== post.id)),
      error: err => this.deleteError.set(`Could not delete the post. Error ${err}. Please try again.`),
    });
  }
}
