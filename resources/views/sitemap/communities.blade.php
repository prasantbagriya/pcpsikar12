@php echo '<?xml version="1.0" encoding="UTF-8"?>'; @endphp
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    @forelse ($communities as $community)
        <url>
            <loc>{{ $baseUrl }}/community/{{ $community->name }}</loc>
            <lastmod>{{ $community->updated_at ? $community->updated_at->tz('UTC')->toAtomString() : ($community->created_at ? $community->created_at->tz('UTC')->toAtomString() : now()->tz('UTC')->toAtomString()) }}</lastmod>
            <changefreq>daily</changefreq>
            <priority>0.8</priority>
        </url>
    @empty
        <url>
            <loc>{{ $baseUrl }}/feed</loc>
            <lastmod>{{ now()->tz('UTC')->toAtomString() }}</lastmod>
            <changefreq>daily</changefreq>
            <priority>0.7</priority>
        </url>
    @endforelse
</urlset>
