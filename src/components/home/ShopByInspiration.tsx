import React from 'react';
import { GraduationCap, BookOpen, Palette, Gift, Briefcase, Sparkles, ArrowRight } from 'lucide-react';
import { InspirationSection } from '../../types';

interface ShopByInspirationProps {
  onSelectInspiration: (section: InspirationSection) => void;
}

export const ShopByInspiration: React.FC<ShopByInspirationProps> = ({ onSelectInspiration }) => {
  const inspirations = [
    {
      id: 'students' as InspirationSection,
      title: 'Popular with Students',
      tagline: 'Coursepacks, notes, spiral revisions & thesis hardcovers',
      icon: <GraduationCap className="w-6 h-6 text-sage-700" />,
      bgClass: 'bg-sage-50/90 border-sage-200/80 hover:border-sage-400',
      tagText: 'Academic Friendly',
      tagClass: 'bg-sage-100 text-sage-800',
    },
    {
      id: 'journals' as InspirationSection,
      title: 'Journals & Custom Books',
      tagline: 'Personalized diaries, poetry collections & bound memoirs',
      icon: <BookOpen className="w-6 h-6 text-lavender-700" />,
      bgClass: 'bg-lavender-50/90 border-lavender-200/80 hover:border-lavender-400',
      tagText: 'Artisan Bound',
      tagClass: 'bg-lavender-100 text-lavender-800',
    },
    {
      id: 'wall_art' as InspirationSection,
      title: 'Wall Art & Décor',
      tagline: 'Framed literary quotes, art prints & dimensional decor',
      icon: <Palette className="w-6 h-6 text-peach-700" />,
      bgClass: 'bg-peach-50/90 border-peach-200/80 hover:border-peach-400',
      tagText: 'Gallery Feel',
      tagClass: 'bg-peach-100 text-peach-800',
    },
    {
      id: 'gifts' as InspirationSection,
      title: 'Personalized Gifts',
      tagline: 'Custom photo cards, named gift bundles & keepsake cards',
      icon: <Gift className="w-6 h-6 text-lavender-700" />,
      bgClass: 'bg-lavender-50/80 border-lavender-200/70 hover:border-lavender-400',
      tagText: 'Thoughtful',
      tagClass: 'bg-lavender-100 text-lavender-800',
    },
    {
      id: 'business' as InspirationSection,
      title: 'Small Business Identity',
      tagline: 'Velvet business cards, thank-you cards & custom die-cut labels',
      icon: <Briefcase className="w-6 h-6 text-sage-700" />,
      bgClass: 'bg-sage-50/80 border-sage-200/70 hover:border-sage-400',
      tagText: 'Indie Brands',
      tagClass: 'bg-sage-100 text-sage-800',
    },
    {
      id: 'creative' as InspirationSection,
      title: 'Custom Creative Commissions',
      tagline: 'Bespoke formats, specialty paper stocks & tailored projects',
      icon: <Sparkles className="w-6 h-6 text-peach-700" />,
      bgClass: 'bg-peach-50/80 border-peach-200/70 hover:border-peach-400',
      tagText: 'Studio Atelier',
      tagClass: 'bg-peach-100 text-peach-800',
    },
  ];

  return (
    <section id="inspiration" className="py-16 sm:py-20 bg-ivory-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-sage-800 bg-sage-100 px-3 py-1 rounded-full">
            Curated For You
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 mt-3">
            Shop by Inspiration
          </h2>
          <p className="mt-3 text-sm sm:text-base text-charcoal-600">
            Whether you are submitting an academic dissertation, publishing your first poetry chapbook, or launching a boutique brand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {inspirations.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectInspiration(item.id)}
              className={`p-6 sm:p-7 rounded-3xl border transition-all duration-300 cursor-pointer shadow-xs hover:shadow-soft flex flex-col justify-between group ${item.bgClass}`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/90 shadow-xs flex items-center justify-center group-hover:scale-105 transition-transform">
                    {item.icon}
                  </div>
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${item.tagClass}`}>
                    {item.tagText}
                  </span>
                </div>

                <h3 className="text-lg font-serif font-bold text-charcoal-900 group-hover:text-sage-800 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-charcoal-600 mt-2 leading-relaxed">
                  {item.tagline}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-charcoal-900/5 flex items-center justify-between text-xs font-semibold text-charcoal-800 group-hover:text-sage-800">
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
