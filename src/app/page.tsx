import { featuredLinks, featuredTools, featuredGuides } from "@/lib/workbench/featured";
import Link from 'next/link';
import { publishedBriefs } from './doc-nhanh/briefs';
import { BlogGrid } from "@/components/blog/BlogGrid";
import { FeaturedPosts } from "@/components/blog/FeaturedPosts";
import Loading from "@/components/loading";
import { Suspense } from "react";
import { api, HydrateClient } from "@/trpc/server";
import { Sidebar } from "@/components/blog/Sidebar";

function SidebarSkeleton() {
    return (
        <aside className="w-full flex flex-col gap-10 animate-pulse">
            <div className="space-y-4">
                <div className="h-4 bg-gray-200 w-24 mb-6" />
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex gap-4">
                        <div className="w-8 h-8 bg-gray-200 shrink-0" />
                        <div className="flex-1 space-y-2">
                            <div className="h-3 bg-gray-200 w-full" />
                            <div className="h-3 bg-gray-200 w-2/3" />
                        </div>
                    </div>
                ))}
            </div>
        </aside>
    );
}

export const revalidate = 300;

export const metadata = {
    title: 'Bloai Blog - Tin Tức Công Nghệ, Lập Trình & AI Mới Nhất',
    description: 'Bloai Blog — Trang tin tức hàng đầu về Lập trình, Công nghệ, AI và SEO tại Việt Nam. Cập nhật xu hướng phát triển web, hướng dẫn ChatGPT, Midjourney và tối ưu hiệu suất.',
    alternates: {
        canonical: 'https://www.bloai.blog',
        languages: {
            'vi-VN': 'https://www.bloai.blog',
            'x-default': 'https://www.bloai.blog',
        },
    },
    openGraph: {
        type: 'website' as const,
        url: 'https://www.bloai.blog',
        siteName: 'Bloai Blog',
        title: 'Bloai Blog - Tin Tức Công Nghệ, Lập Trình & AI Mới Nhất',
        description: 'Trang tin tức hàng đầu về Lập trình, Công nghệ, AI và SEO tại Việt Nam.',
        locale: 'vi_VN',
        images: [
            {
                url: 'https://www.bloai.blog/images/Logo/android-chrome-512x512.png',
                width: 1200,
                height: 630,
                alt: 'Bloai Blog - Công Nghệ, Lập Trình & AI',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image' as const,
        site: '@Bloai_Team',
        title: 'Bloai Blog - Tin Tức Công Nghệ, Lập Trình & AI Mới Nhất',
        description: 'Trang tin tức hàng đầu về Lập trình, Công nghệ, AI và SEO tại Việt Nam.',
        images: ['https://www.bloai.blog/images/Logo/android-chrome-512x512.png'],
    },
};

export default async function Home() {
    // Scheduled briefs should still render when the blog provider is unavailable.
    const [featuredData, allPostsData] = await Promise.allSettled([
        api.blog.getAllBlog({ includeContent: false, page: 1, limit: 3 }),
        api.blog.getAllBlog({ includeContent: false, page: 1, limit: 18 }),
    ]);

    const allPostsForCrawlers = allPostsData.status === "fulfilled" ? allPostsData.value.blogs : [];
    const featuredPosts = featuredData.status === "fulfilled" ? featuredData.value.blogs : allPostsForCrawlers.slice(0, 3);
    if (featuredData.status === "rejected" || allPostsData.status === "rejected") {
        console.error("Homepage blog feed unavailable");
    }
    return (
        <main className="flex flex-col min-h-screen bg-slate-50/50 text-slate-900 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px]">
            <h1 className="sr-only">Bloai Blog - Tin tức AI và công nghệ mới nhất</h1>
            <section aria-labelledby="doc-nhanh-heading" className="mx-auto w-full max-w-7xl px-4 pt-24 sm:px-6 lg:px-8 lg:pt-28">
                <div className="border-y-2 border-slate-900 bg-white px-4 py-4 sm:px-6">
                    <div className="flex items-baseline justify-between gap-4">
                        <h2 id="doc-nhanh-heading" className="text-2xl font-extrabold tracking-tight">Đọc nhanh</h2>
                        <Link href="/doc-nhanh" className="text-sm font-semibold text-blue-700 hover:underline">Xem tất cả →</Link>
                    </div>
                    <ul className="mt-3 grid gap-3 md:grid-cols-3 md:gap-6">
                        {publishedBriefs().slice(0, 3).map(brief => (
                            <li key={brief.slug} className="border-l-2 border-blue-600 pl-3">
                                <Link href={`/doc-nhanh/${brief.slug}`} className="font-semibold leading-snug hover:underline">{brief.title}</Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
            <nav aria-label="Thư viện thực hành" className="mx-auto w-full max-w-7xl space-y-6 px-4 pt-6 sm:px-6 lg:px-8">
                {[
                    { title: "Công cụ nổi bật", links: featuredLinks(featuredTools), path: "/cong-cu", all: "Tất cả công cụ" },
                    { title: "Cẩm nang nổi bật", links: featuredLinks(featuredGuides, true), path: "/cam-nang", all: "Tất cả cẩm nang" },
                ].map(group => <section key={group.path}>
                    <h2 className="text-xl font-bold">{group.title}</h2>
                    <ul className="my-2 space-y-1">{group.links.map(link => <li key={link.href}>
                        <Link className="inline-block py-1 text-blue-800 underline-offset-4 hover:underline" href={link.href}>{link.title}</Link>
                    </li>)}</ul>
                    <Link className="text-sm underline underline-offset-4" href={group.path}>{group.all}</Link>
                </section>)}
            </nav>
            <HydrateClient>
                {/* Featured Posts */}
                {featuredPosts.length > 0 && (
                    <FeaturedPosts posts={featuredPosts} />
                )}

                {/* All Blog Posts & Sidebar */}
                <section className="cv-auto max-w-7xl mx-auto w-full px-4 min-[375px]:px-6 md:px-8 py-10 lg:py-12">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
                        {/* Main Content Area */}
                        <div className="lg:col-span-8 xl:col-span-9 flex flex-col">
                            <div id="latest-news" className="mb-8 flex items-center justify-between pb-4 border-b border-slate-200/80">
                                <div className="flex items-center gap-3">
                                    <div className="w-1.5 h-8 bg-gradient-to-b from-blue-600 to-indigo-600 rounded-full"></div>
                                    <h2 className="text-xl md:text-3xl font-extrabold tracking-tight text-slate-900">
                                        Tin mới nhất
                                    </h2>
                                </div>
                            </div>
                            <Suspense fallback={<Loading />}>
                                <BlogGrid />
                            </Suspense>
                        </div>

                        {/* Sidebar Area */}
                        <div className="lg:col-span-4 xl:col-span-3 pt-6 lg:pt-0">
                            <div className="sticky top-28">
                                <Suspense fallback={<SidebarSkeleton />}>
                                    <Sidebar />
                                </Suspense>
                            </div>
                        </div>
                    </div>
                </section>

                {/*
                  * Server-rendered blog post index — hidden from users (sr-only) but
                  * visible to crawlers in the initial HTML. Fixes the "orphan page"
                  * issue by giving every blog post at least one incoming <a href> link.
                  */}
                {allPostsForCrawlers.length > 0 && (
                    <nav aria-label="Tất cả bài viết" className="sr-only">
                        <h2>Danh sách bài viết mới nhất</h2>
                        <ul>
                            {allPostsForCrawlers.map((post) => (
                                <li key={post.slug}>
                                    <a href={`/blog/${post.slug}`}>{post.title}</a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                )}
            </HydrateClient>
        </main>
    );
}
