@php echo '<?xml version="1.0" encoding="UTF-8"?>'; @endphp
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <sitemap>
        <loc>{{ $baseUrl }}/sitemap/pages.xml</loc>
        <lastmod>{{ $pagesLastmod }}</lastmod>
    </sitemap>
    <sitemap>
        <loc>{{ $baseUrl }}/sitemap/posts.xml</loc>
        <lastmod>{{ $postsLastmod }}</lastmod>
    </sitemap>
    <sitemap>
        <loc>{{ $baseUrl }}/sitemap/categories.xml</loc>
        <lastmod>{{ $categoriesLastmod }}</lastmod>
    </sitemap>
    <sitemap>
        <loc>{{ $baseUrl }}/sitemap/authors.xml</loc>
        <lastmod>{{ $authorsLastmod }}</lastmod>
    </sitemap>
    @if($hasStories)
    <sitemap>
        <loc>{{ $baseUrl }}/sitemap/stories.xml</loc>
        <lastmod>{{ $storiesLastmod }}</lastmod>
    </sitemap>
    @endif
    @if($hasBusinesses)
    <sitemap>
        <loc>{{ $baseUrl }}/sitemap/businesses.xml</loc>
        <lastmod>{{ $businessesLastmod }}</lastmod>
    </sitemap>
    @endif
    @if($hasNews)
    <sitemap>
        <loc>{{ $baseUrl }}/news-sitemap.xml</loc>
        <lastmod>{{ $postsLastmod }}</lastmod>
    </sitemap>
    @endif
</sitemapindex>
