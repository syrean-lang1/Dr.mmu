import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Textarea } from '../ui/textarea'
import { Badge } from '../ui/badge'
import { Separator } from '../ui/separator'
import { 
  Settings as SettingsIcon, 
  Building, 
  User, 
  Lock, 
  Bell, 
  Palette,
  Database,
  FileText,
  Shield,
  Globe
} from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'
import { Switch } from '../ui/switch'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '../ui/tabs'

export function Settings() {
  const [companyInfo, setCompanyInfo] = useState({
    name: 'شركة المستقبل للتجارة',
    address: 'الرياض، المملكة العربية السعودية',
    phone: '+966 11 123 4567',
    email: 'info@future-company.com',
    taxNumber: '123456789012345',
    commercialRecord: 'CR-1234567890'
  })

  const [preferences, setPreferences] = useState({
    language: 'ar',
    currency: 'SAR',
    dateFormat: 'dd/mm/yyyy',
    fiscalYearStart: '01/01',
    notifications: true,
    autoBackup: true,
    twoFactor: false
  })

  console.log('Settings component rendering')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">الإعدادات</h1>
        <p className="text-muted-foreground">إعدادات النظام والشركة</p>
      </div>

      <Tabs defaultValue="company" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="company" className="gap-2">
            <Building className="w-4 h-4" />
            بيانات الشركة
          </TabsTrigger>
          <TabsTrigger value="accounting" className="gap-2">
            <FileText className="w-4 h-4" />
            الإعدادات المحاسبية
          </TabsTrigger>
          <TabsTrigger value="users" className="gap-2">
            <User className="w-4 h-4" />
            المستخدمون
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-2">
            <Shield className="w-4 h-4" />
            الأمان
          </TabsTrigger>
          <TabsTrigger value="system" className="gap-2">
            <SettingsIcon className="w-4 h-4" />
            النظام
          </TabsTrigger>
        </TabsList>

        <TabsContent value="company" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="w-5 h-5" />
                معلومات الشركة
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="companyName">اسم الشركة</Label>
                  <Input
                    id="companyName"
                    value={companyInfo.name}
                    onChange={(e) => setCompanyInfo({...companyInfo, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="taxNumber">الرقم الضريبي</Label>
                  <Input
                    id="taxNumber"
                    value={companyInfo.taxNumber}
                    onChange={(e) => setCompanyInfo({...companyInfo, taxNumber: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">العنوان</Label>
                <Textarea
                  id="address"
                  value={companyInfo.address}
                  onChange={(e) => setCompanyInfo({...companyInfo, address: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="phone">الهاتف</Label>
                  <Input
                    id="phone"
                    value={companyInfo.phone}
                    onChange={(e) => setCompanyInfo({...companyInfo, phone: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">البريد الإلكتروني</Label>
                  <Input
                    id="email"
                    type="email"
                    value={companyInfo.email}
                    onChange={(e) => setCompanyInfo({...companyInfo, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="commercialRecord">السجل التجاري</Label>
                <Input
                  id="commercialRecord"
                  value={companyInfo.commercialRecord}
                  onChange={(e) => setCompanyInfo({...companyInfo, commercialRecord: e.target.value})}
                />
              </div>

              <Button className="w-full">حفظ بيانات الشركة</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="accounting" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>الإعدادات العامة</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>العملة الأساسية</Label>
                  <Select value={preferences.currency} onValueChange={(value) => setPreferences({...preferences, currency: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="SAR">ريال سعودي (SAR)</SelectItem>
                      <SelectItem value="USD">دولار أمريكي (USD)</SelectItem>
                      <SelectItem value="EUR">يورو (EUR)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>تنسيق التاريخ</Label>
                  <Select value={preferences.dateFormat} onValueChange={(value) => setPreferences({...preferences, dateFormat: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dd/mm/yyyy">يوم/شهر/سنة</SelectItem>
                      <SelectItem value="mm/dd/yyyy">شهر/يوم/سنة</SelectItem>
                      <SelectItem value="yyyy-mm-dd">سنة-شهر-يوم</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>بداية السنة المالية</Label>
                  <Input
                    value={preferences.fiscalYearStart}
                    onChange={(e) => setPreferences({...preferences, fiscalYearStart: e.target.value})}
                    placeholder="01/01"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>إعدادات الضرائب</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>معدل ضريبة القيمة المضافة</Label>
                  <Input placeholder="15%" />
                </div>

                <div className="space-y-2">
                  <Label>رقم التسجيل الضريبي</Label>
                  <Input placeholder="123456789012345" />
                </div>

                <div className="flex items-center justify-between">
                  <Label>تطبيق الضريبة تلقائياً</Label>
                  <Switch checked={true} />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>المستخدمون والصلاحيات</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-medium">أحمد محمد</p>
                      <p className="text-sm text-muted-foreground">ahmed@company.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge>مدير النظام</Badge>
                    <Button variant="outline" size="sm">تعديل</Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium">سارة أحمد</p>
                      <p className="text-sm text-muted-foreground">sara@company.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">محاسب</Badge>
                    <Button variant="outline" size="sm">تعديل</Button>
                  </div>
                </div>

                <Button className="w-full">إضافة مستخدم جديد</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>إعدادات الأمان</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>المصادقة الثنائية</Label>
                    <p className="text-sm text-muted-foreground">حماية إضافية للحساب</p>
                  </div>
                  <Switch 
                    checked={preferences.twoFactor}
                    onCheckedChange={(checked) => setPreferences({...preferences, twoFactor: checked})}
                  />
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label>تغيير كلمة المرور</Label>
                  <div className="space-y-2">
                    <Input type="password" placeholder="كلمة المرور الحالية" />
                    <Input type="password" placeholder="كلمة المرور الجديدة" />
                    <Input type="password" placeholder="تأكيد كلمة المرور الجديدة" />
                  </div>
                  <Button>تحديث كلمة المرور</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>النسخ الاحتياطي</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>النسخ التلقائي</Label>
                    <p className="text-sm text-muted-foreground">نسخة احتياطية يومية</p>
                  </div>
                  <Switch 
                    checked={preferences.autoBackup}
                    onCheckedChange={(checked) => setPreferences({...preferences, autoBackup: checked})}
                  />
                </div>

                <Separator />

                <div className="space-y-2">
                  <Button className="w-full" variant="outline">
                    <Database className="w-4 h-4 mr-2" />
                    إنشاء نسخة احتياطية الآن
                  </Button>
                  
                  <Button className="w-full" variant="outline">
                    <Database className="w-4 h-4 mr-2" />
                    استعادة من نسخة احتياطية
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="system" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>التفضيلات</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>اللغة</Label>
                  <Select value={preferences.language} onValueChange={(value) => setPreferences({...preferences, language: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ar">العربية</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>الإشعارات</Label>
                    <p className="text-sm text-muted-foreground">تلقي إشعارات النظام</p>
                  </div>
                  <Switch 
                    checked={preferences.notifications}
                    onCheckedChange={(checked) => setPreferences({...preferences, notifications: checked})}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>معلومات النظام</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">إصدار النظام:</span>
                  <span className="font-medium">v2.1.0</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-muted-foreground">آخر تحديث:</span>
                  <span className="font-medium">15 يناير 2025</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-muted-foreground">قاعدة البيانات:</span>
                  <Badge variant="outline">متصلة</Badge>
                </div>

                <Separator />

                <Button variant="outline" className="w-full">
                  التحقق من التحديثات
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}