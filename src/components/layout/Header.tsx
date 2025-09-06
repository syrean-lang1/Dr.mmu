import React from 'react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Menu, Search, Bell, User, LogOut, Settings } from 'lucide-react'
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { Badge } from '../ui/badge'

interface HeaderProps {
  onMenuClick: () => void
  sidebarOpen: boolean
}

export function Header({ onMenuClick, sidebarOpen }: HeaderProps) {
  console.log('Header rendering, sidebarOpen:', sidebarOpen)

  return (
    <header className="h-20 bg-white border-b border-border shadow-soft backdrop-blur-md">
      <div className="flex items-center justify-between h-full px-6">
        <div className="flex items-center gap-6">
          <Button
            variant="ghost"
            size="icon"
            onClick={onMenuClick}
            className="hover:bg-accent hover:text-accent-foreground rounded-xl w-12 h-12 transition-all duration-200"
          >
            <Menu className="w-6 h-6" />
          </Button>

          <div className="relative">
            <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="البحث في النظام..."
              className="w-80 h-12 pr-12 bg-muted/50 border-muted-foreground/20 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative hover:bg-accent rounded-xl w-12 h-12 transition-all duration-200"
          >
            <Bell className="w-5 h-5" />
            <Badge className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-destructive text-destructive-foreground text-xs flex items-center justify-center animate-pulse">
              5
            </Badge>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                className="flex items-center gap-3 hover:bg-accent rounded-xl h-12 px-4 transition-all duration-200"
              >
                <Avatar className="w-10 h-10 ring-2 ring-primary/20">
                  <AvatarImage src="/placeholder.svg" alt="المستخدم" />
                  <AvatarFallback className="bg-primary text-white font-bold">أح</AvatarFallback>
                </Avatar>
                <div className="text-right">
                  <p className="text-sm font-bold text-foreground">أحمد محمد السعدي</p>
                  <p className="text-xs text-muted-foreground">مدير الحسابات</p>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64 rounded-xl shadow-strong">
              <DropdownMenuLabel className="text-center py-4">
                <div className="space-y-1">
                  <p className="font-bold">أحمد محمد السعدي</p>
                  <p className="text-sm text-muted-foreground">ahmed@company.com</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex items-center gap-3 py-3 cursor-pointer hover:bg-accent rounded-lg mx-2">
                <User className="w-5 h-5 text-primary" />
                <span>الملف الشخصي</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center gap-3 py-3 cursor-pointer hover:bg-accent rounded-lg mx-2">
                <Settings className="w-5 h-5 text-primary" />
                <span>إعدادات الحساب</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex items-center gap-3 py-3 cursor-pointer hover:bg-destructive/10 text-destructive rounded-lg mx-2">
                <LogOut className="w-5 h-5" />
                <span>تسجيل الخروج</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}