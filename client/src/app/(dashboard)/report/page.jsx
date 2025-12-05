'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  FileText,
  Download,
  Share2,
  Eye,
  Trash2,
  Calendar,
  AlertTriangle,
  CheckCircle,
  MapPin,
} from 'lucide-react';
import { useState } from 'react';

export default function ReportPage() {
  const [reports] = useState([
    {
      id: 1,
      landId: 'BD-DHA-2024-001',
      location: 'Dhaka, Bangladesh',
      generatedDate: '2024-12-01',
      status: 'verified',
      disputes: 0,
    },
    {
      id: 2,
      landId: 'BD-DHA-2024-002',
      location: 'Dhaka, Bangladesh',
      generatedDate: '2024-11-28',
      status: 'disputed',
      disputes: 2,
    },
    {
      id: 3,
      landId: 'BD-CTG-2024-001',
      location: 'Chittagong, Bangladesh',
      generatedDate: '2024-11-25',
      status: 'verified',
      disputes: 0,
    },
  ]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Land Reports</h1>
        <p className="text-gray-600">View and manage all your generated land verification reports</p>
      </div>

      {/* Reports Grid */}
      {reports.length > 0 ? (
        <div className="space-y-4">
          {reports.map((report) => (
            <Card
              key={report.id}
              className="p-6 border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-indigo-600" />
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{report.landId}</h3>
                      <div className="flex items-center gap-2 text-gray-600 mt-1">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{report.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      report.status === 'verified'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {report.status === 'verified' ? 'Verified' : 'Disputed'}
                  </div>
                  <span className="text-gray-500 text-xs px-2">
                    {new Date(report.generatedDate).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {report.disputes === 0 ? (
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-green-600 font-medium">No disputes found</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                      <span className="text-sm text-red-600 font-medium">
                        {report.disputes} dispute case(s)
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" className="text-gray-600 hover:text-indigo-600">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-gray-600 hover:text-indigo-600">
                    <Download className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-gray-600 hover:text-indigo-600">
                    <Share2 className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-gray-600 hover:text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-12 bg-gray-50 border-0">
          <div className="text-center">
            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No reports yet</h3>
            <p className="text-gray-600 mb-6">
              Start by searching for land records to generate your first report
            </p>
            <Button className="bg-indigo-600 hover:bg-indigo-700">
              Generate Report
            </Button>
          </div>
        </Card>
      )}

      {/* Report Statistics */}
      {reports.length > 0 && (
        <Card className="p-6 border border-gray-200 bg-gradient-to-br from-gray-50 to-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Report Summary</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-indigo-600">{reports.length}</p>
              <p className="text-sm text-gray-600 mt-1">Total Reports</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-green-600">
                {reports.filter((r) => r.status === 'verified').length}
              </p>
              <p className="text-sm text-gray-600 mt-1">Verified</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-red-600">
                {reports.filter((r) => r.status === 'disputed').length}
              </p>
              <p className="text-sm text-gray-600 mt-1">Disputed</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
