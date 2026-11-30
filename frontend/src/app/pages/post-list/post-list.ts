import { Component, inject, OnInit, signal } from '@angular/core';
import { Post } from '../../models/post';
import { PostService } from '../../services/post';

@Component({
  imports: [],
  selector: 'app-post-list',
  styleUrl: './post-list.css',
  templateUrl: './post-list.html',
})
export class PostList implements OnInit {
  private postService = inject(PostService);
  posts = signal<Post[]>([]);

  ngOnInit() {
    this.postService.getAll().subscribe(data => this.posts.set(data));
  }
}
