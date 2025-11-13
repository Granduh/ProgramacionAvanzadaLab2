import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SupabaseService } from '../supabase';
import { RECAPTCHA_SETTINGS, RecaptchaFormsModule, RecaptchaModule } from 'ng-recaptcha';

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule, CommonModule, RecaptchaFormsModule, RecaptchaModule],
  providers: [
    {
      provide: RECAPTCHA_SETTINGS,
      useValue: { siteKey: 'sitekey' }, // Clave de prueba de Google
    },
  ],
  templateUrl: './product-form.html',
  styleUrl: './product-form.scss',
})
export class ProductForm implements OnInit {
  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly supabaseService: SupabaseService
  ) {
    this.buildForm();
  }

  ngOnInit(): void {
    // throw new Error('Method not implemented.');
  }

  form: FormGroup;

  private buildForm() {
    this.form = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      name: ['', [Validators.required]],
      ci: ['', [Validators.required]],
      bornDate: ['', [Validators.required]],
      country: ['', [Validators.required]],
      gender: ['', [Validators.required]],
      bio: ['', [Validators.maxLength(1000), Validators.required]],
      terms: [false, [Validators.requiredTrue]],
      recaptcha: ['', Validators.required],
    });
  }

  async save(event: Event) {
    event.preventDefault();
    if (!this.form.valid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.value;
    try {
      await this.supabaseService.addForm(value);
      console.log('Producto guardado correctamente', value);
      this.form.reset();
    } catch (error) {
      console.error('Error guardando el producto:', error);
    }
  }
}
