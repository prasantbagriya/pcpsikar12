@php echo '<?xml version="1.0" encoding="UTF-8"?>'; @endphp
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    @php $renderedCount = 0; @endphp
    @foreach ($posts as $post)
        @if ($post->community)
            @php $renderedCount++; @endphp
            <url>
                <loc>{{ $baseUrl }}/r/{{ $post->community->name }}/comments/{{ $post->id }}/{{ \Illuminate\Support\Str::slug($post->title) }}</loc>
                <lastmod>{{ $post->updated_at ? $post->updated_at->tz('UTC')->toAtomString() : ($post->created_at ? $post->created_at->tz('UTC')->toAtomString() : now()->tz('UTC')->toAtomString()) }}</lastmod>
                <changefreq>daily</changefreq>
                <priority>0.7</priority>
            </url>
        @endif
    @endforeach
    @if ($renderedCount === 0)
        <url>
            <loc>{{ $baseUrl }}/feed</loc>
            <lastmod>{{ now()->tz('UTC')->toAtomString() }}</lastmod>
            <changefreq>daily</changefreq>
            <priority>0.7</priority>
        </url>
    @endif
</urlset>
