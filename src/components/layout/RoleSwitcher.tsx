import { ChevronDown, Shield, Users, ShoppingCart, Eye, FlaskConical } from 'lucide-react';
import { useAuth, ROLE_LABELS, ROLE_COLORS } from '@/contexts/AuthContext';
import { UserRole } from '@/types';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const ROLE_ICONS: Record<UserRole, React.ReactNode> = {
  admin: <Shield className="h-4 w-4" />,
  manager: <Users className="h-4 w-4" />,
  buyer: <ShoppingCart className="h-4 w-4" />,
  viewer: <Eye className="h-4 w-4" />,
};

export function RoleSwitcher() {
  const { user, switchRole } = useAuth();

  if (!user) return null;

  const roles: UserRole[] = ['admin', 'manager', 'buyer', 'viewer'];

  // return (
  //   <div className="fixed bottom-4 right-4 z-50">
  //     <DropdownMenu>
  //       <DropdownMenuTrigger asChild>
  //         <Button 
  //           variant="outline" 
  //           size="sm" 
  //           className="gap-2 border-dashed border-warning/50 bg-warning/10 text-warning-foreground shadow-lg hover:bg-warning/20"
  //         >
  //           <FlaskConical className="h-4 w-4 text-warning" />
  //           <span className="hidden sm:inline">Demo Mode</span>
  //           <Badge variant="secondary" className={cn('ml-1 text-xs', ROLE_COLORS[user.role])}>
  //             {ROLE_LABELS[user.role]}
  //           </Badge>
  //           <ChevronDown className="h-3 w-3 opacity-50" />
  //         </Button>
  //       </DropdownMenuTrigger>
  //       <DropdownMenuContent align="end" className="w-56 bg-popover">
  //         <DropdownMenuLabel className="font-normal">
  //           <div className="flex flex-col space-y-1">
  //             <p className="text-sm font-medium">{user.name}</p>
  //             <p className="text-xs text-muted-foreground">{user.email}</p>
  //           </div>
  //         </DropdownMenuLabel>
  //         <DropdownMenuSeparator />
  //         <DropdownMenuLabel className="text-xs text-muted-foreground">
  //           Switch Role (Demo Only)
  //         </DropdownMenuLabel>
  //         {roles.map((role) => (
  //           <DropdownMenuItem
  //             key={role}
  //             onClick={() => switchRole(role)}
  //             className={cn(
  //               'cursor-pointer',
  //               user.role === role && 'bg-accent'
  //             )}
  //           >
  //             <span className="mr-2">{ROLE_ICONS[role]}</span>
  //             <span className="flex-1">{ROLE_LABELS[role]}</span>
  //             {user.role === role && (
  //               <Badge variant="secondary" className="ml-2 text-xs">
  //                 Active
  //               </Badge>
  //             )}
  //           </DropdownMenuItem>
  //         ))}
  //       </DropdownMenuContent>
  //     </DropdownMenu>
  //   </div>
  // );
}