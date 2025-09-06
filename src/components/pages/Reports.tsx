import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { BarChart3, FileText, Download, Calendar, TrendingUp, DollarSign } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'

const monthlyData = [
  { month: 'يناير', revenue: 45000, expenses: 32000, profit: 13000 },
  { month: 'فبراير', revenue: 52000, expenses: 38000, profit: 14000 },
  { month: 'مارس', revenue: 48000, expenses: 35000, profit: 13000 },
  { month: 'أبريل', revenue: 61000, expenses: 42000, profit: 19000 },
  { month: 'مايو', revenue: 55000, expenses: 39000, profit: 16000 },
  { month: 'يونيو', revenue: 67000, expenses: 45000, profit: 22000 },
]

const categoryBreakdown = [
  { name: 'المبيعات', value: 65, color: '#3b82f6' },
  { name: 'الخدمات', value: 20, color: '#10b981' },
  { name: 'الاستشارات', value: 10, color: '#f59e0b' },
  { name: 'أخرى', value: 5, color: '#ef4444' },
]

const reports = [
  { id: '1', name: 'قائمة الدخل', type: 'مالي', period: 'شهري', status: 'جاهز', lastGenerated: '2025-01-15' },
  { id: '2', name: 'الميزانية العمومية', type: 'مالي', period: 'ربع سنوي', status: 'قيد الإعداد', lastGenerated: '2025-01-10' },
  { id: '3', name: 'تقرير التدفقات النقدية', type: 'نقدي', period: 'شهري', status: 'جاهز', lastGenerated: '2025-01-14' },
  { id: '4', name: 'تقرير العملاء', type: 'عملاء', period: 'أسبوعي', status: 'جاهز', lastGenerated: '2025-01-13' },
]

export function Reports() {
  const [selectedPeriod, setSelectedPeriod] = useState('monthly')

  console.log('Reports component rendering')

  const getStatusColor = (status: string) => {
    const colors = {
      'جاهز': 'bg-green-100 text-green-800',
      'قيد الإعداد': 'bg-yellow-100 text-yellow-800',
      'مؤجل': 'bg-red-100 text-red-800'
    }
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">التقارير والتحليلات</h1>
          <p className="text-muted-foreground">تقارير مالية شاملة ومؤشرات الأداء</p>
        </div>

        <div className="flex gap-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">يومي</SelectItem>
              <SelectItem value="weekly">أسبوعي</SelectItem>
              <SelectItem value="monthly">شهري</SelectItem>
              <SelectItem value="quarterly">ربع سنوي</SelectItem>
              <SelectItem value="yearly">سنوي</SelectItem>
            </SelectContent>
          </Select>
          
          <Button className="gap-2">
            <Download className="w-4 h-4" />
            تصدير التقارير
          </Button>
        </div>
      </div>

      {/* Key Financial Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">صافي الربح</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">97,000 ر.س</div>
            <p className="text-xs text-green-600">
              +18.2% من الفترة السابقة
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">هامش الربح</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">29.6%</div>
            <p className="text-xs text-muted-foreground">
              متوسط الصناعة: 25%
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">معدل النمو</CardTitle>
            <TrendingUp className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">+12.5%</div>
            <p className="text-xs text-blue-600">
              نمو مستمر
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">متوسط الفاتورة</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,850 ر.س</div>
            <p className="text-xs text-muted-foreground">
              +5.8% من الشهر الماضي
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>تحليل الأرباح الشهرية</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2} name="صافي الربح" />
                <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} name="الإيرادات" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>توزيع الإيرادات حسب الفئة</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Revenue vs Expenses */}
      <Card>
        <CardHeader>
          <CardTitle>مقارنة الإيرادات والمصروفات</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="revenue" fill="#3b82f6" name="الإيرادات" />
              <Bar dataKey="expenses" fill="#ef4444" name="المصروفات" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Available Reports */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            التقارير المتاحة
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reports.map((report) => (
              <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <FileText className="w-8 h-8 text-primary" />
                  <div>
                    <h3 className="font-medium">{report.name}</h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>النوع: {report.type}</span>
                      <span>الفترة: {report.period}</span>
                      <span>آخر إنشاء: {new Date(report.lastGenerated).toLocaleDateString('ar-SA')}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Badge className={getStatusColor(report.status)}>
                    {report.status}
                  </Badge>
                  
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Calendar className="w-4 h-4 mr-2" />
                      جدولة
                    </Button>
                    <Button size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      تحميل
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}