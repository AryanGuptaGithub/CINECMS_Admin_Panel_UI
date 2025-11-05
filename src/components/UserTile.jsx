import { Card, CardContent } from "@/components/ui/card";
import initials from "../utils/initials";

export default function UserTile({ name, email }) {
  return (
    <Card className="rounded-xl border-white/10 bg-[#172033] hover:border-yellow-500/60 transition">
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-yellow-600/40 text-xs">
            {initials(name)}
          </div>
          <div>
            <div className="text-sm font-medium text-white/90">{name}</div>
            <div className="text-xs text-white/55">{email}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
