import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { CheckCircle, Target, Users, Zap } from 'lucide-react';

export const metadata = {
  title: 'About - LandCheck',
  description: 'Learn about LandCheck, the Bangladesh land verification and dispute checking platform.',
};

export default function AboutPage() {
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
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          About LandCheck
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl">
          Empowering Bangladeshi citizens with transparent, reliable land ownership verification and dispute detection services.
        </p>
      </section>

      {/* Mission Section */}
      <section className="bg-indigo-50 border-y border-indigo-200 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We are committed to revolutionizing land record verification in Bangladesh by making it accessible, transparent, and reliable for every citizen.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Land disputes are a significant challenge in Bangladesh. Our platform leverages technology to verify ownership, detect legal disputes, and generate comprehensive risk reports.
              </p>
            </div>
            <Card className="p-8 border border-indigo-200 bg-white">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Target className="w-6 h-6 text-indigo-600" />
                  <p className="font-semibold text-gray-900">Accuracy First</p>
                </div>
                <p className="text-gray-600 text-sm">Verify data against official government databases</p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Values</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: CheckCircle,
              title: 'Transparency',
              description: 'Open and honest communication about land records and verification processes',
            },
            {
              icon: Users,
              title: 'Accessibility',
              description: 'Making land verification services available to all Bangladeshi citizens',
            },
            {
              icon: Zap,
              title: 'Efficiency',
              description: 'Fast, reliable, and secure verification without bureaucratic delays',
            },
          ].map((value, index) => {
            const Icon = value.icon;
            return (
              <Card key={index} className="p-8 border border-gray-200 hover:shadow-lg transition-shadow">
                <Icon className="w-8 h-8 text-indigo-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 border-y border-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Comprehensive Land Verification
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: 'Ownership Verification', desc: 'Verify actual land ownership against government records' },
              { title: 'Dispute Detection', desc: 'Identify any legal disputes or pending cases' },
              { title: 'Risk Assessment', desc: 'Comprehensive risk analysis for property investment' },
              { title: 'Report Generation', desc: 'Professional, downloadable verification reports' },
            ].map((feature, index) => (
              <div key={index} className="p-6 bg-white rounded-lg border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-7xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Ready to verify land records with confidence?
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Join thousands of Bangladeshi citizens who trust LandCheck for accurate land verification.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/register">
            <Button className="bg-indigo-600 hover:bg-indigo-700 h-12 px-8 text-lg">
              Get Started Free
            </Button>
          </Link>
          <Link href="/pricing">
            <Button variant="outline" className="h-12 px-8 text-lg">
              View Pricing
            </Button>
          </Link>
        </div>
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