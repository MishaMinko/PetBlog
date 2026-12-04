import { Routes } from '@angular/router';
import { PostList } from './pages/post-list/post-list';
import { PostDetails } from './pages/post-details/post-details';

export const routes: Routes = [
    { path: 'posts', component: PostList },
    { path: 'posts/:id', component: PostDetails },
];
