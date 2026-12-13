import { blogPageData } from "@/data/pages";
import { PageShell } from "@/components/PageShell";

export default function BlogPage() {
  return (
    <PageShell>
      <section className="flex w-full max-w-[1200px] flex-col items-center gap-12 px-5 py-16 lg:py-24">
        <div className="flex w-full max-w-[780px] flex-col items-center gap-4 text-center">
          <h1 className="font-display text-[40px] font-medium leading-[1.2em] text-[#1a1a1a] md:text-[55px] lg:text-[64px]">
            {blogPageData.title}
          </h1>
          <p className="font-sans-jost max-w-[540px] text-[19px] leading-[1.4em] text-[#535353] lg:text-[21px]">
            {blogPageData.subtitle}
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3">
          {blogPageData.posts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col overflow-hidden rounded-[24px] border border-[#e9e6e1] bg-white"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#eeebe7]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <div className="flex items-center justify-between font-sans-jost text-[13px] text-[#71717a]">
                  <span className="rounded-full bg-[#eeebe7] px-3 py-1 font-medium text-[#1a1a1a]">
                    {post.category}
                  </span>
                  <span>{post.date}</span>
                </div>
                <h2 className="font-display text-[22px] font-medium leading-[1.25em] text-[#1a1a1a]">
                  {post.title}
                </h2>
                <p className="font-sans-jost text-[16px] leading-[1.4em] text-[#52525b]">
                  {post.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
