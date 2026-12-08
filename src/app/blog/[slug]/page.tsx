import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, getPost } from "@/config/site";
import { PostCard, CtaBanner } from "@/components/ui";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { type: "article", images: [{ url: post.image.src, width: post.image.width, height: post.image.height }] },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <article className="mx-auto max-w-3xl px-5 py-12">
        <div className="text-sm text-earth">
          <Link href="/blog" className="hover:text-leaf">← সব পরামর্শ</Link>
        </div>
        <h1 className="mt-4 text-3xl font-bold leading-snug text-leaf-dark md:text-5xl">{post.title}</h1>
        <div className="mt-3 text-sm text-earth">{post.date} · {post.readTime} পড়া</div>

        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl bg-sand shadow-lg">
          <Image src={post.image.src} alt={post.image.alt} fill preload fetchPriority="high" sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
        </div>

        <div className="mt-10 space-y-8 text-lg leading-relaxed text-[#3a3022]">
          {post.sections.map((s, i) => (
            <section key={i}>
              {s.heading && <h2 className="mb-3 text-2xl font-bold text-leaf-dark">{s.heading}</h2>}
              {s.paragraphs?.map((p) => (
                <p key={p} className="mb-3">{p}</p>
              ))}
              {s.list && (
                <ul className="space-y-2">
                  {s.list.map((l) => (
                    <li key={l} className="flex gap-3">
                      <span className="mt-1 text-yolk">●</span>
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </article>

      <section className="bg-sand/60">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-2xl font-bold text-leaf-dark">আরও পড়ুন</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
