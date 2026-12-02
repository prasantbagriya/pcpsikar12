<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Post;
use App\Models\Category;
use App\Models\Community;
use App\Models\Author;
use App\Models\Story;
use App\Models\Business;
use App\Models\Page;
use Carbon\Carbon;

class SitemapController extends Controller
{
    /**
     * Resolve canonical base domain (always https://sikareducationhub.com in sitemaps).
     */
    public static function canonicalBase(): string
    {
        $appUrl = config('app.url');
        if (!empty($appUrl) && !str_contains($appUrl, '127.0.0.1') && !str_contains($appUrl, 'localhost')) {
            return rtrim($appUrl, '/');
        }
        return 'https://sikareducationhub.com';
    }

    /**
     * Helper to safely format a datetime into W3C Atom format.
     */
    public static function toAtomDate($date): string
    {
        if (empty($date)) {
            return now()->tz('UTC')->toAtomString();
        }
        try {
            return Carbon::parse($date)->tz('UTC')->toAtomString();
        } catch (\Throwable $e) {
            return now()->tz('UTC')->toAtomString();
        }
    }

    /**
     * Sitemap Index - references all valid sub-sitemaps.
     */
    public function index()
    {
        $baseUrl = self::canonicalBase();

        $postsLastmod = Post::where('published', true)
            ->where(function($q) { $q->where('isNoIndex', false)->orWhereNull('isNoIndex'); })
            ->whereNull('community_id')
            ->max('updated_at');

        $categoriesLastmod = Category::max('updated_at');
        $authorsLastmod = Author::max('updated_at');

        $storiesCount = Story::where('published', true)
            ->where(function($q) { $q->where('isNoIndex', false)->orWhereNull('isNoIndex'); })
            ->count();
        $storiesLastmod = $storiesCount > 0 ? Story::where('published', true)->max('updated_at') : null;

        $businessesCount = Business::count();
        $businessesLastmod = $businessesCount > 0 ? Business::max('updated_at') : null;

        $hasNewsPosts = Post::where('published', true)
            ->where(function($q) { $q->where('isNoIndex', false)->orWhereNull('isNoIndex'); })
            ->whereNull('community_id')
            ->where('date', '>=', now()->subDays(2))
            ->exists();

        return response()->view('sitemap.index', [
            'baseUrl' => $baseUrl,
            'pagesLastmod' => self::toAtomDate($postsLastmod),
            'postsLastmod' => self::toAtomDate($postsLastmod),
            'categoriesLastmod' => self::toAtomDate($categoriesLastmod),
            'authorsLastmod' => self::toAtomDate($authorsLastmod),
            'hasStories' => $storiesCount > 0,
            'storiesLastmod' => self::toAtomDate($storiesLastmod),
            'hasBusinesses' => $businessesCount > 0,
            'businessesLastmod' => self::toAtomDate($businessesLastmod),
            'hasNews' => $hasNewsPosts || Post::where('published', true)->exists(),
        ])
        ->header('Content-Type', 'text/xml; charset=utf-8')
        ->header('X-Robots-Tag', 'noindex, follow')
        ->header('Cache-Control', 'public, max-age=1800');
    }

    /**
     * Static and Courses Pages Sitemap
     */
    public function pages()
    {
        $baseUrl = self::canonicalBase();
        $latestPost = Post::where('published', true)
            ->where(function($q) { $q->where('isNoIndex', false)->orWhereNull('isNoIndex'); })
            ->whereNull('community_id')
            ->orderBy('updated_at', 'desc')
            ->first();

        $latestUpdate = self::toAtomDate($latestPost?->updated_at);
        $dynamicPages = Page::all()
            ->reject(fn ($page) => ResultController::isLegacyNoIndexPath($page->slug))
            ->values();

        return response()->view('sitemap.pages', [
            'baseUrl' => $baseUrl,
            'latestUpdate' => $latestUpdate,
            'dynamicPages' => $dynamicPages,
        ])
        ->header('Content-Type', 'text/xml; charset=utf-8')
        ->header('X-Robots-Tag', 'noindex, follow')
        ->header('Cache-Control', 'public, max-age=1800');
    }

