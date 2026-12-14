import { Testimonial } from './types';

export const testimonials: Testimonial[] = [];

export function getVisibleTestimonials(): Testimonial[] {
  return testimonials.filter((t) => t.approved);
}
