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
  Users, 
  BarChart3,
  LogOut,
  Send,
  Clock,
  CheckCircle,
  XCircle,
  Phone,
  User
} from 'lucide-react'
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
import type { BookingData, MessageData } from '../../App'

interface AdminDashboardProps {
  bookings: BookingData[]
  setBookings: React.Dispatch<React.SetStateAction<BookingData[]>>
  onMessageSend: (message: Omit<MessageData, 'id'>) => void
  onBackToLogin: () => void
}

export function AdminDashboard({ bookings, setBookings, onMessageSend, onBackToLogin }: AdminDashboardProps) {
  const [messageForm, setMessageForm] = useState({
    recipientName: '',
    recipientPhone: '',
    message: '',
    type: 'appointment' as 'appointment' | 'health_advice'
  })
  const [isMessageDialogOpen, setIsMessageDialogOpen] = useState(false)

  console.log('AdminDashboard rendering')

  const handleBookingStatusChange = (bookingId: string, newStatus: BookingData['status']) => {
    setBookings(prev => prev.map(booking => 
      booking.id === bookingId ? { ...booking, status: newStatus } : booking
    ))
  }

  const handleMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (messageForm.recipientName && messageForm.recipientPhone && messageForm.message) {
      onMessageSend({
        ...messageForm,
        date: new Date().toISOString().split('T')[0]
      })
      setMessageForm({
        recipientName: '',
        recipientPhone: '',
        message: '',
        type: 'appointment'
      })
      setIsMessageDialogOpen(false)
      alert('تم إرسال الرسالة بنجاح!')
    }
  }

  const getStatusColor = (status: BookingData['status']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'confirmed': return 'bg-blue-100 text-blue-800'
      case 'completed': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusLabel = (status: BookingData['status']) => {
    switch (status) {
      case 'pending': return 'في الانتظار'
      case 'confirmed': return 'مؤكد'
      case 'completed': return 'مكتمل'
      default: return status
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 p-4">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <Card className="bg-white/90 backdrop-blur-sm shadow-xl border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-800">اللوحة الإدارية</h1>
                <p className="text-gray-600">عيادة الدكتور مصطفى اليوسف</p>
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

      {/* Statistics Cards */}
      <div className="max-w-7xl mx-auto mb-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100">إجمالي الحجوزات</p>
                <p className="text-3xl font-bold">{bookings.length}</p>
              </div>
              <Calendar className="w-12 h-12 text-blue-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-100">في الانتظار</p>
                <p className="text-3xl font-bold">
                  {bookings.filter(b => b.status === 'pending').length}
                </p>
              </div>
              <Clock className="w-12 h-12 text-yellow-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100">مؤكدة</p>
                <p className="text-3xl font-bold">
                  {bookings.filter(b => b.status === 'confirmed').length}
                </p>
              </div>
              <CheckCircle className="w-12 h-12 text-green-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100">مكتملة</p>
                <p className="text-3xl font-bold">
                  {bookings.filter(b => b.status === 'completed').length}
                </p>
              </div>
              <BarChart3 className="w-12 h-12 text-purple-200" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Bookings Table */}
        <div className="xl:col-span-2">
          <Card className="bg-white/90 backdrop-blur-sm shadow-xl border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-blue-700">
                <Calendar className="w-6 h-6" />
                إدارة الحجوزات
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>الاسم</TableHead>
                      <TableHead>العمر</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>الهاتف</TableHead>
                      <TableHead>التاريخ</TableHead>
                      <TableHead>الوقت</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookings.map((booking) => (
                      <TableRow key={booking.id}>
                        <TableCell className="font-medium">{booking.name}</TableCell>
                        <TableCell>{booking.age}</TableCell>
                        <TableCell className="max-w-xs truncate">{booking.condition}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-gray-400" />
                            {booking.phone}
                          </div>
                        </TableCell>
                        <TableCell>{new Date(booking.date).toLocaleDateString('ar-SA')}</TableCell>
                        <TableCell>{booking.time}</TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(booking.status)}>
                            {getStatusLabel(booking.status)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            {booking.status === 'pending' && (
                              <Button
                                size="sm"
                                onClick={() => handleBookingStatusChange(booking.id, 'confirmed')}
                                className="bg-blue-500 hover:bg-blue-600 text-white"
                              >
                                تأكيد
                              </Button>
                            )}
                            {booking.status === 'confirmed' && (
                              <Button
                                size="sm"
                                onClick={() => handleBookingStatusChange(booking.id, 'completed')}
                                className="bg-green-500 hover:bg-green-600 text-white"
                              >
                                إكمال
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Messaging Panel */}
        <div>
          <Card className="bg-white/90 backdrop-blur-sm shadow-xl border-0">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-green-700">
                <MessageCircle className="w-6 h-6" />
                إرسال الرسائل
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Dialog open={isMessageDialogOpen} onOpenChange={setIsMessageDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 gap-2">
                    <Send className="w-4 h-4" />
                    إرسال رسالة جديدة
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>إرسال رسالة للمريض</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleMessageSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="recipientName">اسم المريض</Label>
                      <Input
                        id="recipientName"
                        value={messageForm.recipientName}
                        onChange={(e) => setMessageForm(prev => ({...prev, recipientName: e.target.value}))}
                        placeholder="أدخل اسم المريض"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="recipientPhone">رقم الهاتف</Label>
                      <Input
                        id="recipientPhone"
                        value={messageForm.recipientPhone}
                        onChange={(e) => setMessageForm(prev => ({...prev, recipientPhone: e.target.value}))}
                        placeholder="+963xxxxxxxxx"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="messageType">نوع الرسالة</Label>
                      <select
                        id="messageType"
                        value={messageForm.type}
                        onChange={(e) => setMessageForm(prev => ({...prev, type: e.target.value as 'appointment' | 'health_advice'}))}
                        className="w-full p-2 border border-gray-300 rounded-lg"
                      >
                        <option value="appointment">تذكير بموعد</option>
                        <option value="health_advice">إرشادات صحية</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">نص الرسالة</Label>
                      <Textarea
                        id="message"
                        value={messageForm.message}
                        onChange={(e) => setMessageForm(prev => ({...prev, message: e.target.value}))}
                        placeholder="اكتب رسالتك هنا..."
                        rows={4}
                        required
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600"
                    >
                      إرسال الرسالة
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>

              <div className="mt-6 p-4 bg-green-50 rounded-xl">
                <h4 className="font-semibold text-green-800 mb-2">نصائح للرسائل:</h4>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• استخدم لغة واضحة ومهذبة</li>
                  <li>• تأكد من صحة رقم الهاتف</li>
                  <li>• اذكر اسم المريض في الرسالة</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}