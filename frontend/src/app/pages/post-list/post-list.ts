import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { PostService } from '../../services/post';

@Component({
  imports: [],
  selector: 'app-post-list',
  styleUrl: './post-list.css',
  templateUrl: './post-list.html',
})
export class PostList {
  private postService = inject(PostService);
  posts = toSignal(this.postService.getAll(), { initialValue: [] });
}
