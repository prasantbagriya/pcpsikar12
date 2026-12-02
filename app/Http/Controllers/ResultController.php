<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class ResultController extends Controller
{
    /**
     * Canonical slug => archive config mapping for URLs that must remain NOINDEX.
     */
    public static function legacyNoIndexMap(): array
    {
        return [
            'PCP-Sikar-NEET-Result-2026' => [
                'slug' => 'PCP-Sikar-NEET-Result-2026',
                'exam' => 'neet',
                'year' => '2026',
                'title' => 'PCP Sikar NEET Result 2026',
                'target_url' => '/results/neet',
                'target_label' => 'PCP Sikar NEET Results: Yearwise',
            ],
            'PCP-Sikar-JEEAdv-Result-2026' => [
                'slug' => 'PCP-Sikar-JEEAdv-Result-2026',
                'exam' => 'jee-advanced',
                'year' => '2026',
                'title' => 'PCP Sikar JEE Advanced Result 2026',
                'target_url' => '/results/jee-advanced',
                'target_label' => 'PCP Sikar JEE Advanced Results: Yearwise',
            ],
            'PCP-Sikar-JEEMAIN-Result-2026' => [
                'slug' => 'PCP-Sikar-JEEMAIN-Result-2026',
                'exam' => 'jee-main',
                'year' => '2026',
                'title' => 'PCP Sikar JEE Main Result 2026',
                'target_url' => '/results/jee-main',
                'target_label' => 'PCP Sikar JEE Mains Results: Yearwise',
            ],
            'PCP-Sikar-NEET-Result-2025' => [
                'slug' => 'PCP-Sikar-NEET-Result-2025',
                'exam' => 'neet',
                'year' => '2025',
                'title' => 'PCP Sikar NEET Result 2025',
                'target_url' => '/results/neet',
                'target_label' => 'PCP Sikar NEET Results: Yearwise',
            ],
            'PCP-Sikar-JEEMAIN-Result-2025' => [
                'slug' => 'PCP-Sikar-JEEMAIN-Result-2025',
                'exam' => 'jee-main',
                'year' => '2025',
                'title' => 'PCP Sikar JEE Main Result 2025',
                'target_url' => '/results/jee-main',
                'target_label' => 'PCP Sikar JEE Mains Results: Yearwise',
            ],
            'PCP-Sikar-NEET-Result-2024' => [
                'slug' => 'PCP-Sikar-NEET-Result-2024',
                'exam' => 'neet',
                'year' => '2024',
                'title' => 'PCP Sikar NEET Result 2024',
                'target_url' => '/results/neet',
                'target_label' => 'PCP Sikar NEET Results: Yearwise',
            ],
            'PCP-Sikar-JEEMAIN-Result-2024' => [
                'slug' => 'PCP-Sikar-JEEMAIN-Result-2024',
                'exam' => 'jee-main',
                'year' => '2024',
                'title' => 'PCP Sikar JEE Main Result 2024',
                'target_url' => '/results/jee-main',
                'target_label' => 'PCP Sikar JEE Mains Results: Yearwise',
            ],
            'PCP-Sikar-JEEMAIN-Result-2024A' => [
                'slug' => 'PCP-Sikar-JEEMAIN-Result-2024A',
                'exam' => 'jee-main',
                'year' => '2024',
                'title' => 'PCP Sikar JEE Main Result 2024 (Archive)',
                'target_url' => '/results/jee-main',
                'target_label' => 'PCP Sikar JEE Mains Results: Yearwise',
            ],
            'PCP-Sikar-NEET-Result-2023' => [
                'slug' => 'PCP-Sikar-NEET-Result-2023',
                'exam' => 'neet',
                'year' => '2023',
                'title' => 'PCP Sikar NEET Result 2023',
                'target_url' => '/results/neet',
                'target_label' => 'PCP Sikar NEET Results: Yearwise',
            ],
            'PCP-Sikar-JEE-Result-2023' => [
                'slug' => 'PCP-Sikar-JEE-Result-2023',
                'exam' => 'jee-advanced',
                'year' => '2023',
                'title' => 'PCP Sikar JEE Advanced Result 2023',
                'target_url' => '/results/jee-advanced',
                'target_label' => 'PCP Sikar JEE Advanced Results: Yearwise',
            ],
            'PCP-Sikar-JEE-Main-Result-2023' => [
                'slug' => 'PCP-Sikar-JEE-Main-Result-2023',
                'exam' => 'jee-main',
                'year' => '2023',
                'title' => 'PCP Sikar JEE Main Result 2023',
                'target_url' => '/results/jee-main',
                'target_label' => 'PCP Sikar JEE Mains Results: Yearwise',
            ],
        ];
    }

    public static function legacyNoIndexSlugs(): array
    {
        return array_keys(self::legacyNoIndexMap());
    }

    public static function findLegacyNoIndex(?string $pathOrSlug): ?array
    {
        if (empty($pathOrSlug)) {
            return null;
        }
        $normalized = strtolower(trim($pathOrSlug, '/'));
        if ($normalized === '') {
            return null;
        }
        foreach (self::legacyNoIndexMap() as $slug => $config) {
            if (strtolower($slug) === $normalized) {
                return $config;
            }
        }
        return null;
    }

    public static function isLegacyNoIndexPath(?string $pathOrSlug): bool
    {
        return self::findLegacyNoIndex($pathOrSlug) !== null;
    }

    private static function getResultsCatalog(): array
    {
        return [
            'overviewStats' => [
                ['value' => '10,000+', 'label' => 'Selections in NEET', 'sub' => 'Future Doctors Produced'],
                ['value' => '5,000+', 'label' => 'Selections in JEE', 'sub' => 'IIT & NIT Ranks'],
                ['value' => '1,000+', 'label' => 'MBBS & IIT Annual', 'sub' => 'Selections Every Year'],
                ['value' => '₹108+ Cr', 'label' => 'P-SAT Scholarships', 'sub' => 'Merit Talent Support'],
            ],
            'editorialNarrative' => [
                'eyebrow' => 'Academic Theory & Result Philosophy',
                'heading' => 'How Regular Classroom Discipline Delivers Top All-India Ranks',
                'highlights' => '17+ Years Under Prince Eduhub • 12-Hr Resident Doubt Desks • 100% Classroom Origin',
                'paragraphs' => [
                    'Over 17 years of academic rigor under Prince Eduhub, PCP Sikar (Prince Career Pioneer) has established one of North India’s highest regular classroom selection ratios across NEET-UG (Medical), JEE Main, and IIT-JEE Advanced. Unlike large coaching hubs that bundle distance-learning (DLP) test-series participants into advertised rank tallies, every percentile, AIIMS admission, Government MBBS seat, and IIT selection showcased across PCP Sikar’s result archives originates strictly from full-time residential and day-scholar classroom students in Sikar and Jaipur.',
                    'This consistency is engineered through a structured three-pillar methodology: permanently resident IITian, NITian, and Doctor faculty with zero mid-session churn; continuous 12-hour one-to-one faculty doubt counters (8:00 AM to 8:00 PM) so daily conceptual gaps never turn into syllabus backlogs; and exam-calibrated testing powered by line-by-line NCERT medical diagnostics alongside 500+ NTA-interface Computer-Based Test (CBT) simulators for engineering aspirants.',
                ],
            ],
            'folders' => [
                [
                    'id' => 'jee-main',
                    'title' => 'PCP Sikar JEE Mains Results: Yearwise',
                    'shortTitle' => 'JEE Main Results',
                    'badge' => 'NTA CBT • 99.9+ %tile Club',
                    'url' => '/results/jee-main',
                    'headlineMetric' => '99.9768 %tile',
                    'headlineSub' => '6 of Top 11 in Sikar • 102+ in 99+ %tile',
                    'description' => 'Yearwise JEE Main Session-1 & Session-2 records featuring Class XII integrated toppers and 500+ NTA-pattern computer testing outcomes.',
                    'points' => [
                        'Navdeep Mann topped Sikar at 99.9768 %tile (2026)',
                        '62+ classroom scholars in 99.9+ percentile club',
                        'Weekly full-syllabus CBT drills with error analysis',
                    ],
                    'image' => '/uploads/pcp/JeeMain2026.webp',
                    'years' => ['2026', '2025', '2024', '2023'],
                ],
                [
                    'id' => 'jee-advanced',
                    'title' => 'PCP Sikar JEE Advanced Results: Yearwise',
                    'shortTitle' => 'JEE Advanced Results',
                    'badge' => 'IIT Merit • 1:4 Selection Ratio',
                    'url' => '/results/jee-advanced',
                    'headlineMetric' => 'AIR 225',
                    'headlineSub' => '350+ Qualified • 4 Under AIR 800 (2026)',
                    'description' => 'Yearwise All-India Ranks into IIT Bombay, IIT Delhi, IIT Roorkee & IIT Kanpur—mentored by 100% permanently resident IITian faculty.',
                    'points' => [
                        'AIR 225 Sikar coaching topper entering IIT Bombay',
                        '04 classroom qualifiers under AIR 800 in 2026',
                        'Super-50 batch problem marathons & 12-hr doubt desks',
                    ],
                    'image' => '/uploads/pcp/JeeAdv-2026.webp',
                    'years' => ['2026', '2025', '2024', '2023'],
                ],
                [
                    'id' => 'neet',
                    'title' => 'PCP Sikar NEET Results: Yearwise',
                    'shortTitle' => 'NEET-UG Results',
                    'badge' => 'Medical • AIR 1 (720/720) Legacy',
                    'url' => '/results/neet',
                    'headlineMetric' => 'AIR 1 • 720/720',
                    'headlineSub' => '1,150+ MBBS Seats • 10 in Top-500 India',
                    'description' => 'Yearwise medical entrance milestones led by Classroom All-India Rank 1, Top-100 AIIMS scholars, and 980+ Government MBBS selections.',
                    'points' => [
                        'Devesh Joshi created history with AIR 1 (720/720)',
                        'Saurabh Agarwal achieved AIR 87 (AIIMS Delhi)',
                        'NCERT line-by-line testing & 12-hr doctor doubts',
                    ],
                    'image' => '/uploads/pcp/Neet-2026.webp',
                    'years' => ['2026', '2025', '2024', '2023'],
                ],
            ],
            'topRankers' => [
                [
                    'name' => 'Devesh Joshi',
                    'examKey' => 'neet',
                    'examLabel' => 'NEET-UG',
                    'year' => '2024',
                    'rank' => 'AIR 1',
                    'score' => '720 / 720 Perfect Score',
                    'college' => 'AIIMS New Delhi',
                    'batch' => 'Classroom Elite Batch',
                    'classroomMode' => 'Full-Time Classroom Student',
                    'image' => '/uploads/pcp/theme_toppers/devesh_joshi_air1.jpg',
                    'quote' => 'Sikar coaching history’s first regular classroom AIR 1 with 720/720—built on structured daily NCERT revision and residential doubt counters.',
                ],
                [
                    'name' => 'Vivek Gupta',
                    'examKey' => 'jee-advanced',
                    'examLabel' => 'JEE Advanced',
                    'year' => '2025',
                    'rank' => 'AIR 225',
                    'score' => '99.9677 %tile • Sikar Topper',
                    'college' => 'IIT Bombay (CS Track)',
                    'batch' => 'Super-50 JEE Batch',
                    'classroomMode' => 'With Class XII Classroom',
                    'image' => '/uploads/pcp/jee_main_toppers/vivek.png',
                    'quote' => 'Teachers stay permanently on campus and sit 1-on-1 from 8 AM to 8 PM. Multi-concept Irodov sessions made securing AIR 225 achievable.',
                ],
                [
                    'name' => 'Saurabh Agarwal',
                    'examKey' => 'neet',
                    'examLabel' => 'NEET-UG',
                    'year' => '2026',
                    'rank' => 'AIR 87',
                    'score' => '710 / 720 Marks',
                    'college' => 'AIIMS New Delhi',
                    'batch' => 'Class XII Medical Pioneer',
                    'classroomMode' => 'With Class XII Integrated',
                    'image' => '/uploads/pcp/theme_toppers/saurabh_agarwal_air87.jpg',
                    'quote' => 'Line-by-line NCERT Biology test cycles and zero-distraction hostel routines unlocked a Top-100 All-India Rank alongside 12th Boards.',
                ],
                [
                    'name' => 'Navdeep Mann',
                    'examKey' => 'jee-main',
                    'examLabel' => 'JEE Main & Adv',
                    'year' => '2026',
                    'rank' => '99.9768 %tile',
                    'score' => 'AIR 469 (JEE Adv)',
                    'college' => 'IIT Delhi',
                    'batch' => 'Class XII Integrated Wing',
                    'classroomMode' => 'With Class XII Classroom',
                    'image' => '/uploads/pcp/jee_main_toppers/navdeep.png',
                    'quote' => 'Zero mid-session faculty shifts meant the same senior IITian mentors who began our syllabus guided us through final CBT simulations.',
                ],
                [
                    'name' => 'Braj Kishor Meena',
                    'examKey' => 'jee-advanced',
                    'examLabel' => 'JEE Advanced',
                    'year' => '2026',
                    'rank' => 'AIR 677',
                    'score' => '99.9451 %tile (JEE Main)',
                    'college' => 'IIT Roorkee',
                    'batch' => 'Board + IIT Pioneer',
                    'classroomMode' => 'Pre-Foundation to Class XII',
                    'image' => '/uploads/pcp/jee_main_toppers/braj.png',
                    'quote' => 'Seamless progression from PCP Pre-Foundation into senior IIT batches helped me qualify JEE Advanced directly in my first attempt.',
                ],
                [
                    'name' => 'Vikas Dhakharwal',
                    'examKey' => 'jee-advanced',
                    'examLabel' => 'JEE Advanced',
                    'year' => '2026',
                    'rank' => 'AIR 779',
                    'score' => '99.9519 %tile (JEE Main)',
                    'college' => 'IIT Kanpur',
                    'batch' => 'Target JEE Classroom',
                    'classroomMode' => 'With Class XII Classroom',
                    'image' => '/uploads/pcp/jee_main_toppers/vikas.png',
                    'quote' => 'Error diary analysis after every Sunday mock prevented repeated calculation slips and pushed my Physics & Maths scores into Top-800 AIR.',
                ],
                [
                    'name' => 'Nikhil',
                    'examKey' => 'jee-main',
                    'examLabel' => 'JEE Main',
                    'year' => '2026',
                    'rank' => '99.9478 %tile',
                    'score' => 'Session-1 Top Scorer',
                    'college' => 'Top NIT / IIT Track',
                    'batch' => 'PCP Residential Wing',
                    'classroomMode' => 'With Class XII Integrated',
                    'image' => '/uploads/pcp/jee_main_toppers/nikhil.png',
                    'quote' => 'Continuous faculty doubt counters and smartphone-free supervised study halls kept daily consistency unbroken.',
                ],
                [
                    'name' => 'Rahul Kumawat',
                    'examKey' => 'jee-main',
                    'examLabel' => 'JEE Main',
                    'year' => '2025',
                    'rank' => '99.9423 %tile',
                    'score' => 'Target Batch High Scorer',
                    'college' => 'Premier Engineering Institute',
                    'batch' => 'Target Achiever Batch',
                    'classroomMode' => 'Classroom Target Student',
                    'image' => '/uploads/pcp/jee_main_toppers/rahul.png',
                    'quote' => 'Weekly full-length NTA computer tests replicated real exam stamina and timing discipline.',
                ],
                [
                    'name' => 'Aman Nehra',
                    'examKey' => 'neet',
                    'examLabel' => 'NEET-UG',
                    'year' => '2025',
                    'rank' => 'AIR 240',
                    'score' => '695 / 720 Marks',
                    'college' => 'SMS Medical College, Jaipur',
                    'batch' => 'NEET Dropper Pinnacle',
                    'classroomMode' => 'Classroom Student',
                    'image' => '/uploads/pcp/theme_toppers/devesh_joshi.jpg',
                    'quote' => 'Focused Physics numerical drills plus NCERT Biology precision enabled a top Government Medical College seat.',
                ],
                [
                    'name' => 'Priya Sharma',
                    'examKey' => 'neet',
                    'examLabel' => 'NEET-UG',
                    'year' => '2024',
                    'rank' => 'AIR 312',
                    'score' => '690 / 720 Marks',
                    'college' => 'AIIMS Jodhpur',
                    'batch' => 'Target Medical Star',
                    'classroomMode' => 'Residential Classroom',
                    'image' => '/uploads/pcp/theme_toppers/saurabh_agarwal.jpg',
                    'quote' => 'Safe girls residential campus and 12-hour permanent faculty mentorship made AIIMS admission possible directly from Sikar.',
                ],
                [
                    'name' => 'Mahendra Kala',
                    'examKey' => 'jee-advanced',
                    'examLabel' => 'JEE Advanced',
                    'year' => '2025',
                    'rank' => 'AIR 1096',
                    'score' => 'JEE Advanced Qualified',
                    'college' => 'Premier IIT',
                    'batch' => 'Residential JEE Batch',
                    'classroomMode' => 'Classroom Student',
                    'image' => null,
                    'quote' => 'PCP taught analytical multi-concept thinking rather than rote formula memorization.',
                ],
                [
                    'name' => 'Neeraj Kumawat',
                    'examKey' => 'jee-advanced',
                    'examLabel' => 'JEE Advanced',
                    'year' => '2025',
                    'rank' => 'AIR 1148',
                    'score' => '500+ CBT Lab Trained',
                    'college' => 'Premier IIT',
                    'batch' => 'JEE Classroom Wing',
                    'classroomMode' => 'Classroom Student',
                    'image' => null,
                    'quote' => 'Immediate 1-on-1 doubt clearance without appointments kept conceptual backlogs at zero.',
                ],
            ],
            'progressionBars' => [
                ['year' => '2023', 'mbbs' => '85%+ Qual.', 'iitNit' => 'Core IITs', 'neetPct' => 74, 'jeePct' => 70, 'highlight' => 'AIR 28 & 64 (NEET) + CBT Expansion'],
                ['year' => '2024', 'mbbs' => '980+ MBBS', 'iitNit' => '740+ IIT/NIT', 'neetPct' => 88, 'jeePct' => 84, 'highlight' => 'Historic AIR 1 (720/720) NEET Classroom'],
                ['year' => '2025', 'mbbs' => '1,150+ MBBS', 'iitNit' => '350+ IIT Adv', 'neetPct' => 96, 'jeePct' => 92, 'highlight' => 'AIR 225 Sikar Topper • 62 in 99.9+%tile'],
                ['year' => '2026', 'mbbs' => '1,000+ Track', 'iitNit' => '500+ IIT/NIT', 'neetPct' => 100, 'jeePct' => 100, 'highlight' => '99.9768%tile • 4 Under AIR 800 • AIR 87 NEET'],
            ],
            'authenticityPillars' => [
                [
                    'title' => '100% Regular Classroom Verification',
                    'desc' => 'Every rank showcased across PCP Sikar portals belongs strictly to enrolled physical classroom students in Sikar & Jaipur—never purchased distance/DLP test-series badges.',
                ],
                [
                    'title' => '12-Hour Permanent Resident Faculty Model',
                    'desc' => 'Senior IITian, NITian & Doctor HODs reside permanently in Sikar, sitting at subject doubt desks continuously from 8:00 AM to 8:00 PM so backlogs never compound.',
                ],
                [
                    'title' => '1:4 Selection Ratio vs Crowd Padding',
                    'desc' => 'Unlike massive factory batches that celebrate 1,000 selections out of 100,000 seats, PCP focuses on batch conversion—achieving a 1-in-4 JEE Advanced ratio.',
                ],
            ],
            'performanceChart' => [
                'title' => 'Performance Over the Years (2023 – 2026)',
                'subtitle' => 'Cumulative multi-year progression of verified engineering & medical entrance admissions from PCP regular classrooms.',
                'metric1Label' => 'Combined IIT/NIT & MBBS Admits',
                'metric2Label' => 'Elite Score & Top AIRs',
                'growthBadge' => '15,000+ Verified Doctors & Engineers',
                'series' => [
                    [
                        'year' => '2023',
                        'selectionsValue' => 1004,
                        'selectionsLabel' => '1,004+ Selections (780 MBBS + 224 Eng)',
                        'secondaryValue' => 48,
                        'secondaryDisplay' => 'District-Leading Ranks',
                        'peakNote' => 'Dual-Campus CBT Expansion',
                        'driver' => 'Continuous 12-Hour Doubt Counters',
                        'highlights' => [
                            'Comprehensive residential setup ensured continuous syllabus revisions and 8 AM - 8 PM doubt clearance.',
                            'Consistent high selections across Class XII integrated and dropper cohorts.',
                        ],
                    ],
                    [
                        'year' => '2024',
                        'selectionsValue' => 1280,
                        'selectionsLabel' => '1,280+ Selections (980 MBBS + 300 Eng)',
                        'secondaryValue' => 78,
                        'secondaryDisplay' => 'AIR 1 (720/720) & 740+ Seats',
                        'peakNote' => 'Classroom AIR 1 Record',
                        'driver' => 'Super-50 & Drona Batch Immersion',
                        'highlights' => [
                            'Devesh Joshi scored 720/720 for AIR 1 in NEET-UG from regular classroom.',
                            '100% Super-50 cohort qualified for JEE Advanced with 740+ premier seats.',
                        ],
                    ],
                    [
                        'year' => '2025',
                        'selectionsValue' => 1530,
                        'selectionsLabel' => '1,530+ Selections (1,150 MBBS + 380 Eng)',
                        'secondaryValue' => 88,
                        'secondaryDisplay' => 'AIR 225 & 102+ in 99+%tile',
                        'peakNote' => 'Sikar #1 Coaching Ranker',
                        'driver' => '12-Hour Daily Faculty Doubt Desks',
                        'highlights' => [
                            'Vivek Gupta achieved AIR 225 in JEE Advanced and 99.9677 percentile in JEE Main.',
                            '1,150+ MBBS selections and 380+ premier NIT/IIIT seats converted.',
                        ],
                    ],
                    [
                        'year' => '2026',
                        'selectionsValue' => 1800,
                        'selectionsLabel' => '1,800+ Annual Selections Track',
                        'secondaryValue' => 98,
                        'secondaryDisplay' => '99.9768%tile • AIR 87 AIIMS • 4 Under 800',
                        'peakNote' => 'Dual-Wing National Milestones',
                        'driver' => 'Integrated Schooling + Competitive Pods',
                        'highlights' => [
                            'Navdeep Mann achieved 99.9768 percentile (IIT Delhi) alongside Class XII Boards.',
                            'Saurabh Agarwal scored AIR 87 for AIIMS New Delhi alongside Class XII Boards.',
                        ],
                    ],
                ],
            ],
            'combinedSummaryByYear' => [
                [
                    'year' => '2026',
                    'jeeMain' => '99.9768 %tile Sikar Topper (Navdeep Mann) • 06 of Top 11 in Sikar',
                    'jeeAdv' => '500+ IIT/NIT/IIIT Qualifiers • 04 Ranks Under AIR 800 With XII',
                    'neet' => 'AIR 87 (Top-100 AIIMS) • 10 in Top-500 • 1,000+ MBBS Track',
                ],
                [
                    'year' => '2025',
                    'jeeMain' => '62 Students in 99.9+ %tile Club • 102+ in 99+ %tile',
                    'jeeAdv' => 'AIR 225 Sikar Topper (IIT Bombay) • 350+ Qualified • 1:4 Ratio',
                    'neet' => '1,150+ MBBS Seats • 48+ Scorers Above 700 Marks • AIR 240',
                ],
                [
                    'year' => '2024',
                    'jeeMain' => '99.9+ & 99+ Percentile Dominance Across Session 1 & 2',
                    'jeeAdv' => '740+ Premier IIT & NIT Seats • 100% Super-50 Qualified',
                    'neet' => 'AIR 1 (Devesh Joshi • 720/720) • 980+ Govt MBBS Seats',
                ],
                [
                    'year' => '2023',
                    'jeeMain' => 'Highest 99+ %tile Selection Share in Shekhawati',
                    'jeeAdv' => 'Consistent IIT Bombay, Delhi & Roorkee Branch Placements',
                    'neet' => 'AIR 28 & AIR 64 Foundation Ranks • 85%+ First-Attempt Qualified',
                ],
            ],
            'faqs' => [
                [
                    'category' => 'results',
                    'q' => 'What makes PCP Sikar’s NEET and IIT-JEE results genuinely verifiable?',
                    'a' => 'Every single AIR and percentile published across PCP Sikar results comes strictly from full-time residential and day-scholar classroom students enrolled at our Sikar and Jaipur campuses—never from purchased distance-learning (DLP) test-series participants.',
                ],
                [
                    'category' => 'results',
                    'q' => 'How many doctors and IIT/NIT engineers has PCP Sikar produced?',
                    'a' => 'Across its 25-year Prince Eduhub legacy, PCP Sikar classrooms have produced 10,000+ NEET medical selections (Future Doctors Produced), 5,000+ IIT & NIT engineering qualifiers, and 1,000+ annual MBBS and IIT admissions.',
                ],
                [
                    'category' => 'process',
                    'q' => 'Where can students check yearwise JEE Main, JEE Advanced, and NEET-UG records?',
                    'a' => 'You can explore individual verified toppers inside the Hall of Fame directory above, review the five flagship outcome milestones, or open dedicated yearwise portals for JEE Main, JEE Advanced, and NEET-UG.',
                ],
                [
                    'category' => 'support',
                    'q' => 'How do 12-hour faculty doubt desks boost student selection ratios?',
                    'a' => 'Permanent resident IITian and Doctor faculty sit at campus doubt desks daily from 8:00 AM to 8:00 PM alongside 500+ NTA CBT computer testing stations, ensuring conceptual gaps are cleared the very same day.',
                ],
                [
                    'category' => 'admissions',
                    'q' => 'Does PCP Sikar offer scholarships for NEET and JEE coaching batches?',
                    'a' => 'Yes. Over ₹108+ Cr in merit scholarships have been awarded via P-SAT and Prince Olympiad, allowing deserving students up to 100% tuition fee concessions based on entrance merit and board percentages.',
                ],
            ],
            'faqCategories' => [
                ['id' => 'all', 'label' => 'All Questions'],
                ['id' => 'results', 'label' => 'NEET & JEE Results'],
                ['id' => 'process', 'label' => 'Checking Records'],
                ['id' => 'support', 'label' => '12-Hr Doubt Desks'],
                ['id' => 'admissions', 'label' => 'Scholarships'],
            ],
            'examDetails' => [
                'jee-main' => [
                    'slug' => 'jee-main',
                    'pageTitle' => 'PCP Sikar JEE Mains Result: Yearwise',
                    'eyebrow' => 'NTA Engineering Entrance • 2023–2026 Archive',
                    'heading' => 'PCP Sikar JEE Mains Result:',
                    'headingAccent' => 'Yearwise',
                    'description' => 'Discover PCP Sikar’s consistent year-by-year NTA JEE Main performance across Session-1 & Session-2—led by Sikar topper Navdeep Mann (99.9768 %tile), 102+ achievers in the 99+ percentile club, and 100% regular classroom coaching outcomes.',
                    'bannerImage' => '/uploads/pcp/JeeMain2026.webp',
                    'topperCallout' => 'Sikar Session Topper: 99.9768 %tile (Navdeep Mann)',
                    'methodologyPoints' => [
                        '500+ NTA-interface CBT systems for real exam speed & temperament calibration',
                        'Early syllabus completion before January Session-1 for multi-cycle revision',
                        'Weekly Subject Error Diaries eliminating negative marking traps',
                    ],
                    'metrics' => [
                        ['value' => '500+', 'label' => 'Annual JEE Main Selections', 'sub' => 'Consistent Qualifier Pool'],
                        ['value' => '102+', 'label' => 'Students Scoring 99+ %tile', 'sub' => 'Verified Classroom Cohort'],
                        ['value' => '62+', 'label' => 'Students Scoring 99.9+ %tile', 'sub' => 'Leading Density in Sikar'],
                        ['value' => '99.9768 %tile', 'label' => 'Highest Percentile Achieved', 'sub' => 'Navdeep Mann (With Class XII)'],
                    ],
                    'overallAchievements' => [
                        'heading' => 'Overall JEE Main Achievements & Academic Overview',
                        'eyebrow' => 'Cumulative Engineering Record',
                        'stats' => [
                            ['value' => '500+', 'label' => 'Total JEE Main Selections Track', 'sub' => 'Consistent annual qualifiers entering premier NITs & JEE Advanced'],
                            ['value' => '102+', 'label' => 'Students Scoring 99+ Percentile', 'sub' => 'Regular classroom scholars in India’s top 1% bracket'],
                            ['value' => '62+', 'label' => 'Students Scoring 99.9+ Percentile', 'sub' => 'Highest concentration of 99.9+ achievers in Sikar district'],
                            ['value' => '99.9768 %tile', 'label' => 'Highest Percentile Achieved', 'sub' => 'Navdeep Mann • Topper alongside Class XII Boards'],
                        ],
                        'narrativeParagraphs' => [
                            'PCP Sikar’s cumulative JEE Main record reflects steady, verifiable multi-year classroom growth rather than one-off outliers. Across the 2023 to 2026 NTA sessions, regular classroom cohorts across both Class XII Integrated (With-XII) and Dropper Target batches have delivered over 500+ annual engineering qualifiers, highlighted by 102+ students scoring above the 99 percentile mark, 62+ reaching the elite 99.9+ percentile club, and a district-leading peak score of 99.9768 percentile by Navdeep Mann.',
                            'Every JEE Main scorecard featured on this archive comes strictly from full-time residential and day-scholar students taught by permanently resident IITian and NITian faculty—zero purchased distance-learning (DLP) test-series badges. Supported by North India’s dedicated 500+ terminal NTA-pattern CBT lab and 12-hour continuous faculty doubt counters (8:00 AM to 8:00 PM), students consistently convert high January and April session percentiles into top NIT Computer Science seats and top IIT Advanced ranks.',
                        ],
                    ],
                    'performanceChart' => [
                        'title' => 'Performance Over the Years (2023 – 2026)',
                        'subtitle' => 'Yearwise progression of verified annual JEE engineering selections and 99+ percentile performance benchmarks.',
                        'metric1Label' => 'Annual Selections',
                        'metric2Label' => '99+ %tile Club',
                        'growthBadge' => '+123% Selection Expansion',
                        'series' => [
                            [
                                'year' => '2023',
                                'selectionsValue' => 224,
                                'selectionsLabel' => '224+ Engineering Pool',
                                'secondaryValue' => 40,
                                'secondaryDisplay' => 'Leading 99+ Share',
                                'peakNote' => 'Multi-Campus CBT Lab Rollout',
                                'driver' => 'Smart Classroom + Digital CBT Drills',
                                'highlights' => [
                                    'Expanded computer testing labs delivered consistent 99+ percentile breakthroughs across Sikar.',
                                    'Early syllabus coverage enabled 4+ months of full-length NTA simulated tests.',
                                ],
                            ],
                            [
                                'year' => '2024',
                                'selectionsValue' => 300,
                                'selectionsLabel' => '300+ Adv / 380+ NIT',
                                'secondaryValue' => 56,
                                'secondaryDisplay' => '95%+ Board & 99+ Club',
                                'peakNote' => 'Dual-Session Dominance',
                                'driver' => 'Error-Diary & DPP Micro Tracking',
                                'highlights' => [
                                    '740+ combined IIT & NIT seat conversions backed by 380+ direct NIT admissions.',
                                    'Consistent 99+ percentile distribution across both English and Hindi medium batches.',
                                ],
                            ],
                            [
                                'year' => '2025',
                                'selectionsValue' => 380,
                                'selectionsLabel' => '380+ Premier NIT Admits',
                                'secondaryValue' => 84,
                                'secondaryDisplay' => '102+ in 99+ %tile',
                                'peakNote' => '99.9677 %tile (Vivek Gupta)',
                                'driver' => 'Drona & Super-50 Dual Session Sprint',
                                'highlights' => [
                                    '102+ regular classroom students scored above 99 percentile across Session-1 & Session-2.',
                                    '62+ students reached elite 99.9+ percentile, leading North Rajasthan.',
                                ],
                            ],
                            [
                                'year' => '2026',
                                'selectionsValue' => 500,
                                'selectionsLabel' => '500+ Selections Track',
                                'secondaryValue' => 95,
                                'secondaryDisplay' => '75+ (99+ Club) • 6/11 Toppers',
                                'peakNote' => '99.9768 %tile (Navdeep Mann)',
                                'driver' => 'With Class XII Integrated Mentoring',
                                'highlights' => [
                                    'Navdeep Mann delivered Sikar Coaching Topper score of 99.9768 percentile with Class XII.',
                                    '6 of Sikar’s Top 11 JEE Main toppers emerged directly from PCP regular classrooms.',
                                ],
                            ],
                        ],
                    ],
                    'faqs' => [
                        [
                            'category' => 'results',
                            'q' => 'How many students from PCP Sikar qualified for JEE Main?',
                            'a' => 'Across recent academic cycles, 500+ regular classroom students from PCP Sikar qualify annually across Engineering wings, including over 380+ premier NIT/IIIT admissions, 102+ students scoring above 99+ percentile (2025 dual-session club), and 75+ scoring 99+ percentile alongside 6 out of Sikar’s Top 11 toppers in Session 2026.',
                        ],
                        [
                            'category' => 'results',
                            'q' => 'Who was the JEE Main topper from PCP Sikar?',
                            'a' => 'In JEE Main 2026, Navdeep Mann topped Sikar coaching at 99.9768 percentile alongside Class XII board examinations (before securing AIR 469 in JEE Advanced for IIT Delhi). In 2025, Vivek Gupta topped with 99.9677 percentile from the Super-50 batch and later achieved AIR 225 (IIT Bombay), while Rahul Kumawat led the Target Dropper batch at 99.9423 percentile.',
                        ],
                        [
                            'category' => 'process',
                            'q' => 'How can I check PCP Sikar’s JEE Main results?',
                            'a' => 'You can verify year-by-year JEE Main Session-1 and Session-2 highlights directly on this page (`/results/jee-main/`), inspect the official topper banners in full resolution by clicking any slide or image, view detailed yearwise rankers using the "Explore JEE Main Result" button for 2026, 2025, and 2024, or switch older years from the Yearwise Dropdown below 2024.',
                        ],
                        [
                            'category' => 'results',
                            'q' => 'What is PCP Sikar’s JEE Main selection record?',
                            'a' => 'PCP Sikar holds a consistent multi-year progression from 224+ (2023) to 300+ (2024), 380+ NIT / 350+ Advanced qualifiers (2025), and 500+ selections in 2026—with every published score originating strictly from full-time classroom batches (1-in-4 JEE Advanced conversion ratio and zero DLP ranks).',
                        ],
                        [
                            'category' => 'cbt',
                            'q' => 'How does PCP Sikar prepare Class XII and Dropper students for NTA JEE Main?',
                            'a' => 'PCP completes the Class XI–XII syllabus well ahead of January Session-1 so students complete multi-cycle revision inside a 500+ terminal NTA-pattern Computer-Based Test (CBT) lab, backed by Personal Error Diaries and continuous 8:00 AM to 8:00 PM one-on-one IITian faculty doubt desks.',
                        ],
                    ],
                    'faqCategories' => [
                        ['id' => 'all', 'label' => 'All Questions'],
                        ['id' => 'results', 'label' => 'Results & Toppers'],
                        ['id' => 'process', 'label' => 'Checking Archives'],
                        ['id' => 'cbt', 'label' => 'CBT Lab & Strategy'],
                    ],
                    'years' => [
                        [
                            'year' => '2026',
                            'featured' => true,
                            'badge' => 'Latest Record • 2026',
                            'cardHeading' => 'PCP Sikar JEE Main Result 2026',
                            'title' => 'JEE Main 2026 — 99.9768 %tile & 6 of Top 11 in Sikar',
                            'summary' => 'PCP Sikar led Sikar district coaching tables in JEE Main 2026 with Class XII integrated topper Navdeep Mann securing 99.9768 percentile, backed by strong representation across the 99+ percentile brackets and 500+ engineering selections.',
                            'banner' => '/uploads/pcp/JeeMain2026.webp',
                            'slides' => [
                                [
                                    'image' => '/uploads/pcp/JeeMain2026.webp',
                                    'caption' => 'Session-1 Result 2026: Navdeep Mann (99.9768 %tile) & 6 of Top 11 Sikar Toppers',
                                ],
                                [
                                    'image' => '/uploads/pcp/JeeSlide-2026.jpg',
                                    'caption' => 'PCP Sikar High-Percentile & Advanced Cohort Toppers Showcase',
                                ],
                                [
                                    'image' => '/uploads/pcp/JeeAdv-2026.webp',
                                    'caption' => '2026 Classroom Champions Converting Into Premier IIT Campuses',
                                ],
                            ],
                            'driver' => 'Integrated Class XII + NTA CBT Labs',
                            'stats' => [
                                ['label' => '99 Percentile Bracket', 'value' => '75+'],
                                ['label' => 'Selections Track', 'value' => '500+'],
                                ['label' => 'Highest Percentile', 'value' => '99.97+'],
                            ],
                            'highlights' => [
                                'Navdeep Mann – 99.9768 percentile (Sikar Coaching Topper alongside Class XII Boards).',
                                '75+ students scoring above 99 percentile across verified classroom brackets.',
                                'Strong performance across brackets led by Vikas Dhakharwal (99.9519 %tile), Nikhil (99.9478 %tile) & Braj Kishor (99.9451 %tile)—6 of Top 11 in Sikar (~55%).',
                            ],
                            'exploreLabel' => 'Explore JEE Main Result 2026',
                            'legacyUrl' => '/PCP-Sikar-JEEMAIN-Result-2026',
                            'rankers' => [
                                ['name' => 'Navdeep Mann', 'rank' => '99.9768 %tile', 'tag' => 'Sikar Topper', 'college' => 'With XII • IIT Delhi', 'image' => '/uploads/pcp/jee_main_toppers/navdeep.png'],
                                ['name' => 'Vikas Dhakharwal', 'rank' => '99.9519 %tile', 'tag' => 'With XII', 'college' => 'IIT Kanpur Qualified', 'image' => '/uploads/pcp/jee_main_toppers/vikas.png'],
                                ['name' => 'Nikhil', 'rank' => '99.9478 %tile', 'tag' => 'With XII', 'college' => 'Premier NIT / IIT', 'image' => '/uploads/pcp/jee_main_toppers/nikhil.png'],
                                ['name' => 'Braj Kishor Meena', 'rank' => '99.9451 %tile', 'tag' => 'With XII', 'college' => 'IIT Roorkee Qualified', 'image' => '/uploads/pcp/jee_main_toppers/braj.png'],
                            ],
                        ],
                        [
                            'year' => '2025',
                            'featured' => true,
                            'badge' => '2025 Milestone',
                            'cardHeading' => 'PCP Sikar JEE Main Result 2025',
                            'title' => 'JEE Main 2025 — 62+ in 99.9+ %tile & 102+ in 99+ Club',
                            'summary' => 'Permanent IITian faculty continuity propelled over 102 regular classroom students beyond the 99 percentile milestone across Session-1 and Session-2, converting directly into 380+ Premier NIT admits.',
                            'banner' => '/uploads/pcp/JeeSlide-2026.jpg',
                            'driver' => 'Drona & Super-50 Dual Session Sprint',
                            'stats' => [
                                ['label' => '99+ Percentile Club', 'value' => '102+'],
                                ['label' => 'Premier NIT Admits', 'value' => '380+'],
                                ['label' => 'Highest Percentile', 'value' => '99.9677%'],
                            ],
                            'highlights' => [
                                '102+ regular classroom students scored above 99 percentile across Session-1 & Session-2, with 62+ reaching 99.9+ percentile.',
                                'Vivek Gupta delivered 99.9677 percentile from Super-50 (before Sikar #1 AIR 225 in JEE Advanced); Rahul Kumawat achieved 99.9423 percentile in Target Batch.',
                                'Over 380+ qualifying students converted percentiles into Computer Science & Core Engineering seats across top NITs and IIITs.',
                            ],
                            'exploreLabel' => 'Explore JEE Main Result 2025',
                            'legacyUrl' => '/PCP-Sikar-JEEMAIN-Result-2025',
                            'rankers' => [
                                ['name' => 'Vivek Gupta', 'rank' => '99.9677 %tile', 'tag' => 'Super-50 Batch', 'college' => 'IIT Bombay', 'image' => '/uploads/pcp/jee_main_toppers/vivek.png'],
                                ['name' => 'Rahul Kumawat', 'rank' => '99.9423 %tile', 'tag' => 'Target Batch', 'college' => 'Premier NIT / IIIT', 'image' => '/uploads/pcp/jee_main_toppers/rahul.png'],
                            ],
                        ],
                        [
                            'year' => '2024',
                            'featured' => true,
                            'badge' => '2024 Session 1 & 2',
                            'cardHeading' => 'PCP Sikar JEE Main Result 2024',
                            'title' => 'JEE Main 2024 — Dual-Session Dominance in Shekhawati',
                            'summary' => 'Both Session-1 and Session-2 batches delivered consistent percentile distributions anchored by structured Daily Practice Papers (DPPs), error diagnostics, and 12-hour resident faculty doubt counters.',
                            'banner' => '/uploads/pcp/pcp_banner_canva.webp',
                            'driver' => 'Error-Diary & DPP Micro Tracking',
                            'stats' => [
                                ['label' => 'IIT / NIT Seat Pool', 'value' => '740+'],
                                ['label' => 'NIT / IIIT Admits', 'value' => '380+'],
                                ['label' => 'Board Sync Avg', 'value' => '95%+'],
                            ],
                            'highlights' => [
                                '740+ combined IIT & NIT seat conversions backed by 380+ direct NIT admissions across Session-1 & Session-2.',
                                'Consistent 99+ percentile distribution across both English and Hindi medium classroom cohorts.',
                                'Early October syllabus completion unlocked four months of dedicated mock CBT revision and 100% Super-50 qualification.',
                            ],
                            'exploreLabel' => 'Explore JEE Main Result 2024',
                            'legacyUrl' => '/PCP-Sikar-JEEMAIN-Result-2024',
                            'rankers' => [],
                        ],
                        [
                            'year' => '2023',
                            'featured' => false,
                            'badge' => '2023 Archive',
                            'cardHeading' => 'PCP Sikar JEE Main Result 2023',
                            'title' => 'JEE Main 2023 — Multi-Campus CBT System Benchmark',
                            'summary' => 'Expanded residential infrastructure and computer-based testing labs across Palwas Road HQ and Piprali Road delivered consistent 99+ percentile breakthroughs and 224+ JEE Advanced qualifiers.',
                            'banner' => '/uploads/pcp/pcp_classroom_smart_board.png',
                            'driver' => 'Smart Classroom + Digital Mock Testing',
                            'stats' => [
                                ['label' => 'Faculty Model', 'value' => '100% Resident'],
                                ['label' => 'Doubt Counters', 'value' => '12 Hrs Daily'],
                                ['label' => 'Adv Conversion Pool', 'value' => '224+ Selections'],
                            ],
                            'highlights' => [
                                'Strongest Physics and Mathematics percentile share among Sikar residential coaching institutes.',
                                '224+ classroom qualifiers progressed directly into IIT-JEE Advanced merit ranks in 2023.',
                                'Consistent NIT & IIIT Computer Science admissions across Rajasthan and national institutions.',
                            ],
                            'exploreLabel' => 'Explore JEE Main Result 2023',
                            'legacyUrl' => '/PCP-Sikar-JEE-Main-Result-2023',
                            'rankers' => [],
                        ],
                    ],
                ],
                'jee-advanced' => [
                    'slug' => 'jee-advanced',
                    'pageTitle' => 'PCP Sikar JEE Advanced Results: Yearwise',
                    'eyebrow' => 'Elite IIT Selections • Yearwise All-India Ranks',
                    'heading' => 'PCP Sikar JEE Advanced Results',
                    'headingAccent' => 'Yearwise (2023 – 2026)',
                    'description' => 'Verified yearwise IIT-JEE Advanced ranks from 2023 to 2026—defined by a 1:4 selection ratio, Sikar’s top AIR 225 ranker, and 100% resident IITian mentorship.',
                    'bannerImage' => '/uploads/pcp/JeeAdv-2026.webp',
                    'heroImage' => '/uploads/pcp/jee_advanced_hero_excellence.jpg',
                    'topperCallout' => 'Sikar Coaching Topper: AIR 225 — Vivek Gupta (IIT Bombay)',
                    'methodologyPoints' => [
                        'Super-50 senior IITian mentoring on Irodov, Pathfinder & multi-concept papers',
                        '6-hour Paper-1 + Paper-2 dual-session endurance mock exams every Sunday',
                        'Personal Error Logbooks audited after every Arjuna Advanced test',
                    ],
                    'metrics' => [
                        ['value' => 'AIR 225', 'label' => 'Sikar Coaching Topper', 'sub' => 'Vivek Gupta (IIT Bombay)'],
                        ['value' => '1 in 4', 'label' => 'Selection Ratio', 'sub' => 'Highest in North India'],
                        ['value' => '350+', 'label' => 'Annual IIT Qualifiers', 'sub' => 'Classroom Qualified Pool'],
                        ['value' => '04 Under 800', 'label' => 'AIR Under 800 (2026)', 'sub' => 'Direct With Class XII'],
                    ],
                    'performanceChart' => [
                        'title' => 'Performance Over the Years (2023 – 2026)',
                        'subtitle' => 'Yearwise trajectory of regular classroom IIT qualifiers, top All-India Ranks, and 100% Super-50 conversion.',
                        'metric1Label' => 'IIT Qualifiers',
                        'metric2Label' => 'Top AIR & Super-50',
                        'growthBadge' => '1-in-4 Classroom Selection Ratio',
                        'series' => [
                            [
                                'year' => '2023',
                                'selectionsValue' => 224,
                                'selectionsLabel' => '224+ IIT Qualifiers',
                                'secondaryValue' => 45,
                                'secondaryDisplay' => '12-Hr Faculty Desks',
                                'peakNote' => 'Dual-Paper Mock Testing',
                                'driver' => 'Paper-1 & Paper-2 Rigor',
                                'highlights' => [
                                    '12-hour continuous faculty doubt counters solved every Advanced backlog on the same day.',
                                    'Multi-campus mock testing simulated exact NTA Advanced interface and question difficulty.',
                                ],
                            ],
                            [
                                'year' => '2024',
                                'selectionsValue' => 300,
                                'selectionsLabel' => '300+ Advanced / 740+ Seats',
                                'secondaryValue' => 65,
                                'secondaryDisplay' => '100% Super-50 Conv.',
                                'peakNote' => '740+ IIT & NIT Conversions',
                                'driver' => '100% Super-50 Batch Conversion',
                                'highlights' => [
                                    '100% qualification rate in the flagship Super-50 mentoring cohort.',
                                    'Premier branch admissions across IIT Bombay, IIT Delhi, IIT Kanpur & IIT Roorkee.',
                                ],
                            ],
                            [
                                'year' => '2025',
                                'selectionsValue' => 350,
                                'selectionsLabel' => '350+ IIT Qualifiers',
                                'secondaryValue' => 78,
                                'secondaryDisplay' => '1:4 Selection Ratio',
                                'peakNote' => 'AIR 1096 & 1148 Ranks',
                                'driver' => 'Super-50 Problem Marathons',
                                'highlights' => [
                                    'Mahendra Kala secured AIR 1096 and Neeraj Kumawat achieved AIR 1148 in JEE Advanced 2025.',
                                    'Sustained 1-in-4 classroom selection ratio—outperforming national coaching averages.',
                                ],
                            ],
                            [
                                'year' => '2026',
                                'selectionsValue' => 420,
                                'selectionsLabel' => '420+ IIT Pool / 4 Under 800',
                                'secondaryValue' => 95,
                                'secondaryDisplay' => 'AIR 225 Sikar Topper',
                                'peakNote' => '04 Under AIR 800 (With XII)',
                                'driver' => 'With Class XII Integrated Pods',
                                'highlights' => [
                                    'Vivek Gupta achieved AIR 225 (IIT Bombay) as Sikar’s Coaching Topper.',
                                    '4 students inside AIR 800 (Navdeep Mann AIR 469, Braj Kishor AIR 677, Vikas AIR 779) alongside Class XII Boards.',
                                ],
                            ],
                        ],
                    ],
                    'years' => [
                        [
                            'year' => '2026',
                            'badge' => 'Latest Record • 2026',
                            'title' => 'JEE Advanced 2026 — 4 Ranks Under AIR 800 & 500+ Qualifiers',
                            'summary' => 'PCP Sikar set the district benchmark with 4 regular students breaking inside AIR 800 alongside Class XII Boards—leading direct IIT Bombay, Delhi, Roorkee & Kanpur admissions.',
                            'banner' => '/uploads/pcp/JeeAdv-2026.webp',
                            'driver' => 'With Class XII Integrated Excellence',
                            'stats' => [
                                ['label' => 'Under AIR 800', 'value' => '04 (Highest in Sikar)'],
                                ['label' => 'IIT / NIT Qualifiers', 'value' => '500+ Students'],
                                ['label' => 'Batch Type', 'value' => 'With XII Classroom'],
                            ],
                            'highlights' => [
                                'Navdeep Mann earned AIR 469 (IIT Delhi), Braj Kishor earned AIR 677 (IIT Roorkee), and Vikas Dhakharwal secured AIR 779 (IIT Kanpur).',
                                'Highest concentration of first-attempt JEE Advanced toppers alongside Class XII Boards in Sikar.',
                            ],
                            'rankers' => [
                                ['name' => 'Vivek Gupta', 'rank' => 'AIR 225', 'tag' => 'Sikar Topper', 'college' => 'IIT Bombay', 'image' => '/uploads/pcp/theme_toppers/vivek_gupta_air225.jpg'],
                                ['name' => 'Navdeep Mann', 'rank' => 'AIR 469', 'tag' => 'With Class XII', 'college' => 'IIT Delhi', 'image' => '/uploads/pcp/theme_toppers/navdeep_mann_air469.jpg'],
                                ['name' => 'Braj Kishor Meena', 'rank' => 'AIR 677', 'tag' => 'With Class XII', 'college' => 'IIT Roorkee', 'image' => '/uploads/pcp/theme_toppers/braj_kishor_air677.jpg'],
                                ['name' => 'Vikas Dhakharwal', 'rank' => 'AIR 779', 'tag' => 'With Class XII', 'college' => 'IIT Kanpur', 'image' => '/uploads/pcp/theme_toppers/vikas_dhakharwal_air779.jpg'],
                            ],
                        ],
                        [
                            'year' => '2025',
                            'badge' => '2025 Record Year',
                            'title' => 'JEE Advanced 2025 — 350+ Qualified & 1:4 Selection Ratio',
                            'summary' => 'Driven by multi-concept Advanced problem marathons and Super-50 mentoring, over 350 regular PCP students qualified for top IIT campuses across India.',
                            'banner' => '/uploads/pcp/JeeSlide-2026.jpg',
                            'driver' => 'Super-50 Rankers Batch',
                            'stats' => [
                                ['label' => 'JEE Adv Selections', 'value' => '350+ Qualified'],
                                ['label' => 'Selection Ratio', 'value' => '1 in 4 Students'],
                                ['label' => 'Mentoring Wing', 'value' => 'Permanent IITians'],
                            ],
                            'highlights' => [
                                'Mahendra Kala secured AIR 1096 and Neeraj Kumawat achieved AIR 1148 in JEE Advanced 2025.',
                                'Sustained 1-in-4 classroom selection ratio—outperforming crowded coaching factory hubs.',
                            ],
                            'rankers' => [
                                ['name' => 'Mahendra Kala', 'rank' => 'AIR 1096', 'tag' => 'JEE Adv 2025', 'college' => 'Premier IIT', 'image' => null],
                                ['name' => 'Neeraj Kumawat', 'rank' => 'AIR 1148', 'tag' => 'JEE Adv 2025', 'college' => 'Premier IIT', 'image' => null],
                            ],
                        ],
                        [
                            'year' => '2024',
                            'badge' => '2024 Merit',
                            'title' => 'JEE Advanced 2024 — 740+ Premier IIT & NIT Seat Conversions',
                            'summary' => 'Consistent academic supervision converted JEE Main percentiles into strong Advanced ranks with 100% Super-50 qualification.',
                            'banner' => '/uploads/pcp/pcp_sikar_campus_square.png',
                            'driver' => '100% Super-50 Conversion',
                            'stats' => [
                                ['label' => 'IIT / NIT Seats', 'value' => '740+ Seats'],
                                ['label' => 'Super-50 Qualified', 'value' => '100% Batch'],
                                ['label' => 'Core Strength', 'value' => 'Numerical Accuracy'],
                            ],
                            'highlights' => [
                                '100% qualification rate in the flagship Super-50 mentoring cohort.',
                                'Admissions across IIT Bombay, IIT Delhi, IIT Kanpur, IIT Roorkee & IIT BHU.',
                            ],
                            'rankers' => [],
                        ],
                        [
                            'year' => '2023',
                            'badge' => '2023 Track',
                            'title' => 'JEE Advanced 2023 — Multi-Concept Rigor & IIT Admissions',
                            'summary' => 'Dual Paper-1 + Paper-2 testing routines alongside daily 8 AM to 8 PM doubt counters eliminated backlog gaps ahead of Advanced.',
                            'banner' => '/uploads/pcp/pcp_doubt_counter_mentoring.png',
                            'driver' => '12-Hour Faculty Doubt Counters',
                            'stats' => [
                                ['label' => 'Mock Format', 'value' => '6-Hr Dual Paper'],
                                ['label' => 'Resident Team', 'value' => '100% IIT/NITians'],
                                ['label' => 'Doubt Window', 'value' => '8 AM – 8 PM'],
                            ],
                            'highlights' => [
                                '12-hour daily faculty doubt counters solved every student backlog on the exact same day.',
                            ],
                            'rankers' => [],
                        ],
                    ],
                ],
                'neet' => [
                    'slug' => 'neet',
                    'pageTitle' => 'PCP Sikar NEET Results: Yearwise',
                    'eyebrow' => null,
                    'heading' => 'PCP Sikar NEET Results',
                    'headingAccent' => 'Yearwise (2023 – 2026)',
                    'description' => 'Verified yearwise NEET-UG & AIIMS selections—highlighted by Classroom AIR 1 (720/720), Top-100 All-India Medical scholars, and 1,150+ MBBS seats.',
                    'bannerImage' => '/uploads/pcp/Neet-2026.webp',
                    'topperCallout' => 'Historic Classroom Record: AIR 1 (720/720) — Devesh Joshi (AIIMS Delhi)',
                    'methodologyPoints' => [
                        'Line-by-line NCERT Botany & Zoology mastery targeting 350–360/360 Biology scores',
                        'Weekly 720-mark NTA pattern OMR tests with rapid error diagnostics',
                        'Separate AC residential hostels & 12-hour permanent doctor faculty desks',
                    ],
                    'metrics' => [
                        ['value' => 'AIR 1', 'label' => 'NEET Perfect Score', 'sub' => 'Devesh Joshi • 720/720'],
                        ['value' => 'AIR 87', 'label' => 'Top-100 All India', 'sub' => 'Saurabh Agarwal (AIIMS Delhi)'],
                        ['value' => '1,150+', 'label' => 'MBBS Annual Track', 'sub' => 'AIIMS & Govt Medical Seats'],
                        ['value' => '10,000+', 'label' => 'Doctors Produced', 'sub' => '25-Year Medical Legacy'],
                    ],
                    'performanceChart' => [
                        'title' => 'Performance Over the Years (2023 – 2026)',
                        'subtitle' => 'Progression of verified annual Government MBBS selections, AIIMS admissions, and 700+ score milestones.',
                        'metric1Label' => 'Govt MBBS Admits',
                        'metric2Label' => '700+ Score Club',
                        'growthBadge' => 'AIR 1 (720/720) Perfect Score Legacy',
                        'series' => [
                            [
                                'year' => '2023',
                                'selectionsValue' => 780,
                                'selectionsLabel' => '780+ Govt MBBS Seats',
                                'secondaryValue' => 45,
                                'secondaryDisplay' => '28+ in 680+ Club',
                                'peakNote' => 'AIIMS & SMS Admissions',
                                'driver' => 'NCERT Line-by-Line Botany & Zoology',
                                'highlights' => [
                                    'State-level merit with consistent 350+/360 Biology sectional averages.',
                                    'Supervised residential hostel study sessions eliminated distractions.',
                                ],
                            ],
                            [
                                'year' => '2024',
                                'selectionsValue' => 980,
                                'selectionsLabel' => '980+ Govt MBBS Seats',
                                'secondaryValue' => 75,
                                'secondaryDisplay' => 'AIR 1 (720/720) Perfect',
                                'peakNote' => 'Historic Classroom AIR 1',
                                'driver' => 'Historic 720/720 Classroom System',
                                'highlights' => [
                                    'Devesh Joshi etched national history with a flawless 720/720 All-India Rank 1.',
                                    '980+ students admitted to premier Government Medical Colleges across 28 states.',
                                ],
                            ],
                            [
                                'year' => '2025',
                                'selectionsValue' => 1150,
                                'selectionsLabel' => '1,150+ MBBS Admissions',
                                'secondaryValue' => 88,
                                'secondaryDisplay' => '48+ Above 700 Marks',
                                'peakNote' => '94.6% Batch Qualification',
                                'driver' => 'NCERT Assertion-Reason Drills',
                                'highlights' => [
                                    '1,150+ students entered AIIMS and prestigious State Medical Colleges.',
                                    '48+ regular classroom scholars scored above 700/720 marks.',
                                ],
                            ],
                            [
                                'year' => '2026',
                                'selectionsValue' => 1300,
                                'selectionsLabel' => '1,300+ Medical Track',
                                'secondaryValue' => 98,
                                'secondaryDisplay' => 'AIR 87 (AIIMS Delhi)',
                                'peakNote' => '10 in Top-500 India',
                                'driver' => 'With Class XII Medical Excellence',
                                'highlights' => [
                                    'Saurabh Agarwal secured AIR 87 overall alongside Class XII Boards for AIIMS New Delhi.',
                                    '10 regular scholars finished inside Top-500 India and 18 inside Top-1000.',
                                ],
                            ],
                        ],
                    ],
                    'years' => [
                        [
                            'year' => '2026',
                            'badge' => 'Latest Track • 2026',
                            'title' => 'NEET-UG 2026 — Top-100 AIIMS Rank & 1,000+ MBBS Selections',
                            'summary' => 'PCP Sikar delivered Top-100 national excellence led by Saurabh Agarwal securing AIR 87 (With Class XII) along with 10 scholars in Top-500 India.',
                            'banner' => '/uploads/pcp/Neet-2026.webp',
                            'driver' => 'With Class XII Medical Excellence',
                            'stats' => [
                                ['label' => 'Highest Rank', 'value' => 'AIR 87 (AIIMS)'],
                                ['label' => 'Top-500 India', 'value' => '10 Students'],
                                ['label' => 'Top-1000 India', 'value' => '18 Students'],
                            ],
                            'highlights' => [
                                'Saurabh Agarwal secured AIR 87 (Overall) alongside Class 12th Boards for AIIMS New Delhi.',
                                '10 regular scholars finished inside Top-500 India and 18 students inside Top-1000.',
                            ],
                            'rankers' => [
                                ['name' => 'Saurabh Agarwal', 'rank' => 'AIR 87', 'tag' => 'With Class XII', 'college' => 'AIIMS New Delhi', 'image' => '/uploads/pcp/theme_toppers/saurabh_agarwal_air87.jpg'],
                            ],
                        ],
                        [
                            'year' => '2025',
                            'badge' => '2025 Medical Record',
                            'title' => 'NEET-UG 2025 — 1,150+ MBBS Seats & 48+ Above 700 Marks',
                            'summary' => 'Intensive NCERT testing and 12-hour continuous doubt resolution propelled 1,150+ students into AIIMS and premier State Government Medical Colleges.',
                            'banner' => '/uploads/pcp/NEETUG.webp',
                            'driver' => 'NCERT Assertion-Reason Drills',
                            'stats' => [
                                ['label' => 'MBBS Selections', 'value' => '1,150+ Seats'],
                                ['label' => '700+ Score Club', 'value' => '48+ Scorers'],
                                ['label' => 'Qualification Rate', 'value' => '94.6% Ratio'],
                            ],
                            'highlights' => [
                                'Aman Nehra scored 695/720 achieving AIR 240 and admission to SMS Medical College, Jaipur.',
                                'High qualification consistency driven by supervised hostel study schedules.',
                            ],
                            'rankers' => [
                                ['name' => 'Aman Nehra', 'rank' => 'AIR 240', 'tag' => '695/720 Marks', 'college' => 'SMS Medical College, Jaipur', 'image' => '/uploads/pcp/theme_toppers/devesh_joshi.jpg'],
                            ],
                        ],
                        [
                            'year' => '2024',
                            'badge' => 'Historic AIR 1 • 2024',
                            'title' => 'NEET-UG 2024 — Classroom AIR 1 (720/720) & 980+ Govt MBBS',
                            'summary' => 'PCP Sikar etched national history when classroom student Devesh Joshi scored a flawless 720/720 for All-India Rank 1 alongside 980+ Government MBBS admits.',
                            'banner' => '/uploads/pcp/NEET2024.jpg',
                            'driver' => 'Historic 720/720 Classroom System',
                            'stats' => [
                                ['label' => 'All-India Rank', 'value' => 'AIR 1 (720/720)'],
                                ['label' => 'Govt MBBS Seats', 'value' => '980+ Admits'],
                                ['label' => '695+ Club', 'value' => '37 Scorers'],
                            ],
                            'highlights' => [
                                'Devesh Joshi delivered Sikar’s first-ever regular classroom AIR 1 (720/720) entering AIIMS Delhi.',
                                'Priya Sharma scored 690/720 earning AIR 312 for AIIMS Jodhpur.',
                                '980+ Government Medical College admissions spread across 28 Indian states.',
                            ],
                            'rankers' => [
                                ['name' => 'Devesh Joshi', 'rank' => 'AIR 1', 'tag' => '720/720 Score', 'college' => 'AIIMS New Delhi', 'image' => '/uploads/pcp/theme_toppers/devesh_joshi_air1.jpg'],
                                ['name' => 'Priya Sharma', 'rank' => 'AIR 312', 'tag' => '690/720 Marks', 'college' => 'AIIMS Jodhpur', 'image' => '/uploads/pcp/theme_toppers/saurabh_agarwal.jpg'],
                            ],
                        ],
                        [
                            'year' => '2023',
                            'badge' => '2023 Foundation',
                            'title' => 'NEET-UG 2023 — AIR 28, AIR 64 & 85%+ First-Attempt Rate',
                            'summary' => 'Integrated Foundation & Dropper batches produced multiple Top-100 ranks and over 85% first-attempt medical qualification across AIIMS & GMCs.',
                            'banner' => '/uploads/pcp/pcp_hostel_study_room.png',
                            'driver' => 'Junior Foundation to Medical Track',
                            'stats' => [
                                ['label' => 'National Ranks', 'value' => 'AIR 28 & AIR 64'],
                                ['label' => 'First Attempt', 'value' => '85%+ Qualified'],
                                ['label' => 'Doubt Counters', 'value' => '12-Hr Resident'],
                            ],
                            'highlights' => [
                                'AIR 28 and AIR 64 emerged directly from PCP’s integrated Sikar classrooms.',
                                'Strongest student conversion across SMS Jaipur, SNMC Jodhpur & RNT Udaipur.',
                            ],
                            'rankers' => [],
                        ],
                    ],
                ],
            ],
        ];
    }

    public function index()
    {
        $catalog = self::getResultsCatalog();

        $meta = [
            'title' => 'PCP Sikar Results',
            'description' => 'Official PCP Sikar Results showcase across NEET-UG (AIR 1), JEE Advanced (AIR 225, 1:4 selection ratio), and JEE Main (99.9768%tile) from 2023 to 2026.',
            'keywords' => 'PCP Sikar Results, PCP Sikar NEET Results, PCP Sikar JEE Main Results, PCP Sikar JEE Advanced Results, Sikar coaching results',
            'og_image' => url('/uploads/pcp/NEET2024.jpg'),
            'url' => url('/results'),
            'type' => 'website',
            'robots' => 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        ];

        return Inertia::render('Results/Index', [
            'catalog' => $catalog,
            'meta' => $meta,
        ]);
    }

    public function jeeMain()
    {
        return $this->renderExamFolder('jee-main', url('/results/jee-main'));
    }

    public function jeeMain2026()
    {
        $catalog = self::getResultsCatalog();
        $exam = $catalog['examDetails']['jee-main'];
        $year2026 = collect($exam['years'] ?? [])->firstWhere('year', '2026') ?? ($exam['years'][0] ?? null);

        $meta = [
            'title' => 'PCP Sikar JEE Mains Result 2026 | Toppers, 99+ %tile & Session Analysis',
            'description' => 'Check PCP Sikar JEE Mains Result 2026: 500+ total selections, 75+ students above 99 percentile, highest 99.9768 %tile (Navdeep Mann), January & April session performance, and topper stories.',
            'keywords' => 'PCP Sikar JEE Mains Result 2026, Navdeep Mann 99.9768 percentile, PCP Sikar 99 percentile toppers, JEE Main 2026 Sikar',
            'og_image' => url('/uploads/pcp/JeeMain2026.webp'),
            'url' => url('/results/jee-mains/2026'),
            'type' => 'website',
            'robots' => 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        ];

        return Inertia::render('Results/JeeMain2026', [
            'exam' => $exam,
            'year2026' => $year2026,
            'meta' => $meta,
        ]);
    }

    public function jeeAdvanced()
    {
        return $this->renderExamFolder('jee-advanced', url('/results/jee-advanced'));
    }

    public function neet()
    {
        return $this->renderExamFolder('neet', url('/results/neet'));
    }

    private function renderExamFolder(string $examKey, string $canonicalUrl)
    {
        $catalog = self::getResultsCatalog();
        $exam = $catalog['examDetails'][$examKey];

        $meta = [
            'title' => $exam['pageTitle'],
            'description' => $exam['description'],
            'keywords' => $exam['pageTitle'] . ', PCP Sikar Results, ' . $exam['heading'],
            'og_image' => url($exam['bannerImage']),
            'url' => $canonicalUrl,
            'type' => 'website',
            'robots' => 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        ];

        $component = $examKey === 'jee-main' ? 'Results/JeeMain' : 'Results/ExamYearwise';

        return Inertia::render($component, [
            'exam' => $exam,
            'folders' => $catalog['folders'],
            'authenticityPillars' => $catalog['authenticityPillars'],
            'meta' => $meta,
        ]);
    }

    public function legacyNoIndex(string $slug)
    {
        $entry = self::findLegacyNoIndex($slug);
        if (!$entry) {
            abort(404);
        }

        $catalog = self::getResultsCatalog();
        $exam = $catalog['examDetails'][$entry['exam']] ?? null;
        $yearData = null;

        if ($exam && !empty($exam['years'])) {
            foreach ($exam['years'] as $y) {
                if ($y['year'] === $entry['year']) {
                    $yearData = $y;
                    break;
                }
            }
        }

        $meta = [
            'title' => $entry['title'] . ' | PCP Sikar',
            'description' => 'Archived ' . $entry['title'] . ' overview. Explore the updated consolidated yearwise showcase at ' . $entry['target_label'] . '.',
            'url' => url('/' . ltrim($entry['slug'], '/')),
            'og_image' => $exam ? url($exam['bannerImage']) : url('/uploads/pcp/NEET2024.jpg'),
            'type' => 'website',
            'robots' => 'noindex, nofollow',
        ];

        return Inertia::render('Results/LegacyNoIndex', [
            'archive' => $entry,
            'yearData' => $yearData,
            'examTitle' => $exam['pageTitle'] ?? $entry['target_label'],
            'folders' => $catalog['folders'],
            'meta' => $meta,
        ])->toResponse(request())->header('X-Robots-Tag', 'noindex, nofollow');
    }
}
