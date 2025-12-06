import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScanLine, CheckCircle, Users, FileArchive } from "lucide-react";

export function DashboardStats() {
    const stats = [
        { title: "Total Scans Today", value: "82", icon: ScanLine },
        { title: "Avg. Score", value: "85%", icon: CheckCircle },
        { title: "Active Students", value: "350", icon: Users },
        { title: "Tests Configured", value: "42", icon: FileArchive },
    ];
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            {stats.map((stat, index) => (
                <Card key={index}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                        <stat.icon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <p className="text-xs text-muted-foreground">+2.1% from last month</p>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
