import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Textarea } from '../ui/textarea'
import { Badge } from '../ui/badge'
import { 
  Calendar, 
  MessageCircle, 
  User, 
  Phone, 
  Mail, 
  Clock,
  LogOut,
  Stethoscope,
  Heart,
  Plus
} from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog'
import type { UserData, BookingData, MessageData } from '../../App'

interface UserDashboardProps {
  userData: UserData
  messages: MessageData[]
  onBookingAdd: (booking: Omit<BookingData, 'id'>) => void
  onBackToLogin: () => void
}

export function UserDashboard({ userData, messages, onBookingAdd, onBackToLogin }: UserDashboardProps) {
  const [bookingForm, setBookingForm] = useState({
    name: userData.name,
    age: '',
    condition: '',
    phone: userData.phone,
    date: '',
    time: ''
  })
  const [isBookingDialogOpen, setIsBookingDialogOpen] = useState(false)

  console.log('UserDashboard rendering for user:', userData.name)

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (bookingForm.name && bookingForm.age && bookingForm.condition && bookingForm.phone && bookingForm.date && bookingForm.time) {
      onBookingAdd({
        ...bookingForm,
        status: 'pending'
      })
      setBookingForm({
        name: userData.name,
        age: '',
        condition: '',
        phone: userData.phone,
        date: '',
        time: ''
      })
      setIsBookingDialogOpen(false)
      alert('تم إرسال طلب الحجز بنجاح!')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-4">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <Card className="bg-white/90 backdrop-blur-sm shadow-xl border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                  <Stethoscope className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">
                    أهلاً وسهلاً، {userData.name}
                  </h1>
                  <p className="text-gray-600">عيادة الدكتور مصطفى اليوسف</p>
                </div>
              </div>
              <Button
                onClick={onBackToLogin}
                variant="outline"
                className="gap-2 hover:bg-red-50 hover:text-red-600 border-red-200"
              >
                <LogOut className="w-4 h-4" />
                تسجيل الخروج
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Booking System */}
        <Card className="bg-white/90 backdrop-blur-sm shadow-xl border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-blue-700">
              <Calendar className="w-6 h-6" />
              نظام الحجز
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                احجز موعدك الآن
              </h3>
              <p className="text-gray-600 mb-6">
                يمكنك حجز موعد للفحص أو الاستشارة الطبية
              </p>
              
              <Dialog open={isBookingDialogOpen} onOpenChange={setIsBookingDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 gap-2 text-lg px-8 py-3 rounded-xl">
                    <Plus className="w-5 h-5" />
                    حجز موعد جديد
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle className="text-center text-xl">حجز موعد جديد</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleBookingSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">الاسم</Label>
                      <Input
                        id="name"
                        value={bookingForm.name}
                        onChange={(e) => setBookingForm(prev => ({...prev, name: e.target.value}))}
                        className="rounded-lg"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="age">العمر</Label>
                      <Input
                        id="age"
                        type="number"
                        value={bookingForm.age}
                        onChange={(e) => setBookingForm(prev => ({...prev, age: e.target.value}))}
                        className="rounded-lg"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="condition">الحالة / سبب الزيارة</Label>
                      <Textarea
                        id="condition"
                        value={bookingForm.condition}
                        onChange={(e) => setBookingForm(prev => ({...prev, condition: e.target.value}))}
                        className="rounded-lg"
                        placeholder="وصف مختصر للحالة أو سبب الزيارة"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">رقم الهاتف</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={bookingForm.phone}
                        onChange={(e) => setBookingForm(prev => ({...prev, phone: e.target.value}))}
                        className="rounded-lg"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="date">التاريخ</Label>
                        <Input
                          id="date"
                          type="date"
                          value={bookingForm.date}
                          onChange={(e) => setBookingForm(prev => ({...prev, date: e.target.value}))}
                          className="rounded-lg"
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="time">الوقت</Label>
                        <Input
                          id="time"
                          type="time"
                          value={bookingForm.time}
                          onChange={(e) => setBookingForm(prev => ({...prev, time: e.target.value}))}
                          className="rounded-lg"
                          required
                        />
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 rounded-lg"
                    >
                      تأكيد الحجز
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-xl">
              <h4 className="font-semibold text-blue-800 mb-2">معلومات مهمة:</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• يرجى الحضور قبل الموعد بـ 15 دقيقة</li>
                <li>• إحضار التقارير الطبية السابقة إن وجدت</li>
                <li>• في حالة التأخير، يرجى الاتصال بالعيادة</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Messages */}
        <Card className="bg-white/90 backdrop-blur-sm shadow-xl border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-green-700">
              <MessageCircle className="w-6 h-6" />
              دردشاتي
            </CardTitle>
          </CardHeader>
          <CardContent>
            {messages.length > 0 ? (
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {messages.map((message) => (
                  <div key={message.id} className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Heart className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-medium text-green-800">
                        رسالة من العيادة
                      </span>
                      <Badge variant="outline" className="text-xs">
                        {message.type === 'appointment' ? 'موعد' : 'إرشادات صحية'}
                      </Badge>
                    </div>
                    <p className="text-gray-700 mb-2">{message.message}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span>{new Date(message.date).toLocaleDateString('ar-SA')}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  لا توجد رسائل حالياً
                </h3>
                <p className="text-gray-600">
                  ستظهر هنا الرسائل والإشعارات من العيادة
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* User Info Card */}
      <div className="max-w-6xl mx-auto mt-8">
        <Card className="bg-white/90 backdrop-blur-sm shadow-xl border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-gray-700">
              <User className="w-6 h-6" />
              معلوماتي الشخصية
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                <User className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-600">الاسم</p>
                  <p className="font-semibold text-gray-800">{userData.name}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                <Mail className="w-8 h-8 text-green-600" />
                <div>
                  <p className="text-sm text-gray-600">البريد الإلكتروني</p>
                  <p className="font-semibold text-gray-800">{userData.email}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                <Phone className="w-8 h-8 text-purple-600" />
                <div>
                  <p className="text-sm text-gray-600">رقم الهاتف</p>
                  <p className="font-semibold text-gray-800">{userData.phone}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}