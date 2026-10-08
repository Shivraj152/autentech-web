import { Testimonial } from './types';

// Default empty: renders empty-state card per §5.7, §13, §14
export const testimonials: Testimonial[] = [];

export function getVisibleTestimonials(): Testimonial[] {
  return testimonials.filter((t) => t.approved);
}
