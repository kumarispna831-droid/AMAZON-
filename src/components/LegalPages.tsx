import { Shield, FileText, Compass, Star, CheckCircle, Award } from 'lucide-react';

interface LegalPageProps {
  pageType: 'about' | 'privacy' | 'terms';
}

export default function LegalPages({ pageType }: LegalPageProps) {
  if (pageType === 'about') {
    return (
      <article className="space-y-6 bg-white dark:bg-gray-800 p-6 md:p-8 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm" id="about-us-page">
        <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-gray-700">
          <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500">
            <Compass className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-black text-gray-900 dark:text-white">
              About Our Product Review Hub
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              The story of our independence, testing methodologies, and how we serve consumers.
            </p>
          </div>
        </div>

        <div className="space-y-4 text-sm md:text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>
            Welcome to <strong>Hindi Deals Reviews</strong>! Founded in 2026, we are an independent consumer publication dedicated to cutting through the noise of online marketing and helping you make purchase decisions you won't regret.
          </p>

          <h2 className="text-base font-bold text-gray-900 dark:text-white pt-4">Our Core Philosophy</h2>
          <p>
            The internet is flooded with low-quality, AI-generated review farms and sponsored content. It is harder than ever to know which smart thermostats, hiking backpacks, or laptops are genuinely worth your hard-earned dollars.
          </p>
          <p>
            We set out to be different. Our reviews are hands-on, specification-focused, and completely objective. If a product has a major software bug, terrible battery performance, or feels cheaply constructed, we will call it out without hesitation.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-6">
            <div className="bg-gray-50 dark:bg-gray-850 p-4 rounded-xl border border-gray-150 dark:border-gray-750 text-center space-y-2">
              <Award className="h-6 w-6 text-amber-500 mx-auto" />
              <h4 className="font-bold text-gray-800 dark:text-gray-200 text-sm">Expert Vetting</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                We spend hours analyzing data grids and running hardware benchmarking tests.
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-850 p-4 rounded-xl border border-gray-150 dark:border-gray-750 text-center space-y-2">
              <Star className="h-6 w-6 text-amber-500 mx-auto" />
              <h4 className="font-bold text-gray-800 dark:text-gray-200 text-sm">Zero Sponsorship</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                We refuse brand sponsorship. We do not accept paid reviews. Period.
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-850 p-4 rounded-xl border border-gray-150 dark:border-gray-750 text-center space-y-2">
              <CheckCircle className="h-6 w-6 text-amber-500 mx-auto" />
              <h4 className="font-bold text-gray-800 dark:text-gray-200 text-sm">FTC Compliant</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Our referral relationships are always disclosed in clear, transparent headers.
              </p>
            </div>
          </div>

          <h2 className="text-base font-bold text-gray-900 dark:text-white pt-2">How We Earn Revenue</h2>
          <p>
            We utilize standard referral links (Amazon Associates Program). When you click on a review or comparison link and purchase that item, Amazon pays us a tiny fee. This fee has zero impact on the price you pay, and is paid directly by Amazon. This is how we fund our testing staff, maintain our servers, and ensure our independence.
          </p>
          <p>
            Thank you for trusting Hindi Deals Reviews with your shopping routine!
          </p>
        </div>
      </article>
    );
  }

  if (pageType === 'privacy') {
    return (
      <article className="space-y-6 bg-white dark:bg-gray-800 p-6 md:p-8 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm" id="privacy-policy-page">
        <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-gray-700">
          <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500">
            <Shield className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-black text-gray-900 dark:text-white">
              Privacy Policy & Cookie Usage
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Last Updated: June 2026. Review how we manage and secure your data.
            </p>
          </div>
        </div>

        <div className="space-y-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          <p>
            At Hindi Deals Reviews, accessible from our application, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by Hindi Deals Reviews and how we use it.
          </p>

          <h2 className="text-base font-bold text-gray-900 dark:text-white pt-2">1. Log Files & Analytics</h2>
          <p>
            Hindi Deals Reviews follows a standard procedure of using log files. These files log visitors when they visit websites. The information collected by log files includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable. The purpose of the info is for analyzing trends, administering the site, tracking users' movement on the website, and gathering demographic info.
          </p>

          <h2 className="text-base font-bold text-gray-900 dark:text-white pt-2">2. Cookies and Web Beacons</h2>
          <p>
            Like any other website, Hindi Deals Reviews uses 'cookies'. These cookies are used to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users' experience by customizing our web page content based on visitors' browser type and/or other information.
          </p>

          <h2 className="text-base font-bold text-gray-900 dark:text-white pt-2">3. Amazon Associates Affiliate Cookies</h2>
          <p>
            Because we are a participant in the Amazon Services LLC Associates Program, when you click an affiliate link on our page, Amazon sets a tracking cookie on your device. This cookie records that your referral originated from Hindi Deals Reviews so that we can receive our designated commission if you make a purchase within 24 hours. Amazon's tracking cookies are subject to Amazon's own robust Privacy Policies.
          </p>

          <h2 className="text-base font-bold text-gray-900 dark:text-white pt-2">4. Contact & Form Submissions</h2>
          <p>
            If you submit a contact request or sign up for our mailing list, we store your email address and message contents securely in our database. We will never share, sell, or rent this information to third-party marketers.
          </p>
        </div>
      </article>
    );
  }

  // Terms and Conditions View
  return (
    <article className="space-y-6 bg-white dark:bg-gray-800 p-6 md:p-8 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm" id="terms-conditions-page">
      <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-gray-700">
        <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500">
          <FileText className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-xl md:text-2xl font-black text-gray-900 dark:text-white">
            Terms of Use & Site Conditions
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Last Updated: June 2026. Please read these terms carefully before exploring.
          </p>
        </div>
      </div>

      <div className="space-y-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
        <p>
          By accessing this website, we assume you accept these terms and conditions. Do not continue to use Hindi Deals Reviews if you do not agree to take all of the terms and conditions stated on this page.
        </p>

        <h2 className="text-base font-bold text-gray-900 dark:text-white pt-2">1. Intellectual Property</h2>
        <p>
          Unless otherwise stated, Hindi Deals Reviews and/or its licensors own the intellectual property rights for all material on Hindi Deals Reviews. All intellectual property rights are reserved. You may access this from Hindi Deals Reviews for your own personal use subjected to restrictions set in these terms and conditions.
        </p>

        <h2 className="text-base font-bold text-gray-900 dark:text-white pt-2">2. User Restrictions</h2>
        <p>
          You are specifically restricted from:
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Publishing any website material in any other media without credit</li>
          <li>Selling, sublicensing, or otherwise commercializing our review contents</li>
          <li>Using this website in any way that is or may be damaging to this website</li>
          <li>Using this website contrary to applicable laws and regulations</li>
        </ul>

        <h2 className="text-base font-bold text-gray-900 dark:text-white pt-2">3. Product Details Disclaimer</h2>
        <p>
          While we make every effort to ensure pricing, ratings, and specifications on our site are correct and complete, we do not make warranties about accuracy. Prices on Amazon are dynamic. Always verify exact parameters, return policies, and specifications on Amazon.com before checking out.
        </p>
      </div>
    </article>
  );
}
