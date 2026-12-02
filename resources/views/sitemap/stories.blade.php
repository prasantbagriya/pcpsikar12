@php echo '<?xml version="1.0" encoding="UTF-8"?>'; @endphp
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
    @forelse ($stories as $story)
        <url>
            <loc>{{ $baseUrl }}/stories/{{ $story->slug }}</loc>
            <lastmod>{{ $story->updated_at ? $story->updated_at->tz('UTC')->toAtomString() : ($story->created_at ? $story->created_at->tz('UTC')->toAtomString() : now()->tz('UTC')->toAtomString()) }}</lastmod>
            <changefreq>monthly</changefreq>
            <priority>0.7</priority>
            @if($story->posterImage)
            <image:image>
                <image:loc>{{ htmlspecialchars(str_starts_with($story->posterImage, 'http') ? $story->posterImage : $baseUrl . '/' . ltrim($story->posterImage, '/'), ENT_XML1, 'UTF-8') }}</image:loc>
                <image:title>{{ htmlspecialchars($story->title, ENT_XML1, 'UTF-8') }}</image:title>
            </image:image>
            @endif
        </url>
    @empty
        <url>
            <loc>{{ $baseUrl }}/stories</loc>
            <lastmod>{{ now()->tz('UTC')->toAtomString() }}</lastmod>
            <changefreq>weekly</changefreq>
            <priority>0.8</priority>
        </url>
    @endforelse
</urlset>
