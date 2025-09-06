import React from 'react'
import { Button } from '../ui/button'
import { cn } from '../../lib/utils'
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  BarChart3, 
  Settings,
  UserCheck,
  Truck,
  Package,
  Receipt,
  ChevronLeft,
  Building2,
  TrendingUp
} from 'lucide-react'
import type { Page } from '../../App'

interface SidebarProps {
  currentPage: Page
  onPageChange: (page: Page) => void
  isOpen: boolean
  onToggle: () => void
}

const menuItems = [
  { id: 'dashboard', label: 'لوحة التحكم', icon: LayoutDashboard, color: 'text-blue-400' },
  { id: 'accounts', label: 'دليل الحسابات', icon: Building2, color: 'text-purple-400' },
  { id: 'transactions', label: 'القيود اليومية', icon: Receipt, color: 'text-green-400' },
  { id: 'invoices', label: 'الفواتير', icon: FileText, color: 'text-orange-400' },
  { id: 'customers', label: 'العملاء', icon: Users, color: 'text-cyan-400' },
  { id: 'suppliers', label: 'الموردون', icon: Truck, color: 'text-indigo-400' },
  { id: 'inventory', label: 'المخزون', icon: Package, color: 'text-pink-400' },
  { id: 'reports', label: 'التقارير', icon: BarChart3, color: 'text-emerald-400' },
  { id: 'settings', label: 'الإعدادات', icon: Settings, color: 'text-gray-400' },
]

export function Sidebar({ currentPage, onPageChange, isOpen, onToggle }: SidebarProps) {
  console.log('Sidebar rendering, current page:', currentPage, 'isOpen:', isOpen)

  return (
    <div className={cn(
      "bg-sidebar border-l border-sidebar-border transition-all duration-300 flex flex-col shadow-strong",
      isOpen ? "w-72" : "w-20"
    )}>
      {/* Header */}
      <div className="p-6 border-b border-sidebar-border bg-gradient-to-r from-primary to-primary/90">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          {isOpen && (
            <div className="text-white">
              <h1 className="text-xl font-bold">نظام المحاسبة</h1>
              <p className="text-sm text-white/80">الإصدار الاحترافي</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.id
          
          return (
            <Button
              key={item.id}
              variant="ghost"
              className={cn(
                "w-full justify-start gap-4 text-right h-14 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-primary text-white shadow-medium hover:bg-primary/90" 
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-white hover:shadow-soft"
              )}
              onClick={() => {
                console.log('Menu item clicked:', item.id)
                onPageChange(item.id as Page)
              }}
            >
              <Icon className={cn(
                "w-6 h-6 transition-colors",
                isActive ? "text-white" : item.color
              )} />
              {isOpen && (
                <div className="flex-1 flex items-center justify-between">
                  <span className="font-medium">{item.label}</span>
                  {isActive && <ChevronLeft className="w-4 h-4" />}
                </div>
              )}
            </Button>
          )
        })}
      </nav>

      {/* Footer */}
      {isOpen && (
        <div className="p-4 border-t border-sidebar-border bg-sidebar-accent/30">
          <div className="text-xs text-sidebar-foreground/70 text-center space-y-1">
            <p className="font-medium">© 2025 نظام المحاسبة الشامل</p>
            <p>الإصدار 2.1.0</p>
          </div>
        </div>
      )}
    </div>
  )
}