'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Search as SearchIcon,
  MapPin,
  FileText,
  AlertTriangle,
  CheckCircle,
  Loader2,
} from 'lucide-react';

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsLoading(true);
    setHasSearched(true);
    
    try {
      // TODO: Implement actual search API call
      // For now, simulate results
      setTimeout(() => {
        setSearchResults([
          {
            id: 1,
            landId: 'BD-DHA-2024-001',
            location: 'Dhaka, Bangladesh',
            area: '1000 sqm',
            owner: 'Ahmed Hassan',
            status: 'verified',
            disputes: 0,
          },
          {
            id: 2,
            landId: 'BD-DHA-2024-002',
            location: 'Dhaka, Bangladesh',
            area: '1500 sqm',
            owner: 'Fatima Khan',
            status: 'disputed',
            disputes: 2,
          },
        ]);
        setIsLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Search error:', error);
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Search Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Search Land Records</h1>
        <p className="text-gray-600">Enter land ID, location, or property details to search</p>
      </div>

      {/* Search Form */}
      <Card className="p-6 border border-gray-200">
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="flex gap-4">
            <Input
              type="text"
              placeholder="Search by Land ID, location, owner name, or property details..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
              disabled={isLoading}
            />
            <Button
              type="submit"
              disabled={isLoading || !searchQuery.trim()}
              className="bg-indigo-600 hover:bg-indigo-700 w-40"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <SearchIcon className="w-4 h-4 mr-2" />
                  Search
                </>
              )}
            </Button>
          </div>
          <div className="flex gap-4 flex-wrap">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setSearchQuery('BD-DHA-2024-001')}
            >
              Example ID
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setSearchQuery('Dhaka')}
            >
              Search by Location
            </Button>
          </div>
        </form>
      </Card>

      {/* Results Section */}
      {hasSearched && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Search Results {searchResults.length > 0 && `(${searchResults.length})`}
          </h2>

          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mx-auto mb-4" />
                <p className="text-gray-600">Searching land records...</p>
              </div>
            </div>
          ) : searchResults.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {searchResults.map((result) => (
                <Card key={result.id} className="p-6 border border-gray-200 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{result.landId}</h3>
                      <div className="flex items-center gap-2 text-gray-600 mt-1">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{result.location}</span>
                      </div>
                    </div>
                    <div
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        result.status === 'verified'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {result.status === 'verified' ? 'Verified' : 'Disputed'}
                    </div>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600 text-sm">Area</span>
                      <span className="text-gray-900 font-medium">{result.area}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 text-sm">Owner</span>
                      <span className="text-gray-900 font-medium">{result.owner}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 text-sm">Disputes</span>
                      <div className="flex items-center gap-1">
                        {result.disputes === 0 ? (
                          <>
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-green-600 font-medium">None</span>
                          </>
                        ) : (
                          <>
                            <AlertTriangle className="w-4 h-4 text-red-600" />
                            <span className="text-red-600 font-medium">{result.disputes} case(s)</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <Button className="w-full bg-indigo-600 hover:bg-indigo-700">
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-12 bg-gray-50 border-0">
              <div className="text-center">
                <SearchIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No results found</h3>
                <p className="text-gray-600 mb-4">Try searching with different keywords or land ID</p>
              </div>
            </Card>
          )}
        </div>
      )}

      {/* Info Cards */}
      {!hasSearched && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 border border-gray-200">
            <SearchIcon className="w-8 h-8 text-indigo-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Search by Land ID</h3>
            <p className="text-sm text-gray-600">Enter the unique land identification number</p>
          </Card>
          <Card className="p-6 border border-gray-200">
            <MapPin className="w-8 h-8 text-indigo-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Search by Location</h3>
            <p className="text-sm text-gray-600">Search properties by district, area, or address</p>
          </Card>
          <Card className="p-6 border border-gray-200">
            <FileText className="w-8 h-8 text-indigo-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Get Full Report</h3>
            <p className="text-sm text-gray-600">Receive comprehensive risk and verification reports</p>
          </Card>
        </div>
      )}
    </div>
  );
}