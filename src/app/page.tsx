import type { Metadata } from 'next';
import { BentoMatrixSection } from '@/components/BentoMatrixSection';
import { BookingSection } from '@/components/BookingSection';
import { FaqBentoSection } from '@/components/FaqBentoSection';
import { HeroSection } from '@/components/HeroSection';
import { NumbersBentoSection } from '@/components/NumbersBentoSection';
import { ReviewsSection } from '@/components/ReviewsSection';
import { SpaceGallerySection } from '@/components/SpaceGallerySection';
import { FAQSchema, PhysicianSchema, ReviewSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  canonicalPath: '/',
});

export default function HomePage() {
  return (
    <>
      <FAQSchema faqs={siteConfig.faqs} />
      <PhysicianSchema />
      <ReviewSchema />
      <HeroSection />
      <div className="below-fold">
        <BentoMatrixSection />
      </div>
      <div className="below-fold">
        <NumbersBentoSection />
      </div>
      <div className="below-fold">
        <SpaceGallerySection />
      </div>
      <div className="below-fold">
        <ReviewsSection />
      </div>
      <FaqBentoSection />
      <div className="below-fold">
        <BookingSection />
      </div>
    </>
  );
}
