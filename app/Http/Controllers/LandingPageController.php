<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Cache;

class LandingPageController extends Controller
{
    public function bestJeeCoaching()
    {
        $global_nav = [];
        try {
            $global_nav = Cache::remember('global_nav_active', 86400, function () {
                if (\Illuminate\Support\Facades\Schema::hasTable('navigations')) {
                    return \App\Models\Navigation::where('is_active', true)
                        ->orWhere('show_in_footer', true)
                        ->orderBy('order', 'asc')
                        ->get()
                        ->toArray();
                }
                return [];
            });
        } catch (\Throwable $e) {}

        $reviewsData = null;
        try {
            $reviewsData = Cache::remember('pcp_reviews_data_v4', 3600, function () {
                try {
                    $response = \Illuminate\Support\Facades\Http::timeout(3)->get('https://app.coachingsinsikar.com/api/widget/reviews?locationName=accounts%2F113869565307694473678%2Flocations%2F4936449928671220296&minRating=4');
                    if ($response->successful()) {
                        return $response->json();
                    }
                } catch (\Throwable $e) {}

                $localFile = base_path('pcp_reviews_data.json');
                if (file_exists($localFile)) {
                    return json_decode(file_get_contents($localFile), true);
                }
                return null;
            });
        } catch (\Throwable $e) {}

        $meta = [
            'title' => 'Best JEE Coaching in Sikar: PCP Sikar (Prince Career Pioneer)',
            'description' => 'PCP Sikar is the best JEE coaching in Sikar with AIR 225 (Sikar topper), 350+ selections in JEE Advanced 2025, 1:4 selection ratio, permanent IITian faculty, and 12-hour continuous doubt desks.',
            'keywords' => 'best jee coaching in sikar, pcp sikar jee, iit jee coaching in sikar, pcp sikar jee advanced result, jee coaching fees sikar, best iit coaching sikar',
            'og_title' => 'Best JEE Coaching in Sikar - PCP Sikar | Proven JEE Results',
            'og_description' => 'When it comes to IIT JEE preparation in Sikar, PCP Sikar stands as the best JEE coaching with higher selection ratio, top ranks, permanent faculty, and AC hostel campuses.',
            'og_image' => url('/uploads/pcp/JeeAdv-2026.jpg'),
            'url' => url('/Best-Coaching-for-JEE-in-Sikar'),
            'type' => 'website',
            'schemas' => [
                [
                    "@context" => "https://schema.org",
                    "@type" => "EducationalOrganization",
                    "name" => "PCP Sikar (Prince Career Pioneer) - JEE Division",
                    "url" => url('/Best-Coaching-for-JEE-in-Sikar'),
                    "logo" => url('/uploads/pcp_logo.png'),
                    "description" => "North India's premier JEE Advanced coaching institute with 12-hour doubt desks, 100+ bigha campus, and 1:4 selection ratio in JEE Advanced.",
                    "telephone" => "+91-9610892222",
                    "address" => [
                        "@type" => "PostalAddress",
                        "streetAddress" => "Palwas Road",
                        "addressLocality" => "Sikar",
                        "addressRegion" => "Rajasthan",
                        "postalCode" => "332001",
                        "addressCountry" => "IN"
                    ]
                ],
                [
                    "@context" => "https://schema.org",
                    "@type" => "FAQPage",
                    "mainEntity" => [
                        [
                            "@type" => "Question",
                            "name" => "Is PCP Sikar good for JEE Advanced preparation?",
                            "acceptedAnswer" => [
                                "@type" => "Answer",
                                "text" => "Yes, PCP Sikar is the best coaching in Sikar for JEE Advanced preparation. The 350+ selections in JEE Advanced 2025 and AIR 225 (Sikar coaching topper) stand testament to this."
                            ]
                        ],
                        [
                            "@type" => "Question",
                            "name" => "What is the selection ratio of JEE Advanced of PCP Sikar?",
                            "acceptedAnswer" => [
                                "@type" => "Answer",
                                "text" => "The JEE Advanced selection ratio for PCP Sikar is 1:3 to 1:4, which is the highest in North India."
                            ]
                        ],
                        [
                            "@type" => "Question",
                            "name" => "Does PCP Sikar have a separate batch for repeaters/droppers?",
                            "acceptedAnswer" => [
                                "@type" => "Answer",
                                "text" => "Yes, PCP has dedicated Super-50 Dropper/Repeater batches focused strictly on JEE Advanced with intensive problem-solving and fresh batches starting every Monday."
                            ]
                        ],
                        [
                            "@type" => "Question",
                            "name" => "How is the doubt-solving session like at PCP Sikar?",
                            "acceptedAnswer" => [
                                "@type" => "Answer",
                                "text" => "Doubt counters operate 12 hours a day (8:00 AM to 8:00 PM). Permanent resident faculties are available for 1-on-1 clearance for every subject."
                            ]
                        ],
                        [
                            "@type" => "Question",
                            "name" => "Does PCP offer hostel facilities?",
                            "acceptedAnswer" => [
                                "@type" => "Answer",
                                "text" => "Yes, PCP Sikar has comprehensive residential hostel facilities. Classes, hostels, mess, library, and sports grounds are all located inside the secure 100+ bigha integrated campus."
                            ]
                        ]
                    ]
                ]
            ]
        ];

        return Inertia::render('Landing/BestJeeCoaching', [
            'meta' => $meta,
            'global_nav' => $global_nav,
            'reviewsData' => $reviewsData,
        ]);
    }
}
