import { Routes } from '@angular/router';
import { ProductsList } from './features/products-list/products-list';
import { ProductDetail } from './features/product-detail/product-detail';

export const routes: Routes = [
    {
        path: 'products',
        component:ProductsList
    },
    {
        path: 'product-detail',
        component: ProductDetail
    },
    {
        path:'',
        redirectTo: 'products',
        pathMatch: 'full'
    }
];
