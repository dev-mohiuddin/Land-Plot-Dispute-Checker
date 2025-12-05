'use client';

import { useParams } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Download,
  Share2,
  ArrowLeft,
  MapPin,
  User,
  FileText,
  AlertTriangle,
  CheckCircle,
  Calendar,
  DollarSign,
} from 'lucide-react';
import Link from 'next/link';

export default function ReportDetailPage() {
  const params = useParams();
  const reportId = params.id;

  // TODO: Fetch actual report data based on ID
  const report = {
    id: reportId,
    landId: 'BD-DHA-2024-001',
    location: 'Dhaka, Bangladesh',
    generatedDate: '2024-12-01',
    status: 'verified',
    owner: 'Ahmed Hassan',
    area: '1000 sqm',
    address: '123 Main Street, Dhaka 1200',
    mutationNumber: 'MN-2024-001',
    plotNumber: 'PN-001',
    documentDate: '2020-06-15',
    estimatedValue: '$50,000',
    disputes: 0,
    ownership: {
      type: 'Individual',
      percentage: 100,
    },
    risks: [
      {
        level: 'low',
        description: 'No active disputes recorded',
      },
      {
        level: 'low',
        description: 'Document verified with government',
      },
      {
        level: 'none',
        description: 'No pending legal cases',
      },
    ],
  };

  const getRiskColor = (level) => {
    switch (level) {
      case 'high':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'medium':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'low':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'none':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/report">
          <Button variant="ghost" className="text-gray-600">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Reports
          </Button>
        </Link>
      </div>

      {/* Report Status */}
      <Card className="p-8 border border-gray-200 bg-linear-to-br from-indigo-50 to-blue-50">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{report.landId}</h1>
            <div className="flex items-center gap-2 text-gray-600 mb-4">
              <MapPin className="w-4 h-4" />
              <span>{report.location}</span>
            </div>
            <div
              className={`w-fit px-4 py-2 rounded-full text-sm font-semibold ${
                report.status === 'verified'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {report.status === 'verified' ? 'Verified - Safe' : 'Disputed - Caution'}
            </div>
          </div>
          <div className="flex gap-2">
            <Button className="bg-indigo-600 hover:bg-indigo-700">
              <Download className="w-4 h-4 mr-2" />
              Download PDF
            </Button>
            <Button variant="outline">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      </Card>

      {/* Basic Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 border border-gray-200">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Property Information</h2>
          <div className="space-y-4">
            <div className="flex justify-between pb-4 border-b border-gray-200">
              <span className="text-gray-600 text-sm">Property Area</span>
              <span className="font-semibold text-gray-900">{report.area}</span>
            </div>
            <div className="flex justify-between pb-4 border-b border-gray-200">
              <span className="text-gray-600 text-sm">Plot Number</span>
              <span className="font-semibold text-gray-900">{report.plotNumber}</span>
            </div>
            <div className="flex justify-between pb-4 border-b border-gray-200">
              <span className="text-gray-600 text-sm">Mutation Number</span>
              <span className="font-semibold text-gray-900">{report.mutationNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 text-sm">Estimated Value</span>
              <span className="font-semibold text-gray-900">{report.estimatedValue}</span>
            </div>
          </div>
        </Card>

        <Card className="p-6 border border-gray-200">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Owner Information</h2>
          <div className="space-y-4">
            <div className="flex justify-between pb-4 border-b border-gray-200">
              <span className="text-gray-600 text-sm">Owner Name</span>
              <span className="font-semibold text-gray-900">{report.owner}</span>
            </div>
            <div className="flex justify-between pb-4 border-b border-gray-200">
              <span className="text-gray-600 text-sm">Ownership Type</span>
              <span className="font-semibold text-gray-900">{report.ownership.type}</span>
            </div>
            <div className="flex justify-between pb-4 border-b border-gray-200">
              <span className="text-gray-600 text-sm">Ownership %</span>
              <span className="font-semibold text-gray-900">{report.ownership.percentage}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 text-sm">Document Date</span>
              <span className="font-semibold text-gray-900">
                {new Date(report.documentDate).toLocaleDateString()}
              </span>
            </div>
          </div>
        </Card>
      </div>

      {/* Address */}
      <Card className="p-6 border border-gray-200">
        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-indigo-600" />
          Property Address
        </h2>
        <p className="text-gray-900 font-medium">{report.address}</p>
      </Card>

      {/* Risk Assessment */}
      <Card className="p-6 border border-gray-200">
        <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-indigo-600" />
          Risk Assessment
        </h2>
        <div className="space-y-3">
          {report.risks.map((risk, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border ${getRiskColor(risk.level)}`}
            >
              <p className="font-medium">{risk.description}</p>
              <p className="text-xs mt-1 opacity-75 capitalize">Risk Level: {risk.level || 'None'}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Disputes */}
      <Card className="p-6 border border-gray-200">
        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          {report.disputes === 0 ? (
            <CheckCircle className="w-5 h-5 text-green-600" />
          ) : (
            <AlertTriangle className="w-5 h-5 text-red-600" />
          )}
          Disputes & Legal Cases
        </h2>
        {report.disputes === 0 ? (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-700 font-medium">No active disputes or legal cases found</p>
          </div>
        ) : (
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <div key={i} className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="font-medium text-red-700">Dispute Case #{i}</p>
                <p className="text-sm text-red-600 mt-2">Details of dispute case</p>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Footer Actions */}
      <div className="flex gap-4 justify-center py-6">
        <Button className="bg-indigo-600 hover:bg-indigo-700">
          <Download className="w-4 h-4 mr-2" />
          Download Full Report
        </Button>
        <Button variant="outline">
          <Share2 className="w-4 h-4 mr-2" />
          Share Report
        </Button>
      </div>
    </div>
  );
}