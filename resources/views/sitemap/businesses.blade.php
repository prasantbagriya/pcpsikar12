@php echo '<?xml version="1.0" encoding="UTF-8"?>'; @endphp
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
    @forelse ($businesses as $biz)
        @php
            $cat = $biz->category ?: 'coaching-institutes';
            $bizUrl = $baseUrl . '/business/' . $cat . '/' . ($biz->slug ?: $biz->id);
        @endphp
        <url>
            <loc>{{ $bizUrl }}</loc>
            <lastmod>{{ $biz->updated_at ? $biz->updated_at->tz('UTC')->toAtomString() : ($biz->created_at ? $biz->created_at->tz('UTC')->toAtomString() : now()->tz('UTC')->toAtomString()) }}</lastmod>
            <changefreq>daily</changefreq>
            <priority>0.9</priority>
            @if($biz->logo)
            <image:image>
                <image:loc>{{ htmlspecialchars(str_starts_with($biz->logo, 'http') ? $biz->logo : $baseUrl . '/' . ltrim($biz->logo, '/'), ENT_XML1, 'UTF-8') }}</image:loc>
                <image:title>{{ htmlspecialchars($biz->name, ENT_XML1, 'UTF-8') }}</image:title>
            </image:image>
            @endif
        </url>
    @empty
        <url>
            <loc>{{ $baseUrl }}/business/coaching-institutes</loc>
            <lastmod>{{ now()->tz('UTC')->toAtomString() }}</lastmod>
            <changefreq>weekly</changefreq>
            <priority>0.8</priority>
        </url>
    @endforelse
</urlset>
