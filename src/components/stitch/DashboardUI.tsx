import Link from "next/link";
import TicketTableUI from "./TicketTableUI";
import { 
  ArrowLeft,
  Filter, 
  Search, 
  Ticket as TicketIcon,
  AlertCircle,
  HelpCircle,
  CheckCircle2
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

// Types
import { type Ticket } from "@/types/ticket";

export interface DashboardStats {
  total: number;
  highPriority: number;
  mediumPriority: number;
  lowPriority: number;
}

export interface DashboardUIProps {
  stats: DashboardStats;
  tickets: Ticket[];
  searchTerm: string;
  onSearchChange: (term: string) => void;
  categoryFilter: string;
  onCategoryFilterChange: (category: string) => void;
  priorityFilter: string;
  onPriorityFilterChange: (priority: string) => void;
}

export default function DashboardUI({
  stats,
  tickets,
  searchTerm,
  onSearchChange,
  categoryFilter,
  onCategoryFilterChange,
  priorityFilter,
  onPriorityFilterChange
}: DashboardUIProps) {
  return (
    <div className="min-h-screen bg-[#F9FAFB] p-8 font-sans">
      <div className="max-w-[1600px] mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
             <Link href="/" className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500">
                <ArrowLeft className="w-6 h-6" />
             </Link>
             <h1 className="text-[32px] font-bold text-gray-900">Dashboard</h1>
          </div>
          <div className="flex gap-2">
             <Button variant="outline" size="icon" className="rounded-full w-10 h-10 border-gray-200">
                <Search className="w-5 h-5 text-gray-500" />
             </Button>
             <Button variant="outline" size="icon" className="rounded-full w-10 h-10 border-gray-200">
                <Filter className="w-5 h-5 text-gray-500" />
             </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Total Tickets */}
          <Card className="shadow-sm border-0 border-l-4 border-l-[#7C3AED] rounded-r-xl overflow-hidden hover:shadow-md transition-shadow">
            <CardContent className="p-6 relative">
               <div className="text-[48px] font-bold text-[#7C3AED] leading-none mb-2">{stats.total}</div>
               <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Tickets</div>
               <TicketIcon className="absolute top-6 right-6 w-6 h-6 text-gray-300" />
            </CardContent>
          </Card>

          {/* Card 2: High Priority */}
          <Card className="shadow-sm border-0 border-l-4 border-l-[#EF4444] rounded-r-xl overflow-hidden hover:shadow-md transition-shadow">
            <CardContent className="p-6 relative">
               <div className="text-[48px] font-bold text-[#EF4444] leading-none mb-2">{stats.highPriority}</div>
               <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">High Priority</div>
               <AlertCircle className="absolute top-6 right-6 w-6 h-6 text-gray-300" />
            </CardContent>
          </Card>

          {/* Card 3: Medium Priority */}
          <Card className="shadow-sm border-0 border-l-4 border-l-[#EAB308] rounded-r-xl overflow-hidden hover:shadow-md transition-shadow">
            <CardContent className="p-6 relative">
               <div className="text-[48px] font-bold text-[#EAB308] leading-none mb-2">{stats.mediumPriority}</div>
               <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">Medium Priority</div>
               <HelpCircle className="absolute top-6 right-6 w-6 h-6 text-gray-300" />
            </CardContent>
          </Card>

          {/* Card 4: Low Priority */}
          <Card className="shadow-sm border-0 border-l-4 border-l-[#22C55E] rounded-r-xl overflow-hidden hover:shadow-md transition-shadow">
            <CardContent className="p-6 relative">
               <div className="text-[48px] font-bold text-[#22C55E] leading-none mb-2">{stats.lowPriority}</div>
               <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">Low Priority</div>
               <CheckCircle2 className="absolute top-6 right-6 w-6 h-6 text-gray-300" />
            </CardContent>
          </Card>

        </div>

        {/* Filters Bar & Table Container */}
        <div className="space-y-6">
           
           {/* Filters Bar */}
           <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1 max-w-xl">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                 <Input 
                    placeholder="Search by title, ID, or user..." 
                    className="pl-10 h-12 bg-white border-gray-200 rounded-lg shadow-sm focus:ring-purple-500 focus:border-purple-500 text-base"
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                 />
              </div>
              <div className="flex gap-4 w-full md:w-auto">
                 <Select 
                    value={categoryFilter} 
                    onChange={(e) => onCategoryFilterChange(e.target.value)}
                    className="h-12 w-[200px] bg-white border-gray-200 rounded-lg shadow-sm text-base"
                 >
                    <option value="all">Category: All</option>
                    <option value="Network">Network</option>
                    <option value="Security">Security</option>
                    <option value="Hardware">Hardware</option>
                    <option value="Application">Application</option>
                 </Select>
                 <Select 
                    value={priorityFilter} 
                    onChange={(e) => onPriorityFilterChange(e.target.value)}
                    className="h-12 w-[200px] bg-white border-gray-200 rounded-lg shadow-sm text-base"
                 >
                    <option value="all">Priority: All</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                 </Select>
              </div>
           </div>

           {/* Table */}
           <TicketTableUI tickets={tickets} />
        </div>
      </div>
    </div>
  );
}
