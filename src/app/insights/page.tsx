"use client";

import Link from 'next/link';
import { ArrowLeft, TrendingUp, AlertTriangle, Copy, Ticket } from 'lucide-react';
import sampleTickets from '@/data/sample-tickets.json';

export default function Insights() {
  // Simulate classifications
  const classifyTicket = (title: string, description: string) => {
    const text = (title + ' ' + description).toLowerCase();
    if (text.includes('vpn') || text.includes('network') || text.includes('connection')) {
      return { category: 'Network', priority: 'High', sla_risk: true };
    }
    if (text.includes('phishing') || text.includes('security') || text.includes('suspicious')) {
      return { category: 'Security', priority: 'High', sla_risk: true };
    }
    if (text.includes('laptop') || text.includes('printer') || text.includes('monitor')) {
      return { category: 'Hardware', priority: 'Medium', sla_risk: false };
    }
    if (text.includes('outlook') || text.includes('teams') || text.includes('excel')) {
      return { category: 'Application', priority: 'Medium', sla_risk: false };
    }
    if (text.includes('server') || text.includes('database')) {
      return { category: 'Infrastructure', priority: 'High', sla_risk: true };
    }
    return { category: 'Other', priority: 'Low', sla_risk: false };
  };

  const classified = sampleTickets.map(t => ({
    ...t,
    ...classifyTicket(t.title, t.description)
  }));

  // Calculate metrics
  const totalTickets = classified.length;
  const highPriority = classified.filter(t => t.priority === 'High').length;
  const slaRisk = classified.filter(t => t.sla_risk).length;
  const slaRiskPercent = Math.round((slaRisk / totalTickets) * 100);

  // Category distribution
  const categoryCount: Record<string, number> = {};
  classified.forEach(t => {
    categoryCount[t.category] = (categoryCount[t.category] || 0) + 1;
  });

  // Detect duplicate clusters (simplified)
  const duplicateClusters = 3; // Simulated

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-8 px-4">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Insights Dashboard</h1>
          <p className="text-gray-600">AI-powered analytics and trends</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
            <div className="flex items-center justify-between mb-2">
              <Ticket className="w-8 h-8 text-purple-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{totalTickets}</div>
            <div className="text-sm text-gray-600">Total Tickets</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
            <div className="flex items-center justify-between mb-2">
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
            <div className="text-3xl font-bold text-red-600 mb-1">{highPriority}</div>
            <div className="text-sm text-gray-600">High Priority</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-8 h-8 text-orange-600" />
            </div>
            <div className="text-3xl font-bold text-orange-600 mb-1">{slaRiskPercent}%</div>
            <div className="text-sm text-gray-600">SLA Risk</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between mb-2">
              <Copy className="w-8 h-8 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-blue-600 mb-1">{duplicateClusters}</div>
            <div className="text-sm text-gray-600">Duplicate Clusters</div>
          </div>
        </div>

        {/* Category Distribution */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Category Distribution</h2>
          <div className="space-y-4">
            {Object.entries(categoryCount).map(([category, count]) => {
              const percentage = Math.round((count / totalTickets) * 100);
              return (
                <div key={category}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">{category}</span>
                    <span className="text-sm text-gray-600">{count} tickets ({percentage}%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-purple-600 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Issues */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Top Issues</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
              <div>
                <div className="font-medium text-gray-900">VPN Connection Issues</div>
                <div className="text-sm text-gray-600">Network category • High priority</div>
              </div>
              <div className="text-2xl font-bold text-red-600">5</div>
            </div>
            <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <div>
                <div className="font-medium text-gray-900">Application Crashes</div>
                <div className="text-sm text-gray-600">Application category • Medium priority</div>
              </div>
              <div className="text-2xl font-bold text-yellow-600">4</div>
            </div>
            <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg border border-orange-200">
              <div>
                <div className="font-medium text-gray-900">Hardware Failures</div>
                <div className="text-sm text-gray-600">Hardware category • Medium priority</div>
              </div>
              <div className="text-2xl font-bold text-orange-600">3</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
