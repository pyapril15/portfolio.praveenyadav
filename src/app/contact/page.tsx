import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ContactView } from "@/features/contact/contact-view";
import { OG_IMAGES } from "@/config/assets.config"
import { buildMetadata } from "@/lib/seo";
import { getSiteProfile } from "@/services/profile.service";

export const revalidate = 60;

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Get in touch with Praveen Yadav for full-stack web builds, Flutter apps, internships, or collaborations.",
  path: "/contact",
  ogImage: OG_IMAGES.contact,
});

export default async function ContactPage() {
  const profile = await getSiteProfile();

  return (
    <main className="min-h-screen bg-[#FFFFFF] flex flex-col">
      <Navbar avatarUrl={profile.hero_image_url} />
      <ContactView profile={profile} />
      <Footer profile={profile} />
    </main>
  );
}
