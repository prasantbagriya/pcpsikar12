@php echo '<?xml version="1.0" encoding="UTF-8"?>'; @endphp
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
        <loc>{{ $baseUrl }}/</loc>
        <lastmod>{{ $latestUpdate }}</lastmod>
        <changefreq>daily</changefreq>
        <priority>1.0</priority>
    </url>
    <url>
        <loc>{{ $baseUrl }}/blog</loc>
        <lastmod>{{ $latestUpdate }}</lastmod>
        <changefreq>daily</changefreq>
        <priority>0.9</priority>
    </url>
    <url>
        <loc>{{ $baseUrl }}/category</loc>
        <lastmod>{{ $latestUpdate }}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.8</priority>
    </url>
    <url>
        <loc>{{ $baseUrl }}/courses</loc>
        <lastmod>{{ $latestUpdate }}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.9</priority>
    </url>
    <url>
        <loc>{{ $baseUrl }}/courses/neet-ug</loc>
        <lastmod>{{ $latestUpdate }}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.9</priority>
    </url>
    <url>
        <loc>{{ $baseUrl }}/courses/iit-jee</loc>
        <lastmod>{{ $latestUpdate }}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.9</priority>
    </url>
    <url>
        <loc>{{ $baseUrl }}/courses/pre-foundation</loc>
        <lastmod>{{ $latestUpdate }}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.8</priority>
    </url>
    <url>
        <loc>{{ $baseUrl }}/courses/nda-defence</loc>
        <lastmod>{{ $latestUpdate }}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.8</priority>
    </url>
    <url>
        <loc>{{ $baseUrl }}/results</loc>
        <lastmod>{{ $latestUpdate }}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.9</priority>
    </url>
    <url>
        <loc>{{ $baseUrl }}/results/jee-main</loc>
        <lastmod>{{ $latestUpdate }}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.9</priority>
    </url>
    <url>
        <loc>{{ $baseUrl }}/results/jee-advanced</loc>
        <lastmod>{{ $latestUpdate }}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.9</priority>
    </url>
    <url>
        <loc>{{ $baseUrl }}/results/neet</loc>
        <lastmod>{{ $latestUpdate }}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.9</priority>
    </url>
    <url>
        <loc>{{ $baseUrl }}/Best-Coaching-for-JEE-in-Sikar</loc>
        <lastmod>{{ $latestUpdate }}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.9</priority>
    </url>
    <url>
        <loc>{{ $baseUrl }}/stories</loc>
        <lastmod>{{ $latestUpdate }}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.8</priority>
    </url>
    <url>
        <loc>{{ $baseUrl }}/author</loc>
        <lastmod>{{ $latestUpdate }}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.7</priority>
    </url>
    <url>
        <loc>{{ $baseUrl }}/about</loc>
        <lastmod>{{ $latestUpdate }}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.6</priority>
    </url>
    <url>
        <loc>{{ $baseUrl }}/contact</loc>
        <lastmod>{{ $latestUpdate }}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.6</priority>
    </url>
    <url>
        <loc>{{ $baseUrl }}/editorial-policy</loc>
        <lastmod>{{ $latestUpdate }}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.5</priority>
    </url>
    <url>
        <loc>{{ $baseUrl }}/fact-checking-policy</loc>
        <lastmod>{{ $latestUpdate }}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.5</priority>
    </url>
    <url>
        <loc>{{ $baseUrl }}/privacy</loc>
        <lastmod>{{ $latestUpdate }}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.3</priority>
    </url>
    <url>
        <loc>{{ $baseUrl }}/terms</loc>
        <lastmod>{{ $latestUpdate }}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.3</priority>
    </url>
    @foreach ($dynamicPages as $page)
        @if (!in_array($page->slug, ['about', 'contact', 'privacy', 'terms', 'editorial-policy', 'fact-checking-policy']))
        <url>
            <loc>{{ $baseUrl }}/{{ ltrim($page->slug, '/') }}</loc>
            <lastmod>{{ $page->updated_at ? $page->updated_at->tz('UTC')->toAtomString() : $latestUpdate }}</lastmod>
            <changefreq>monthly</changefreq>
            <priority>0.6</priority>
        </url>
        @endif
    @endforeach
</urlset>
