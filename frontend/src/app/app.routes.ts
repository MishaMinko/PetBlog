import { Routes } from '@angular/router';
import { PostList } from './pages/post-list/post-list';
import { PostDetails } from './pages/post-details/post-details';
import { PostForm } from './pages/post-form/post-form';

export const routes: Routes = [
    { path: '', redirectTo: '/posts', pathMatch: 'full' },
    { path: 'posts', component: PostList },
    { path: 'posts/new', component: PostForm },

    { path: 'posts/:id/edit', component: PostForm },
    { path: 'posts/:id', component: PostDetails },
];
