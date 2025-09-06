import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Badge } from '../ui/badge'
import { Plus, Search, Edit, Trash2, Package, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table'

interface InventoryItem {
  id: string
  code: string
  name: string
  category: string
  quantity: number
  minQuantity: number
  unitPrice: number
  totalValue: number
  lastUpdated: string
  status: 'in_stock' | 'low_stock' | 'out_of_stock'
}

const mockInventory: InventoryItem[] = [
  {
    id: '1',
    code: 'PRD-001',
    name: 'جهاز كمبيوتر محمول HP',
    category: 'أجهزة إلكترونية',
    quantity: 45,
    minQuantity: 10,
    unitPrice: 2500,
    totalValue: 112500,
    lastUpdated: '2025-01-15',
    status: 'in_stock'
  },
  {
    id: '2',
    code: 'PRD-002',
    name: 'طابعة ليزر كانون',
    category: 'أجهزة إلكترونية',
    quantity: 8,
    minQuantity: 15,
    unitPrice: 800,
    totalValue: 6400,
    lastUpdated: '2025-01-14',
    status: 'low_stock'
  },
  {
    id: '3',
    code: 'PRD-003',
    name: 'ورق طباعة A4',
    category: 'مواد مكتبية',
    quantity: 0,
    minQuantity: 50,
    unitPrice: 25,
    totalValue: 0,
    lastUpdated: '2025-01-13',
    status: 'out_of_stock'
  },
  {
    id: '4',
    code: 'PRD-004',
    name: 'شاشة سامسونج 24 بوصة',
    category: 'أجهزة إلكترونية',
    quantity: 32,
    minQuantity: 5,
    unitPrice: 450,
    totalValue: 14400,
    lastUpdated: '2025-01-15',
    status: 'in_stock'
  }
]

export function Inventory() {
  const [inventory] = useState<InventoryItem[]>(mockInventory)
  const [searchTerm, setSearchTerm] = useState('')

  console.log('Inventory component rendering')

  const getStatusLabel = (status: string) => {
    const statuses = {
      in_stock: 'متوفر',
      low_stock: 'كمية قليلة',
      out_of_stock: 'غير متوفر'
    }
    return statuses[status as keyof typeof statuses] || status
  }

  const getStatusColor = (status: string) => {
    const colors = {
      in_stock: 'bg-green-100 text-green-800',
      low_stock: 'bg-yellow-100 text-yellow-800',
      out_of_stock: 'bg-red-100 text-red-800'
    }
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  const filteredInventory = inventory.filter(item =>
    item.name.includes(searchTerm) || 
    item.code.includes(searchTerm) ||
    item.category.includes(searchTerm)
  )

  const totalValue = inventory.reduce((sum, item) => sum + item.totalValue, 0)
  const lowStockItems = inventory.filter(item => item.status === 'low_stock').length
  const outOfStockItems = inventory.filter(item => item.status === 'out_of_stock').length

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">المخزون</h1>
          <p className="text-muted-foreground">إدارة المخزون والمواد</p>
        </div>

        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          إضافة صنف جديد
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي الأصناف</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inventory.length}</div>
            <p className="text-xs text-muted-foreground">
              في المخزن
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">قيمة المخزون</CardTitle>
            <TrendingUp className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalValue.toLocaleString('ar-SA')} ر.س</div>
            <p className="text-xs text-success">
              +5.2% من الشهر الماضي
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">كمية قليلة</CardTitle>
            <AlertTriangle className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{lowStockItems}</div>
            <p className="text-xs text-warning">
              يحتاج إعادة طلب
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">غير متوفر</CardTitle>
            <TrendingDown className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{outOfStockItems}</div>
            <p className="text-xs text-destructive">
              نفد من المخزون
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
                placeholder="البحث في المخزون..."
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
                <TableHead>رمز الصنف</TableHead>
                <TableHead>اسم الصنف</TableHead>
                <TableHead>الفئة</TableHead>
                <TableHead className="text-center">الكمية المتوفرة</TableHead>
                <TableHead className="text-center">الحد الأدنى</TableHead>
                <TableHead className="text-center">سعر الوحدة</TableHead>
                <TableHead className="text-center">القيمة الإجمالية</TableHead>
                <TableHead>الحالة</TableHead>
                <TableHead>آخر تحديث</TableHead>
                <TableHead className="text-center">الإجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInventory.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-mono font-medium">{item.code}</TableCell>
                  <TableCell className="font-medium">{item.name}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{item.category}</TableCell>
                  <TableCell className="text-center font-mono">{item.quantity}</TableCell>
                  <TableCell className="text-center font-mono">{item.minQuantity}</TableCell>
                  <TableCell className="text-center font-mono">
                    {item.unitPrice.toLocaleString('ar-SA')} ر.س
                  </TableCell>
                  <TableCell className="text-center font-mono">
                    {item.totalValue.toLocaleString('ar-SA')} ر.س
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(item.status)}>
                      {getStatusLabel(item.status)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(item.lastUpdated).toLocaleDateString('ar-SA')}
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