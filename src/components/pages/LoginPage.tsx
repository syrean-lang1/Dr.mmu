import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Star, Stethoscope, Heart, Shield } from 'lucide-react'
import type { UserData } from '../../App'

interface LoginPageProps {
  onLogin: (data: UserData) => void
  onAdminAccess: () => void
}

export function LoginPage({ onLogin, onAdminAccess }: LoginPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  })

  console.log('LoginPage rendering')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.email && formData.phone) {
      onLogin(formData)
    } else {
      alert('يرجى ملء جميع الحقول')
    }
  }

  const handleInputChange = (field: keyof UserData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Medical Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 text-blue-500">
          <Stethoscope className="w-32 h-32" />
        </div>
        <div className="absolute top-32 right-20 text-green-500">
          <Heart className="w-24 h-24" />
        </div>
        <div className="absolute bottom-20 left-32 text-blue-400">
          <Shield className="w-28 h-28" />
        </div>
        <div className="absolute bottom-10 right-10 text-green-400">
          <Stethoscope className="w-20 h-20" />
        </div>
      </div>

      {/* Admin Access Star */}
      <Button
        variant="ghost"
        size="icon"
        onClick={onAdminAccess}
        className="absolute top-6 left-6 text-yellow-500 hover:text-yellow-600 hover:bg-yellow-50 rounded-full w-12 h-12 z-10"
      >
        <Star className="w-6 h-6 fill-current" />
      </Button>

      <div className="w-full max-w-md mx-auto">
        <Card className="shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
          <CardHeader className="text-center pb-6">
            <div className="mx-auto mb-4 w-20 h-20 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center">
              <Stethoscope className="w-10 h-10 text-white" />
            </div>
            <CardTitle className="text-3xl font-bold text-gray-800 mb-2">
              عيادة الدكتور مصطفى اليوسف
            </CardTitle>
            <p className="text-gray-600 text-lg">
              أهلاً وسهلاً بكم في عيادتنا
            </p>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-gray-700 font-medium">
                  الاسم الكامل
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="أدخل اسمك الكامل"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="h-12 text-lg border-2 border-gray-200 focus:border-blue-400 rounded-xl"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-700 font-medium">
                  البريد الإلكتروني
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@email.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="h-12 text-lg border-2 border-gray-200 focus:border-blue-400 rounded-xl"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-gray-700 font-medium">
                  رقم الهاتف
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+963xxxxxxxxx"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="h-12 text-lg border-2 border-gray-200 focus:border-blue-400 rounded-xl"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                دخول العيادة
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="text-center text-sm text-gray-500">
                <p className="mb-2">نحن هنا لخدمتكم على مدار الساعة</p>
                <div className="flex items-center justify-center gap-2 text-blue-600">
                  <Heart className="w-4 h-4 fill-current" />
                  <span>صحتكم أولويتنا</span>
                  <Heart className="w-4 h-4 fill-current" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}