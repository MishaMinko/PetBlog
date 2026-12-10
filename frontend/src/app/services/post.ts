import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Post, PostInput } from '../models/post';
import { environment } from '../../environments/environment'

@Injectable({providedIn: 'root'})
export class PostService {
    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/posts`;

    getAll(): Observable<Post[]> {
        return this.http.get<Post[]>(this.apiUrl);
    }

    getById(id: number): Observable<Post> {
        return this.http.get<Post>(`${this.apiUrl}/${id}`);
    }

    createPost(post: PostInput): Observable<Post> {
        return this.http.post<Post>(this.apiUrl, post);
    }

    updatePost(id: number, post: PostInput): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}`, post);
    }

    deletePost(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
