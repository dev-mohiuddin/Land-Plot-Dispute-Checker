import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Check } from 'lucide-react';

export const metadata = {
  title: 'Pricing - LandCheck',
  description: 'Simple and transparent pricing plans for LandCheck land verification services.',
};

export default function PricingPage() {
  const plans = [
    {
      name: 'Starter',
      price: 'Free',
      description: 'Perfect for individuals exploring land verification',
      features: [
        '5 searches per month',
        'Basic land verification',
        'Email support',
        'Standard reports',
      ],
      featured: false,
    },
    {
      name: 'Professional',
      price: '৳499/month',
      description: 'Ideal for professionals and property agents',
      features: [
        'Unlimited searches',
        'Advanced verification',
        'Priority support',
        'Premium reports with detailed analysis',
        'Dispute tracking',
        'Historical records',
        'API access',
      ],
      featured: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For organizations and large-scale operations',
      features: [
        'Everything in Professional',
        'Dedicated account manager',
        'Custom integrations',
        'Batch processing',
        'Advanced analytics',
        'White-label options',
        'SLA guarantee',
      ],
      featured: false,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-gray-200 sticky top-0 bg-white z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-indigo-600">LandCheck</h2>
          <Link href="/login">
            <Button>Sign In</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the perfect plan for your land verification needs
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`p-8 border transition-all ${
                plan.featured
                  ? 'border-indigo-600 ring-2 ring-indigo-600 shadow-2xl transform scale-105'
                  : 'border-gray-200'
              }`}
            >
              {plan.featured && (
                <div className="bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full w-fit mb-4">
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <p className="text-gray-600 text-sm mb-4">{plan.description}</p>

              <div className="mb-6">
                <p className="text-4xl font-bold text-gray-900">{plan.price}</p>
                {plan.price !== 'Custom' && (
                  <p className="text-gray-600 text-sm mt-1">Billed monthly</p>
                )}
              </div>

              <Link href="/register" className="w-full block mb-8">
                <Button
                  className={`w-full h-10 ${
                    plan.featured
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                  }`}
                >
                  {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                </Button>
              </Link>

              <div className="space-y-3">
                {plan.features.map((feature, fIndex) => (
                  <div key={fIndex} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 shrink-0" />
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 border-y border-gray-200 py-16">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            {[
              {
                q: 'Can I upgrade or downgrade my plan anytime?',
                a: 'Yes, you can change your plan at any time. Changes take effect immediately.',
              },
              {
                q: 'Is there a free trial available?',
                a: 'Yes, the Starter plan is completely free with limited searches. No credit card required.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept bKash, Nagad, Rocket, and international credit/debit cards.',
              },
              {
                q: 'What if I exceed my search limit?',
                a: 'You can upgrade your plan anytime or purchase additional search credits.',
              },
              {
                q: 'Do you offer refunds?',
                a: 'We offer a 7-day money-back guarantee if you are not satisfied with our service.',
              },
            ].map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border border-gray-200">
                <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Ready to get started?
        </h2>
        <Link href="/register">
          <Button className="bg-indigo-600 hover:bg-indigo-700 h-12 px-8 text-lg">
            Create Free Account
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-600">
          <p>&copy; 2024 LandCheck. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}