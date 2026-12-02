<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class PageController extends Controller
{
    public function about()
    {
        $dbPage = \App\Models\Page::whereIn('slug', ['about', 'about-us'])->first();

        return Inertia::render('Static/About', [
            'page' => $dbPage,
            'meta' => [
                'title'       => ($dbPage && $dbPage->seo_title) ? $dbPage->seo_title : 'About Us | PCP Sikar & Sikar Education Hub',
                'h1'          => ($dbPage && $dbPage->title) ? $dbPage->title : 'About PCP Sikar — 25 Years of Academic Legacy & AIR-1 Pedagogy',
                'description' => ($dbPage && $dbPage->seo_description) ? $dbPage->seo_description : 'Learn about PCP Sikar & Sikar Education Hub — Rajasthan’s premier coaching institute for NEET-UG, IIT-JEE, and Pre-Foundation with 100+ acre residential headquarters in Sikar and Gopalpura Bypass Center in Jaipur.',
                'url'         => url('/about-us'),
            ],
        ]);
    }

    public function jaipur()
    {
        return Inertia::render('Static/Jaipur', [
            'meta' => [
                'title'       => 'PCP Sikar Jaipur Center (Gopalpura Bypass) — NEET, IIT-JEE & Pre-Foundation',
                'h1'          => 'PCP Sikar Now in Jaipur — Gopalpura Bypass Campus',
                'description' => 'Join PCP Sikar at Balaji Tower, Gopalpura Bypass, Jaipur for NEET-UG, IIT-JEE (Main + Advanced), and Pre-Foundation (Classes 7th–10th) with 12-hour faculty doubt counters.',
                'og_image'    => url('/uploads/pcp/PCPjaipur.jpg'),
                'url'         => url('/jaipur'),
            ],
        ]);
    }

    public function feeStructure()
    {
        return Inertia::render('Static/FeeStructure', [
            'meta' => [
                'title'       => 'Fee Structure & Scholarships 2026–27 | PCP Sikar & Jaipur',
                'h1'          => 'PCP Sikar Official Fee Structure, Installments & Merit Scholarships',
                'description' => 'Check official PCP Sikar & Jaipur fee structure for NEET-UG (₹1,40,000), IIT-JEE Advanced (₹1,50,000), Pre-Foundation (₹1,02,000–₹1,14,000), residential hostels, and P-SAT scholarships.',
                'og_image'    => url('/uploads/pcp/pcp_sikar_campus_square.png'),
                'url'         => url('/fee-structure'),
            ],
        ]);
    }

    public function gallery()
    {
        return Inertia::render('Gallery/Index', [
            'meta' => [
                'title'       => 'Campus, Labs & Toppers Gallery | PCP Sikar',
                'description' => 'Explore PCP Sikar’s visual gallery: 100+ acre Palwas Road HQ, Piprali Road campus, Jaipur center, 500+ NTA CBT labs, 12-hour doubt desks, and NEET & IIT-JEE toppers.',
                'keywords'    => 'PCP Sikar Gallery, PCP Sikar Campus Photos, PCP Sikar Hostel, PCP Sikar Toppers Photos, Sikar Coaching Gallery',
                'og_image'    => url('/uploads/pcp/pcp_sikar_campus_square.png'),
                'url'         => url('/gallery'),
                'type'        => 'website',
            ],
        ]);
    }

    public function contact()
    {
        $dbPage = \App\Models\Page::whereIn('slug', ['contacts', 'contact'])->first();

        return Inertia::render('Static/Contact', [
            'page' => $dbPage,
            'meta' => [
                'title'       => ($dbPage && $dbPage->seo_title) ? $dbPage->seo_title : 'Contact Us & Campus Helpline | PCP Sikar & Sikar Education Hub',
                'h1'          => ($dbPage && $dbPage->title) ? $dbPage->title : 'Contact PCP Sikar — Palwas Road HQ, Piprali Road & Jaipur Center Helplines',
                'description' => ($dbPage && $dbPage->seo_description) ? $dbPage->seo_description : 'Get in touch with PCP Sikar and Sikar Education Hub. Palwas Road HQ, Piprali Road campus, and Jaipur center helplines, location maps, and admission counselor contact.',
                'url'         => url('/contact'),
            ],
        ]);
    }

    public function submitContact(Request $request)
    {
        $validated = $request->validate([
            'name'    => 'required|string|max:255',
            'email'   => 'required|email|max:255',
            'phone'   => 'nullable|string|max:20',
            'subject' => 'required|string|max:255',
            'message' => 'required|string|max:5000',
        ]);

        \App\Models\ContactMessage::create([
            'name'    => $validated['name'],
            'email'   => $validated['email'],
            'phone'   => $validated['phone'] ?? null,
            'subject' => $validated['subject'],
            'message' => $validated['message'],
            'status'  => 'unread',
        ]);

        return back()->with('success', 'Message sent successfully!');
    }

    public function editorialPolicy()
    {
        return Inertia::render('Static/EditorialPolicy', [
            'meta' => [
                'title'       => 'Editorial Policy | Sikar Education Hub',
                'h1'          => 'Editorial Policy — How We Create and Review Content',
                'description' => 'Read about Sikar Education Hub\'s editorial standards, fact-checking process, and commitment to accurate, unbiased education content.',
                'url'         => url('/editorial-policy'),
            ],
        ]);
    }

    public function factCheckingPolicy()
    {
        return Inertia::render('Static/FactCheckingPolicy', [
            'meta' => [
                'title'       => 'Fact-Checking Policy | Sikar Education Hub',
                'h1'          => 'Fact-Checking Policy — Our Commitment to Accuracy',
                'description' => 'Sikar Education Hub\'s fact-checking policy explains how we verify data, fees, results, and rankings of coaching institutes and schools in Sikar.',
                'url'         => url('/fact-checking-policy'),
            ],
        ]);
    }

    public function privacy()
    {
        $dbPage = \App\Models\Page::whereIn('slug', ['privacy', 'privacy-policy'])->first();
        if ($dbPage) {
            return $this->showDynamicPage($dbPage);
        }

        return Inertia::render('Static/Privacy', [
            'meta' => [
                'title'       => 'Privacy Policy | Sikar Education Hub',
                'h1'          => 'Privacy Policy — How We Handle Your Data',
                'description' => 'Read Sikar Education Hub\'s privacy policy to understand how we collect, use, and protect your personal information.',
                'url'         => url('/privacy'),
            ],
        ]);
    }

    public function terms()
    {
        return Inertia::render('Static/Terms', [
            'meta' => [
                'title'       => 'Terms of Service | Sikar Education Hub',
                'h1'          => 'Terms of Service — Rules for Using Sikar Education Hub',
                'description' => 'Review the terms and conditions governing your use of the Sikar Education Hub platform, including content, listings, and user responsibilities.',
                'url'         => url('/terms'),
            ],
        ]);
    }

    public function showDynamicPage(\App\Models\Page $page)
    {
        $forceNoIndex = ResultController::isLegacyNoIndexPath($page->slug);

        $inertiaResponse = Inertia::render('Static/CustomPage', [
            'page' => $page,
            'meta' => [
                'title'       => ($page->seo_title ?: $page->title) . ' | Sikar Education Hub',
                'h1'          => $page->title,
                'description' => $page->seo_description ?: '',
                'keywords'    => $page->seo_keywords ?: '',
                'og_title'    => ($page->og_title ?: ($page->seo_title ?: $page->title)) . ' | Sikar Education Hub',
                'og_description' => $page->og_description ?: $page->seo_description,
                'og_image'    => $page->og_image ?: url('/uploads/2026/07/Logo_sikareducationhub.png'),
                'url'         => url('/' . ltrim($page->slug, '/')),
                'robots'      => $forceNoIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
            ],
            'faqs' => $page->faqs ?? [],
        ]);

        if ($forceNoIndex) {
            return $inertiaResponse->toResponse(request())->header('X-Robots-Tag', 'noindex, nofollow');
        }

        return $inertiaResponse;
    }

    public function search()
    {
        return Inertia::render('Search/Index');
    }
}

