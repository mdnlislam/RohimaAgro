import type { Metadata } from "next";
import { gallery, images } from "@/config/site";
import { PageHero, CtaBanner } from "@/components/ui";
import Gallery from "@/components/Gallery";

export const metadata: Metadata = {
  title: "গ্যালারি",
  description: "খামার, কোয়েল পাখি, বাচ্চা ও ডিমের ছবি।",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero title="গ্যালারি" desc="খামার, পাখি, বাচ্চা আর তাজা ডিমের ছবি — যেকোনো ছবিতে ক্লিক করে বড় করে দেখুন।" image={images.chicks2Week} />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <Gallery photos={gallery} />
      </section>
      <CtaBanner />
    </>
  );
}
