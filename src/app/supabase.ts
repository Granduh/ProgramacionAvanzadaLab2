import { Injectable } from '@angular/core';
import { supabase } from '../supabase.config';

@Injectable({
  providedIn: 'root',
})
export class SupabaseService {
  async addForm(formData: any) {
    try {
      const { data, error } = await supabase.from('form').insert([formData]);
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error adding form data:', error);
      throw error;
    }
  }
}
