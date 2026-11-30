import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Post } from '../models/post';

@Injectable({providedIn: 'root'})
export class PostService {
    private http = inject(HttpClient);
    private apiUrl = 'https://localhost:7189/api/posts';

    getAll(): Observable<Post[]> {
        return this.http.get<Post[]>(this.apiUrl);
    }
}
