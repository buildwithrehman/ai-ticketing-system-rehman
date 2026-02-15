import { 
  Ticket as TicketIcon, 
  MoreHorizontal 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatDate, getPriorityColor } from "@/lib/utils";
import { type Ticket } from "@/types/ticket";

export interface TicketTableUIProps {
  tickets: Ticket[];
}

// Helper to get category badge color
const getCategoryColor = (category: string | undefined) => {
  switch (category?.toLowerCase()) {
    case 'network': return 'bg-blue-100 text-blue-700';
    case 'security': return 'bg-red-100 text-red-700';
    case 'hardware': return 'bg-orange-100 text-orange-700';
    case 'application': return 'bg-purple-100 text-purple-700';
    case 'infrastructure': return 'bg-gray-100 text-gray-700';
    default: return 'bg-gray-100 text-gray-700';
  }
};

export default function TicketTableUI({ tickets }: TicketTableUIProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 font-medium text-gray-500 w-[120px]">Ticket ID</th>
                <th className="px-6 py-3 font-medium text-gray-500">Title</th>
                <th className="px-6 py-3 font-medium text-gray-500 w-[140px]">Category</th>
                <th className="px-6 py-3 font-medium text-gray-500 w-[120px]">Priority</th>
                <th className="px-6 py-3 font-medium text-gray-500 w-[160px]">Resolver</th>
                <th className="px-6 py-3 font-medium text-gray-500 w-[140px]">Date</th>
                <th className="px-6 py-3 font-medium text-gray-500 w-[60px]"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {tickets.length > 0 ? (
                tickets.map((ticket) => (
                  <tr key={ticket.id} className="hover:bg-gray-50 transition-colors h-[48px] group">
                    <td className="px-6 py-3 font-medium text-gray-900 whitespace-nowrap">
                      {ticket.id}
                    </td>
                    <td className="px-6 py-3 text-gray-900 font-medium">
                      <div className="truncate max-w-[300px]" title={ticket.title}>
                        {ticket.title}
                      </div>
                    </td>
                    <td className="px-6 py-3">
                      <span className={cn(
                        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
                        getCategoryColor(ticket.category)
                      )}>
                        {ticket.category || "Unclassified"}
                      </span>
                    </td>
                    <td className="px-6 py-3">
                      <span className={cn(
                        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
                        getPriorityColor(ticket.priority || "Normal")
                      )}>
                        {ticket.priority || "Normal"}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-gray-500">
                      {/* Placeholder for Resolver */}
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-500">
                          AI
                        </div>
                        <span className="text-sm">AI Agent</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 text-gray-500 whitespace-nowrap">
                      {new Date(ticket.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-3 text-right">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 text-gray-400 hover:text-gray-600">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Open menu</span>
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                    <div className="flex flex-col items-center justify-center">
                      <TicketIcon className="h-8 w-8 text-gray-300 mb-2" />
                      <p>No tickets found</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
    </div>
  );
}
