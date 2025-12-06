import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { recentScans } from "@/lib/data";

export function RecentScansTable() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Recent Scans</CardTitle>
                <CardDescription>An overview of the most recently graded OMR sheets.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Student</TableHead>
                            <TableHead>Test Name</TableHead>
                            <TableHead className="text-center">Status</TableHead>
                            <TableHead className="text-right">Score</TableHead>
                            <TableHead className="text-right">Date</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {recentScans.map((scan) => (
                            <TableRow key={scan.id}>
                                <TableCell className="font-medium">{scan.studentName}</TableCell>
                                <TableCell>{scan.testName}</TableCell>
                                <TableCell className="text-center">
                                    <Badge variant={scan.status === 'Graded' ? 'secondary' : 'outline'}>{scan.status}</Badge>
                                </TableCell>
                                <TableCell className="text-right font-medium">{scan.score}</TableCell>
                                <TableCell className="text-right text-muted-foreground">{scan.date}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
