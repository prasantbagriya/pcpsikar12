@php echo '<?xml version="1.0" encoding="UTF-8"?>'; @endphp
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
    @foreach ($posts as $post)
        <url>
            <loc>{{ $baseUrl }}/{{ ltrim($post->url_path, '/') }}</loc>
            <lastmod>{{ $post->updated_at ? $post->updated_at->tz('UTC')->toAtomString() : ($post->created_at ? $post->created_at->tz('UTC')->toAtomString() : now()->tz('UTC')->toAtomString()) }}</lastmod>
            <changefreq>weekly</changefreq>
            <priority>0.8</priority>
            @if($post->coverImage)
            <image:image>
                <image:loc>{{ htmlspecialchars(str_starts_with($post->coverImage, 'http') ? $post->coverImage : $baseUrl . '/' . ltrim($post->coverImage, '/'), ENT_XML1, 'UTF-8') }}</image:loc>
                <image:title>{{ htmlspecialchars($post->title, ENT_XML1, 'UTF-8') }}</image:title>
            </image:image>
            @endif
        </url>
    @endforeach
</urlset>
