import { Component } from '@angular/core';
import { ProductForm } from './product-form/product-form';

@Component({
  selector: 'app-root',
  imports: [ProductForm],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
