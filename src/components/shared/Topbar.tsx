import { Avatar, AvatarFallback } from "../ui/avatar"
import { Badge } from "../ui/badge"


export function TopBar() {
    return (
      <header className="flex h-14 items-center justify-end border-b bg-background px-6">
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="text-xs">
            May 2026
          </Badge>
          <Avatar className="h-8 w-8">
            <AvatarFallback className="text-xs">AS</AvatarFallback>
          </Avatar>
        </div>
      </header>
    )
  }

export default TopBar