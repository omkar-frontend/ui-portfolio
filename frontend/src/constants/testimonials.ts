export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  // Optional link to the source, e.g. the LinkedIn recommendation.
  link?: string;
};

// Add real quotes from LinkedIn recommendations or past managers. The section stays hidden while this is empty.
export const testimonials: Testimonial[] = [];
