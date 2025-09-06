import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Badge } from '../ui/badge'
import { Plus, Search, Edit, Trash2, FolderOpen, Folder } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table'
import { Label } from '../ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'

interface Account {
  id: string
  code: string
  name: string
  type: 'asset' | 'liability' | 'equity' | 'revenue' | 'expense'
  parent?: string
  balance: number
  isActive: boolean
}

const mockAccounts: Account[] = [
  { id: '1', code: '1000', name: 'الأصول', type: 'asset', balance: 0, isActive: true },
  { id: '2', code: '1100', name: 'الأصول المتداولة', type: 'asset', parent: '1000', balance: 0, isActive: true },
  { id: '3', code: '1110', name: 'النقد في الصندوق', type: 'asset', parent: '1100', balance: 50000, isActive: true },
  { id: '4', code: '1120', name: 'البنوك', type: 'asset', parent: '1100', balance: 180000, isActive: true },
  { id: '5', code: '1130', name: 'العملاء', type: 'asset', parent: '1100', balance: 95000, isActive: true },
  { id: '6', code: '2000', name: 'الخصوم', type: 'liability', balance: 0, isActive: true },
  { id: '7', code: '2100', name: 'الخصوم المتداولة', type: 'liability', parent: '2000', balance: 0, isActive: true },
  { id: '8', code: '2110', name: 'الموردون', type: 'liability', parent: '2100', balance: 45000, isActive: true },
  { id: '9', code: '4000', name: 'الإيرادات', type: 'revenue', balance: 0, isActive: true },
  { id: '10', code: '4100', name: 'إيرادات المبيعات', type: 'revenue', parent: '4000', balance: 328000, isActive: true },
]

export function Accounts() {
  const [accounts] = useState<Account[]>(mockAccounts)
  const [searchTerm, setSearchTerm] = useState('')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  console.log('Accounts component rendering')

  const getAccountTypeLabel = (type: string) => {
    const types = {
      asset: 'أصول',
      liability: 'خصوم',
      equity: 'حقوق الملكية',
      revenue: 'إيرادات',
      expense: 'مصروفات'
    }
    return types[type as keyof typeof types] || type
  }

  const getAccountTypeColor = (type: string) => {
    const colors = {
      asset: 'bg-blue-100 text-blue-800',
      liability: 'bg-red-100 text-red-800',
      equity: 'bg-purple-100 text-purple-800',
      revenue: 'bg-green-100 text-green-800',
      expense: 'bg-orange-100 text-orange-800'
    }
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  const filteredAccounts = accounts.filter(account =>
    account.name.includes(searchTerm) || account.code.includes(searchTerm)
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">دليل الحسابات</h1>
          <p className="text-muted-foreground">إدارة وتنظيم الحسابات المحاسبية</p>
        </div>

        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              إضافة حساب جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>إضافة حساب جديد</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="code">رقم الحساب</Label>
                <Input id="code" placeholder="مثال: 1140" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">اسم الحساب</Label>
                <Input id="name" placeholder="مثال: المخزون" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">نوع الحساب</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر نوع الحساب" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="asset">أصول</SelectItem>
                    <SelectItem value="liability">خصوم</SelectItem>
                    <SelectItem value="equity">حقوق الملكية</SelectItem>
                    <SelectItem value="revenue">إيرادات</SelectItem>
                    <SelectItem value="expense">مصروفات</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="parent">الحساب الرئيسي (اختياري)</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر الحساب الرئيسي" />
                  </SelectTrigger>
                  <SelectContent>
                    {accounts.map(account => (
                      <SelectItem key={account.id} value={account.id}>
                        {account.code} - {account.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2">
                <Button className="flex-1">حفظ</Button>
                <Button variant="outline" className="flex-1" onClick={() => setIsAddDialogOpen(false)}>
                  إلغاء
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="البحث في الحسابات..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>رقم الحساب</TableHead>
                <TableHead>اسم الحساب</TableHead>
                <TableHead>النوع</TableHead>
                <TableHead className="text-center">الرصيد</TableHead>
                <TableHead>الحالة</TableHead>
                <TableHead className="text-center">الإجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAccounts.map((account) => (
                <TableRow key={account.id}>
                  <TableCell className="font-mono font-medium">
                    <div className="flex items-center gap-2">
                      {account.parent ? <FolderOpen className="w-4 h-4 text-muted-foreground" /> : <Folder className="w-4 h-4 text-primary" />}
                      {account.code}
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={account.parent ? 'mr-6' : 'font-medium'}>
                      {account.name}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge className={getAccountTypeColor(account.type)}>
                      {getAccountTypeLabel(account.type)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center font-mono">
                    {account.balance.toLocaleString('ar-SA')} ر.س
                  </TableCell>
                  <TableCell>
                    <Badge variant={account.isActive ? "default" : "secondary"}>
                      {account.isActive ? 'نشط' : 'غير نشط'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}