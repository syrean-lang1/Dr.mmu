import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Area, AreaChart } from 'recharts'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  Package, 
  FileText, 
  Calendar,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Activity
} from 'lucide-react'

const monthlyRevenue = [
  { month: 'يناير', revenue: 450000, expenses: 320000, profit: 130000 },
  { month: 'فبراير', revenue: 520000, expenses: 380000, profit: 140000 },
  { month: 'مارس', revenue: 480000, expenses: 350000, profit: 130000 },
  { month: 'أبريل', revenue: 610000, expenses: 420000, profit: 190000 },
  { month: 'مايو', revenue: 550000, expenses: 390000, profit: 160000 },
  { month: 'يونيو', revenue: 670000, expenses: 450000, profit: 220000 },
]

const expenseBreakdown = [
  { name: 'المرتبات', value: 45, color: '#3b82f6' },
  { name: 'الإيجار', value: 25, color: '#10b981' },
  { name: 'المواد', value: 20, color: '#f59e0b' },
  { name: 'أخرى', value: 10, color: '#ef4444' },
]

export function Dashboard() {
  console.log('Dashboard component rendering')

  const kpiData = [
    {
      title: 'إجمالي الإيرادات',
      value: '3,280,000 ر.س',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'bg-emerald-500',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-700'
    },
    {
      title: 'صافي الربح',
      value: '970,000 ر.س',
      change: '+18.2%',
      trend: 'up',
      icon: TrendingUp,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700'
    },
    {
      title: 'العملاء النشطون',
      value: '1,234',
      change: '+15 عميل',
      trend: 'up',
      icon: Users,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-700'
    },
    {
      title: 'الفواتير المعلقة',
      value: '23',
      change: '-5 من الأمس',
      trend: 'down',
      icon: FileText,
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-700'
    }
  ]

  return (
    <div className="space-y-8 p-1">
      <div className="animate-fade-in">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">لوحة التحكم الرئيسية</h1>
          <p className="text-xl text-muted-foreground">نظرة شاملة على الوضع المالي للشركة</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpiData.map((kpi, index) => {
            const Icon = kpi.icon
            return (
              <Card key={index} className="relative overflow-hidden shadow-soft hover:shadow-medium transition-all duration-200 card-hover border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-3">
                      <p className="text-sm font-medium text-muted-foreground">{kpi.title}</p>
                      <div className="space-y-1">
                        <p className="text-2xl font-bold text-foreground">{kpi.value}</p>
                        <div className="flex items-center gap-1">
                          {kpi.trend === 'up' ? (
                            <ArrowUpRight className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <ArrowDownRight className="w-4 h-4 text-red-600" />
                          )}
                          <span className={`text-sm font-medium ${
                            kpi.trend === 'up' ? 'text-emerald-600' : 'text-red-600'
                          }`}>
                            {kpi.change}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className={`w-16 h-16 ${kpi.bgColor} rounded-2xl flex items-center justify-center`}>
                      <Icon className={`w-8 h-8 ${kpi.textColor}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card className="shadow-soft border-0">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                تحليل الإيرادات والأرباح الشهرية
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={monthlyRevenue}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    </linearGradient>
                    <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRevenue)" name="الإيرادات" strokeWidth={3} />
                  <Area type="monotone" dataKey="profit" stroke="#10b981" fillOpacity={1} fill="url(#colorProfit)" name="الأرباح" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="shadow-soft border-0">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                توزيع المصروفات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                  <Pie
                    data={expenseBreakdown}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {expenseBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Button className="h-20 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl shadow-medium hover:shadow-strong transition-all duration-200">
            <div className="text-center">
              <FileText className="w-8 h-8 mx-auto mb-2" />
              <span className="font-medium">فاتورة جديدة</span>
            </div>
          </Button>
          <Button className="h-20 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-xl shadow-medium hover:shadow-strong transition-all duration-200">
            <div className="text-center">
              <Users className="w-8 h-8 mx-auto mb-2" />
              <span className="font-medium">عميل جديد</span>
            </div>
          </Button>
          <Button className="h-20 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white rounded-xl shadow-medium hover:shadow-strong transition-all duration-200">
            <div className="text-center">
              <Package className="w-8 h-8 mx-auto mb-2" />
              <span className="font-medium">صنف جديد</span>
            </div>
          </Button>
          <Button className="h-20 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-xl shadow-medium hover:shadow-strong transition-all duration-200">
            <div className="text-center">
              <BarChart className="w-8 h-8 mx-auto mb-2" />
              <span className="font-medium">تقرير جديد</span>
            </div>
          </Button>
        </div>

        {/* Recent Activities */}
        <Card className="shadow-soft border-0">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              الأنشطة الأخيرة
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  icon: DollarSign,
                  title: 'تم استلام دفعة من شركة النور التجارية',
                  time: 'منذ 5 دقائق',
                  amount: '150,000 ر.س',
                  color: 'bg-emerald-500'
                },
                {
                  icon: FileText,
                  title: 'تم إنشاء فاتورة جديدة #INV-001234',
                  time: 'منذ ساعة',
                  amount: 'للعميل أحمد محمد',
                  color: 'bg-blue-500'
                },
                {
                  icon: Users,
                  title: 'تم إضافة عميل جديد',
                  time: 'منذ 3 ساعات',
                  amount: 'شركة التقنية المتقدمة',
                  color: 'bg-purple-500'
                },
                {
                  icon: Package,
                  title: 'تحديث المخزون - نفاد صنف',
                  time: 'منذ 5 ساعات',
                  amount: 'ورق طباعة A4',
                  color: 'bg-orange-500'
                }
              ].map((activity, index) => {
                const Icon = activity.icon
                return (
                  <div key={index} className="flex items-center gap-4 p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-all duration-200">
                    <div className={`w-12 h-12 ${activity.color} rounded-xl flex items-center justify-center shadow-soft`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">{activity.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-sm text-muted-foreground">{activity.time}</p>
                        <Badge variant="secondary" className="text-xs">{activity.amount}</Badge>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}