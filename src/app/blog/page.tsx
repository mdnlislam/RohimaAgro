import type { Metadata } from "next";
import { posts, images } from "@/config/site";
import { PageHero, PostCard } from "@/components/ui";

export const metadata: Metadata = {
  title: "পরামর্শ ও টিপস",
  description: "কোয়েল পালন, বাচ্চার যত্ন, কোয়েলের ডিমের উপকারিতা ও রেসিপি।",
};

export default function BlogPage() {
  return (
    <>
      <PageHero title="পরামর্শ ও টিপস" desc="কোয়েল পালন, যত্ন আর কোয়েলের ডিম নিয়ে কাজের তথ্য।" image={images.eggsBreakfast} />
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
    </>
  );
}
