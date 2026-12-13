import { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

export const AdminSection = ({
  title,
  description,
  action,
  loading,
  children,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  loading?: boolean;
  children: ReactNode;
}) => (
  <Card className="border-border">
    <CardHeader className="flex flex-wrap flex-row items-start justify-between gap-4">
      <div>
        <CardTitle className="font-serif text-xl text-navy-dark">{title}</CardTitle>
        {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
      </div>
      {action}
    </CardHeader>
    <CardContent>
      {loading ? (
        <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 animate-spin text-accent" /></div>
      ) : (
        children
      )}
    </CardContent>
  </Card>
);
