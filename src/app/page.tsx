"use client";

import { useProfileImage } from '@/sanity/hooks/useProfileImage';
import { HeroSection } from '@/components/sections/home/HeroSection';
import { FeaturedWorkSection } from '@/components/sections/home/FeaturedWorkSection';
import { ExpertiseSection } from '@/components/sections/home/ExpertiseSection';

export default function Home() {
  const { profileImage, loadingImage, urlFor } = useProfileImage();

  return (
    <div className="flex flex-col flex-grow">
      <HeroSection
        profileImage={profileImage}
        loadingImage={loadingImage}
        urlFor={urlFor}
      />

      <FeaturedWorkSection />

      <div className="mt-auto">
        <ExpertiseSection />
      </div>
    </div>
  );
}
