import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { getProductById } from "@/lib/catalog";
import { JOURNAL_ARTICLES, getJournalArticleBySlug } from "@/lib/journal";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return JOURNAL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getJournalArticleBySlug(slug);
  if (!article) return { title: "Нийтлэл олдсонгүй" };
  return {
    title: article.titleMn,
    description: article.excerptMn,
  };
}

export default async function JournalArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getJournalArticleBySlug(slug);
  if (!article) notFound();

  const relatedProducts = article.relatedProductIds
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <article className="bg-[#F6F0E7]">
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#542B35] hover:text-[#C5A46D]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          The CHUNIQ Journal руу буцах
        </Link>

        <div className="mt-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C5A46D]">
            {article.categoryEn} · {article.categoryMn}
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-medium leading-[1.1] text-[#292321]">
            {article.titleMn}
          </h1>
          <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#A18D80]">
            {article.publishedDate} · {article.readTimeMn}
          </p>
        </div>

        <div className="mt-8 aspect-[16/10] overflow-hidden border border-[#D8BEB3]/70 bg-[#EFE7DC]">
          <img
            src={article.coverImage}
            alt={article.titleMn}
            className="h-full w-full object-cover"
          />
        </div>

        <p className="mt-8 border-l-2 border-[#C5A46D] pl-5 font-serif text-xl sm:text-2xl italic leading-relaxed text-[#542B35]">
          {article.excerptMn}
        </p>

        <div className="mt-10 space-y-10">
          {article.sections.map((section) => (
            <section key={section.headingMn} className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#292321]">
                {section.headingMn}
              </h2>
              {section.bodyMn.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm sm:text-base leading-relaxed text-[#292321]/85"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="border-t border-[#D8BEB3]/70 bg-[#FAF7F2] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C5A46D]">
              Mentioned in this Article
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#292321]">
              Нийтлэлд дурдсан бүтээгдэхүүнүүд
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
