import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { DashboardStats } from "@/components/dashboard-stats";
import { RecentScansTable } from "@/components/recent-scans-table";

export default function DashboardPage() {
  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0 mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <div className="flex items-center space-x-2">
          <Button asChild>
            <Link href="/scan">
              <PlusCircle className="mr-2 h-4 w-4" />
              Scan New Sheet
            </Link>          
          </Button>
        </div>
      </div>
      <DashboardStats />
      <RecentScansTable />
    </div>
  );
}
