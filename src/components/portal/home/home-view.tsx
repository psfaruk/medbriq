"use client";

/**
 * Public pre-authentication homepage.
 *
 * Keep the first visit focused: search and quick discovery first, then
 * trustworthy people/places, useful education, and clear next steps.
 * All content remains browseable without signing in; booking/auth gates
 * continue to be enforced by the existing portal flow.
 */

import { PortalHero } from "./hero";
import {
  ServiceCategories,
  Specializations,
  FeaturedDoctors,
  HospitalsPreview,
  CareNetworkBanner,
  HealthArticles,
  SymptomsSlider,
  EquipmentGallery,
  HowBookingWorks,
  OnlineConsultation,
  ForDoctorsBand,
  ForHospitalsBand,
  PatientBenefits,
  TrustSection,
  HomeFaq,
} from "./sections";

export default function HomeView() {
  return (
    <main id="main" className="overflow-hidden">
      {/* 1. Primary task: find a doctor, hospital or specialty. */}
      <PortalHero />

      {/* 2–3. Fast, visual entry points before the longer content journey. */}
      <ServiceCategories />
      <Specializations />

      {/* 4–6. Real discovery content from the public API / bootstrap payload. */}
      <FeaturedDoctors />
      <HospitalsPreview />
      <CareNetworkBanner />

      {/* 7–9. Helpful, image-led education that remains general and non-diagnostic. */}
      <HealthArticles />
      <SymptomsSlider />
      <EquipmentGallery />

      {/* 10–14. Explain the process and provide clear audience-specific paths. */}
      <HowBookingWorks />
      <OnlineConsultation />
      <ForDoctorsBand />
      <ForHospitalsBand />

      {/* 15–17. Patient value, honest verification and concise answers. */}
      <PatientBenefits />
      <TrustSection />
      <HomeFaq />
    </main>
  );
}
