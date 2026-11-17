"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { format } from "date-fns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { LogOut, Search } from "lucide-react";

type Inquiry = {
  id: string;
  created_at: string;
  name: string;
  organisation: string | null;
  phone: string;
  service_needed: string | null;
  message: string;
  status: "new" | "contacted" | "closed";
};

export default function AdminDashboard() {
  const router = useRouter();
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const checkAuthAndFetch = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.replace("/admin");
        return;
      }
      fetchInquiries();
    };
    checkAuthAndFetch();
  }, [router]);

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("inquiries")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setInquiries(data || []);
    } catch (error: any) {
      toast.error("Failed to load inquiries: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from("inquiries")
        .update({ status: newStatus })
        .eq("id", id);

      if (error) throw error;
      
      setInquiries((prev) =>
        prev.map((inq) => (inq.id === id ? { ...inq, status: newStatus as any } : inq))
      );
      toast.success("Status updated successfully");
    } catch (error: any) {
      toast.error("Failed to update status: " + error.message);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace("/admin");
  };

  const filteredInquiries = inquiries.filter((inq) => {
    const term = search.toLowerCase();
    return (
      inq.name.toLowerCase().includes(term) ||
      (inq.organisation && inq.organisation.toLowerCase().includes(term))
    );
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "new":
        return <Badge className="bg-blue-500 hover:bg-blue-600">New</Badge>;
      case "contacted":
        return <Badge className="bg-amber-500 hover:bg-amber-600">Contacted</Badge>;
      case "closed":
        return <Badge className="bg-emerald-500 hover:bg-emerald-600">Closed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <p className="text-xl" style={{ fontFamily: "var(--font-inter)" }}>Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream p-6 md:p-12" style={{ fontFamily: "var(--font-inter)" }}>
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-xl shadow-sm border border-black/5">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Inquiries Dashboard</h1>
            <p className="text-sm text-slate-500 mt-1">Manage all contact requests and orders</p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="flex items-center gap-2">
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-black/5">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              type="text"
              placeholder="Search by name or organisation..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm border border-black/5 overflow-hidden">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead className="w-[120px]">Date</TableHead>
                <TableHead>Contact Info</TableHead>
                <TableHead>Requirement</TableHead>
                <TableHead className="w-[300px]">Message</TableHead>
                <TableHead className="w-[120px]">Status</TableHead>
                <TableHead className="w-[140px]">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInquiries.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-slate-500">
                    No inquiries found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredInquiries.map((inq) => (
                  <TableRow key={inq.id} className="hover:bg-slate-50/50">
                    <TableCell className="text-sm text-slate-600 align-top">
                      {format(new Date(inq.created_at), "MMM d, yyyy")}
                    </TableCell>
                    <TableCell className="align-top">
                      <div className="font-medium text-slate-900">{inq.name}</div>
                      {inq.organisation && (
                        <div className="text-xs text-slate-500 mt-1">{inq.organisation}</div>
                      )}
                      <div className="text-xs text-slate-500 mt-1">{inq.phone}</div>
                    </TableCell>
                    <TableCell className="align-top text-sm text-slate-600">
                      {inq.service_needed || "—"}
                    </TableCell>
                    <TableCell className="align-top">
                      <div className="text-sm text-slate-600 line-clamp-3" title={inq.message}>
                        {inq.message}
                      </div>
                    </TableCell>
                    <TableCell className="align-top">
                      {getStatusBadge(inq.status)}
                    </TableCell>
                    <TableCell className="align-top">
                      <Select
                        defaultValue={inq.status}
                        onValueChange={(val) => {
                          if (val) handleStatusChange(inq.id, val);
                        }}
                      >
                        <SelectTrigger className="w-[120px] h-8 text-xs">
                          <SelectValue placeholder="Update Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="new">New</SelectItem>
                          <SelectItem value="contacted">Contacted</SelectItem>
                          <SelectItem value="closed">Closed</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
        
      </div>
    </div>
  );
}