    /**
     * Blog Articles Sitemap
     */
    public function blogPosts()
    {
        $posts = Post::where('published', true)
            ->where(function($q) { $q->where('isNoIndex', false)->orWhereNull('isNoIndex'); })
            ->whereNull('community_id')
            ->orderBy('updated_at', 'desc')
            ->get()
            ->reject(fn ($post) => ResultController::isLegacyNoIndexPath($post->slug))
            ->values();

        return response()->view('sitemap.posts', [
            'posts' => $posts,
            'baseUrl' => self::canonicalBase()
        ])
        ->header('Content-Type', 'text/xml; charset=utf-8')
        ->header('X-Robots-Tag', 'noindex, follow')
        ->header('Cache-Control', 'public, max-age=1800');
    }

    /**
     * Community Forum Posts Sitemap
     */
    public function communityPosts()
    {
        $posts = Post::where('published', true)
            ->where(function($q) { $q->where('isNoIndex', false)->orWhereNull('isNoIndex'); })
            ->whereNotNull('community_id')
            ->with('community')
            ->orderBy('updated_at', 'desc')
            ->get();

        return response()->view('sitemap.community_posts', [
            'posts' => $posts,
            'baseUrl' => self::canonicalBase()
        ])
        ->header('Content-Type', 'text/xml; charset=utf-8')
        ->header('X-Robots-Tag', 'noindex, follow')
        ->header('Cache-Control', 'public, max-age=1800');
    }

    /**
     * Categories Sitemap
     */
    public function categories()
    {
        $categories = Category::orderBy('updated_at', 'desc')->get();

        return response()->view('sitemap.categories', [
            'categories' => $categories,
            'baseUrl' => self::canonicalBase()
        ])
        ->header('Content-Type', 'text/xml; charset=utf-8')
        ->header('X-Robots-Tag', 'noindex, follow')
        ->header('Cache-Control', 'public, max-age=1800');
    }

    /**
     * Communities Sitemap
     */
    public function communities()
    {
        $communities = Community::orderBy('updated_at', 'desc')->get();

        return response()->view('sitemap.communities', [
            'communities' => $communities,
            'baseUrl' => self::canonicalBase()
        ])
        ->header('Content-Type', 'text/xml; charset=utf-8')
        ->header('X-Robots-Tag', 'noindex, follow')
        ->header('Cache-Control', 'public, max-age=1800');
    }

    /**
     * Authors Sitemap
     */
    public function authors()
    {
        $authors = Author::orderBy('updated_at', 'desc')->get();

        return response()->view('sitemap.authors', [
            'authors' => $authors,
            'baseUrl' => self::canonicalBase()
        ])
        ->header('Content-Type', 'text/xml; charset=utf-8')
        ->header('X-Robots-Tag', 'noindex, follow')
        ->header('Cache-Control', 'public, max-age=1800');
    }

    /**
     * Web Stories Sitemap
     */
    public function stories()
    {
        $stories = Story::where('published', true)
            ->where(function($q) { $q->where('isNoIndex', false)->orWhereNull('isNoIndex'); })
            ->orderBy('updated_at', 'desc')
            ->get();

        return response()->view('sitemap.stories', [
            'stories' => $stories,
            'baseUrl' => self::canonicalBase()
        ])
        ->header('Content-Type', 'text/xml; charset=utf-8')
        ->header('X-Robots-Tag', 'noindex, follow')
        ->header('Cache-Control', 'public, max-age=1800');
    }

    /**
     * Businesses Directory Sitemap
     */
    public function businesses()
    {
        $businesses = Business::orderBy('updated_at', 'desc')->get();

        return response()->view('sitemap.businesses', [
            'businesses' => $businesses,
            'baseUrl' => self::canonicalBase()
        ])
        ->header('Content-Type', 'text/xml; charset=utf-8')
        ->header('X-Robots-Tag', 'noindex, follow')
        ->header('Cache-Control', 'public, max-age=1800');
    }
}
