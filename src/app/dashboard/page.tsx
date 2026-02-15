"use client";

import { useState, useMemo } from "react";
import sampleTickets from "@/data/sample-tickets.json";
import DashboardUI, { type DashboardStats } from "@/components/stitch/DashboardUI";
import { type Ticket } from "@/types/ticket";

export default function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  // Derive stats
  const stats = useMemo(() => {
    const total = sampleTickets.length;
    const highPriority = sampleTickets.filter(t => t.priority === "High" || t.priority === "Critical").length;
    const mediumPriority = sampleTickets.filter(t => t.priority === "Medium").length;
    const lowPriority = sampleTickets.filter(t => t.priority === "Low").length;

    return { total, highPriority, mediumPriority, lowPriority };
  }, []);

  // Filter tickets
  const filteredTickets = useMemo(() => {
    return sampleTickets.filter((ticket: any) => {
      const matchesSearch = 
        ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.user_name.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = categoryFilter === "all" || ticket.category === categoryFilter;
      const matchesPriority = priorityFilter === "all" || ticket.priority === priorityFilter;

      return matchesSearch && matchesCategory && matchesPriority;
    });
  }, [searchTerm, categoryFilter, priorityFilter]);

  return (
    <DashboardUI 
      stats={stats}
      tickets={filteredTickets as Ticket[]}
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      categoryFilter={categoryFilter}
      onCategoryFilterChange={setCategoryFilter}
      priorityFilter={priorityFilter}
      onPriorityFilterChange={setPriorityFilter}
    />
  );
}
