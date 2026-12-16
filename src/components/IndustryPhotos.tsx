import { type FC } from 'react';

interface IndustryPhotoProps { className?: string; }

// High-quality Unsplash images for each industry
// These are direct URLs to professional photos that represent each industry
export const industryPhotos: Record<string, string> = {
  Education: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=260&fit=crop&crop=entropy&auto=format&q=80',
  Healthcare: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=260&fit=crop&crop=entropy&auto=format&q=80',
  Retail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=260&fit=crop&crop=entropy&auto=format&q=80',
  'E-commerce': 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=260&fit=crop&crop=entropy&auto=format&q=80',
  Manufacturing: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=260&fit=crop&crop=entropy&auto=format&q=80',
  'Real Estate': 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=260&fit=crop&crop=entropy&auto=format&q=80',
  Hospitality: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=260&fit=crop&crop=entropy&auto=format&q=80',
  Startups: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=260&fit=crop&crop=entropy&auto=format&q=80',
  'Professional Services': 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=260&fit=crop&crop=entropy&auto=format&q=80',
  'Corporate Businesses': 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=260&fit=crop&crop=entropy&auto=format&q=80',
};

export function IndustryPhoto({ industry, className }: { industry: string; className?: string }) {
  const src = industryPhotos[industry] || industryPhotos['Professional Services'];
  return (
    <img
      src={src}
      alt={`${industry} industry`}
      className={`w-full h-full object-cover ${className}`}
      loading="lazy"
    />
  );
}