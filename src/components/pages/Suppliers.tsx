import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Badge } from '../ui/badge'
import { Plus, Search, Edit, Trash2, Phone, Mail, Truck, Star } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table'

interface Supplier {
  id: string
  name: string
  email: string
  phone: string
  address: string
  balance: number
  totalPurchases: number
  status: 'active' | 'inactive'
  rating: number
}

const mockSuppliers: Supplier[] = [
  {
    id: '1',
    name: 'شركة المواد الخام المحدودة',
    email: 'sales@rawmaterials.com',
    phone: '+966 11 555 0101',
    address: 'المنطقة الصناعية، الرياض',
    balance: 25000,
    totalPurchases: 450000,
    status: 'active',
    rating: 5
  },
  {
    id: '2',
    name: 'مؤسسة التوريدات التقنية',
    email: 'info@techsupply.com',
    phone: '+966 12 555 0202',
    address: 'منطقة الأعمال، جدة',
    balance: 18500,
    totalPurchases: 320000,
    status: 'active',
    rating: 4
  },
  {
    id: '3',
    name: 'شركة الخدمات اللوجستية',
    email: 'logistics@services.com',
    phone: '+966 13 555 0303',
    address: 'المدينة الصناعية، الدمام',
    balance: 12000,
    totalPurchases: 275000,
    status: 'active',
    rating: 4
  }
]

export function Suppliers() {
  const [suppliers] = useState<Supplier[]>(mockSuppliers)
  const [searchTerm, setSearchTerm] = useState('')

  console.log('Suppliers component rendering')

  const filteredSuppliers = suppliers.filter(supplier =>
    supplier.name.includes(searchTerm) || 
    supplier.email.includes(searchTerm) ||
    supplier.phone.includes(searchTerm)
  )

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
        }`}
      />
    ))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">الموردون</h1>
          <p className="text-muted-foreground">إدارة بيانات الموردين والحسابات</p>
        </div>

        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          مورد جديد
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي الموردين</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">186</div>
            <p className="text-xs text-muted-foreground">
              +8 هذا الشهر
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">الموردين النشطين</CardTitle>
            <Truck className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">168</div>
            <p className="text-xs text-success">
              90.3% من المجموع
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي المديونية</CardTitle>
            <Star className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">455,500 ر.س</div>
            <p className="text-xs text-muted-foreground">
              متوسط المديونية: 2,449 ر.س
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">متوسط التقييم</CardTitle>
            <Star className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.3</div>
            <div className="flex gap-1 mt-1">
              {renderStars(4)}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="البحث في الموردين..."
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
                <TableHead>اسم المورد</TableHead>
                <TableHead>البريد الإلكتروني</TableHead>
                <TableHead>الهاتف</TableHead>
                <TableHead>العنوان</TableHead>
                <TableHead className="text-center">الرصيد المستحق</TableHead>
                <TableHead className="text-center">إجمالي المشتريات</TableHead>
                <TableHead>التقييم</TableHead>
                <TableHead>الحالة</TableHead>
                <TableHead className="text-center">الإجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSuppliers.map((supplier) => (
                <TableRow key={supplier.id}>
                  <TableCell className="font-medium">{supplier.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      {supplier.email}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      {supplier.phone}
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground max-w-xs truncate">
                    {supplier.address}
                  </TableCell>
                  <TableCell className="text-center font-mono text-red-600">
                    {supplier.balance.toLocaleString('ar-SA')} ر.س
                  </TableCell>
                  <TableCell className="text-center font-mono">
                    {supplier.totalPurchases.toLocaleString('ar-SA')} ر.س
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      {renderStars(supplier.rating)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={supplier.status === 'active' ? "default" : "secondary"}>
                      {supplier.status === 'active' ? 'نشط' : 'غير نشط'}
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