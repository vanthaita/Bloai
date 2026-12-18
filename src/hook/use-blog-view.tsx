'use client';
import { api } from '@/trpc/react';
import { useEffect, useRef, useState } from 'react';

export const useBlogViews = (slug: string) => {
    const utils = api.useUtils();
    const handledSlug = useRef<string>();
    const [readSlug, setReadSlug] = useState<string>();
    const { data: views, isLoading } = api.blog.getViews.useQuery(
        { slug },
        { enabled: !!slug && readSlug === slug, staleTime: 60_000 },
    );
    
    const { mutate: incrementViews, isPending } = api.blog.viewCount.useMutation({
        onSuccess: (updatedViews, input) => {
            utils.blog.getViews.setData(input, updatedViews);
        },
        onError: (_, input) => {
            sessionStorage.removeItem(`viewed-${input.slug}`);
            if (handledSlug.current === input.slug) setReadSlug(input.slug);
        },
    });

    useEffect(() => {
        if (!slug || handledSlug.current === slug) return;

        handledSlug.current = slug;
        const sessionKey = `viewed-${slug}`;
        if (sessionStorage.getItem(sessionKey)) {
            setReadSlug(slug);
            return;
        }

        setReadSlug(undefined);
        sessionStorage.setItem(sessionKey, 'true');
        incrementViews({ slug });
    }, [slug, incrementViews]);

    return {
        views,
        isLoading: isLoading || isPending,
    };
};
