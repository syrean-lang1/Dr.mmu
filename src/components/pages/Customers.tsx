import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Badge } from '../ui/badge'
import { Plus, Search, Edit, Trash2, Phone, Mail, Users, Star } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table'

interface Customer {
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

const mockCustomers: Customer[] = [
  {
    id: '1',
    name: 'شركة النور للتجارة',
    email: 'info@noor-trade.com',
    phone: '+966 11 234 5678',
    address: 'الرياض، المملكة العربية السعودية',
    balance: 15000,
    totalPurchases: 125000,
    status: 'active',
    rating: 5
  },
  {
    id: '2',
    name: 'مؤسسة الخليج التجارية',
    email: 'contact@gulf-est.com',
    phone: '+966 13 456 7890',
    address: 'الدمام، المملكة العربية السعودية',
    balance: -5000,
    totalPurchases: 89000,
    status: 'active',
    rating: 4
  },
  {
    id: '3',
    name: 'شركة المستقبل للمقاولات',
    email: 'info@future-cont.com',
    phone: '+966 12 789 0123',
    address: 'جدة، المملكة العربية السعودية',
    balance: 8750,
    totalPurchases: 156000,
    status: 'active',
    rating: 5
  }
]

export function Customers() {
  const [customers] = useState<Customer[]>(mockCustomers)
  const [searchTerm, setSearchTerm] = useState('')

  console.log('Customers component rendering')

  const filteredCustomers = customers.filter(customer =>
    customer.name.includes(searchTerm) || 
    customer.email.includes(searchTerm) ||
    customer.phone.includes(searchTerm)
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
          <h1 className="text-3xl font-bold text-foreground">العملاء</h1>
          <p className="text-muted-foreground">إدارة بيانات العملاء والحسابات</p>
        </div>

        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          عميل جديد
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي العملاء</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,234</div>
            <p className="text-xs text-muted-foreground">
              +15 هذا الشهر
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">العملاء النشطون</CardTitle>
            <Users className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,156</div>
            <p className="text-xs text-success">
              93.7% من المجموع
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">إجمالي الأرصدة</CardTitle>
            <Star className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">285,000 ر.س</div>
            <p className="text-xs text-muted-foreground">
              متوسط الرصيد: 231 ر.س
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">متوسط التقييم</CardTitle>
            <Star className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.6</div>
            <div className="flex gap-1 mt-1">
              {renderStars(5)}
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
                placeholder="البحث في العملاء..."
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
                <TableHead>اسم العميل</TableHead>
                <TableHead>البريد الإلكتروني</TableHead>
                <TableHead>الهاتف</TableHead>
                <TableHead>العنوان</TableHead>
                <TableHead className="text-center">الرصيد الحالي</TableHead>
                <TableHead className="text-center">إجمالي المشتريات</TableHead>
                <TableHead>التقييم</TableHead>
                <TableHead>الحالة</TableHead>
                <TableHead className="text-center">الإجراءات</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCustomers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell className="font-medium">{customer.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      {customer.email}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      {customer.phone}
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground max-w-xs truncate">
                    {customer.address}
                  </TableCell>
                  <TableCell className={`text-center font-mono ${customer.balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {customer.balance.toLocaleString('ar-SA')} ر.س
                  </TableCell>
                  <TableCell className="text-center font-mono">
                    {customer.totalPurchases.toLocaleString('ar-SA')} ر.س
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      {renderStars(customer.rating)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={customer.status === 'active' ? "default" : "secondary"}>
                      {customer.status === 'active' ? 'نشط' : 'غير نشط'}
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