import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Badge } from '../ui/badge'
import { Plus, Search, Edit, Trash2, Calendar, Receipt } from 'lucide-react'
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
import { Textarea } from '../ui/textarea'

interface Transaction {
  id: string
  date: string
  reference: string
  description: string
  debitAccount: string
  creditAccount: string
  amount: number
  status: 'pending' | 'approved' | 'rejected'
}

const mockTransactions: Transaction[] = [
  {
    id: '1',
    date: '2025-01-15',
    reference: 'JE-001',
    description: 'بيع بضاعة نقداً',
    debitAccount: '1110 - النقد في الصندوق',
    creditAccount: '4100 - إيرادات المبيعات',
    amount: 15000,
    status: 'approved'
  },
  {
    id: '2',
    date: '2025-01-14',
    reference: 'JE-002',
    description: 'شراء مواد خام',
    debitAccount: '1130 - المخزون',
    creditAccount: '2110 - الموردون',
    amount: 8500,
    status: 'approved'
  },
  {
    id: '3',
    date: '2025-01-13',
    reference: 'JE-003',
    description: 'دفع إيجار المكتب',
    debitAccount: '5200 - مصروف الإيجار',
    creditAccount: '1120 - البنوك',
    amount: 12000,
    status: 'pending'
  }
]

export function Transactions() {
  const [transactions] = useState<Transaction[]>(mockTransactions)
  const [searchTerm, setSearchTerm] = useState('')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  console.log('Transactions component rendering')

  const getStatusLabel = (status: string) => {
    const statuses = {
      pending: 'في الانتظار',
      approved: 'معتمد',
      rejected: 'مرفوض'
    }
    return statuses[status as keyof typeof statuses] || status
  }

  const getStatusColor = (status: string) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800'
    }
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  const filteredTransactions = transactions.filter(transaction =>
    transaction.description.includes(searchTerm) || 
    transaction.reference.includes(searchTerm)
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">القيود اليومية</h1>
          <p className="text-muted-foreground">إدارة القيود المحاسبية والمعاملات المالية</p>
        </div>

        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              قيد جديد
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>إضافة قيد محاسبي جديد</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">التاريخ</Label>
                  <Input id="date" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reference">المرجع</Label>
                  <Input id="reference" placeholder="JE-004" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">البيان</Label>
                <Textarea id="description" placeholder="وصف المعاملة..." />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>الحساب المدين</Label>
                  <Input placeholder="اختر الحساب المدين" />
                </div>
                <div className="space-y-2">
                  <Label>الحساب الدائن</Label>
                  <Input placeholder="اختر الحساب الدائن" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount">المبلغ</Label>
                <Input id="amount" type="number" placeholder="0.00" />
              </div>

              <div className="flex gap-2">
                <Button className="flex-1">حفظ القيد</Button>
                <Button variant="outline" className="flex-1" onClick={() => setIsAddDialogOpen(false)}>
                  إلغاء
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي القيود اليوم</CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              +3 من الأمس
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">في الانتظار</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">
              يحتاج اعتماد
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي المبالغ</CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">35,500 ر.س</div>
            <p className="text-xs text-muted-foreground">
              لهذا اليوم
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="البحث في القيود..."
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
                <TableHead>المرجع</TableHead>
                <TableHead>التاريخ</TableHead>
                <TableHead>البيان</TableHead>
                <TableHead>الحساب المدين</TableHead>
                <TableHead>الحساب الدائن</TableHead>
                <TableHead className="text-center">المبلغ</TableHead>
                <TableHead>الحالة</TableHead>
                <TableHead className="text-center">الإجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTransactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-mono font-medium">
                    {transaction.reference}
                  </TableCell>
                  <TableCell>{new Date(transaction.date).toLocaleDateString('ar-SA')}</TableCell>
                  <TableCell>{transaction.description}</TableCell>
                  <TableCell className="text-sm">{transaction.debitAccount}</TableCell>
                  <TableCell className="text-sm">{transaction.creditAccount}</TableCell>
                  <TableCell className="text-center font-mono">
                    {transaction.amount.toLocaleString('ar-SA')} ر.س
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(transaction.status)}>
                      {getStatusLabel(transaction.status)}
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