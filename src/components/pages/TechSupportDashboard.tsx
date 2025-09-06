import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Textarea } from '../ui/textarea'
import { 
  Settings, 
  LogOut, 
  Plus,
  Edit,
  Trash2,
  Save
} from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog'

interface TechSupportDashboardProps {
  onBackToLogin: () => void
}

interface TextContent {
  id: string
  key: string
  value: string
  description: string
}

export function TechSupportDashboard({ onBackToLogin }: TechSupportDashboardProps) {
  const [textContents, setTextContents] = useState<TextContent[]>([
    {
      id: '1',
      key: 'welcome_message',
      value: 'أهلاً وسهلاً بكم في عيادة الدكتور مصطفى اليوسف',
      description: 'رسالة الترحيب في الصفحة الرئيسية'
    },
    {
      id: '2',
      key: 'clinic_description',
      value: 'نحن هنا لخدمتكم على مدار الساعة',
      description: 'وصف العيادة'
    },
    {
      id: '3',
      key: 'booking_instructions',
      value: 'يرجى الحضور قبل الموعد بـ 15 دقيقة',
      description: 'تعليمات الحجز'
    }
  ])

  const [editingContent, setEditingContent] = useState<TextContent | null>(null)
  const [newContent, setNewContent] = useState({
    key: '',
    value: '',
    description: ''
  })
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  console.log('TechSupportDashboard rendering')

  const handleAddContent = (e: React.FormEvent) => {
    e.preventDefault()
    if (newContent.key && newContent.value && newContent.description) {
      const content: TextContent = {
        id: Date.now().toString(),
        ...newContent
      }
      setTextContents(prev => [...prev, content])
      setNewContent({ key: '', value: '', description: '' })
      setIsAddDialogOpen(false)
      alert('تم إضافة النص بنجاح!')
    }
  }

  const handleEditContent = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingContent) {
      setTextContents(prev => prev.map(content => 
        content.id === editingContent.id ? editingContent : content
      ))
      setEditingContent(null)
      setIsEditDialogOpen(false)
      alert('تم تحديث النص بنجاح!')
    }
  }

  const handleDeleteContent = (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا النص؟')) {
      setTextContents(prev => prev.filter(content => content.id !== id))
      alert('تم حذف النص بنجاح!')
    }
  }

  const startEdit = (content: TextContent) => {
    setEditingContent(content)
    setIsEditDialogOpen(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <Card className="bg-white/90 backdrop-blur-sm shadow-xl border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-800">لوحة الدعم الفني</h1>
                <p className="text-gray-600">إدارة المحتوى والنصوص</p>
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

      {/* Content Management */}
      <div className="max-w-6xl mx-auto">
        <Card className="bg-white/90 backdrop-blur-sm shadow-xl border-0">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-3 text-indigo-700">
                <Settings className="w-6 h-6" />
                إدارة النصوص والمحتوى
              </CardTitle>
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 gap-2">
                    <Plus className="w-4 h-4" />
                    إضافة نص جديد
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>إضافة نص جديد</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleAddContent} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="key">مفتاح النص</Label>
                      <Input
                        id="key"
                        value={newContent.key}
                        onChange={(e) => setNewContent(prev => ({...prev, key: e.target.value}))}
                        placeholder="مثال: welcome_message"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">الوصف</Label>
                      <Input
                        id="description"
                        value={newContent.description}
                        onChange={(e) => setNewContent(prev => ({...prev, description: e.target.value}))}
                        placeholder="وصف مختصر للنص"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="value">قيمة النص</Label>
                      <Textarea
                        id="value"
                        value={newContent.value}
                        onChange={(e) => setNewContent(prev => ({...prev, value: e.target.value}))}
                        placeholder="النص المراد عرضه"
                        rows={4}
                        required
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600"
                    >
                      إضافة النص
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {textContents.map((content) => (
                <div key={content.id} className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 mb-1">{content.key}</h3>
                      <p className="text-sm text-gray-600 mb-2">{content.description}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => startEdit(content)}
                        className="gap-1"
                      >
                        <Edit className="w-3 h-3" />
                        تعديل
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteContent(content.id)}
                        className="gap-1 hover:bg-red-50 hover:text-red-600 border-red-200"
                      >
                        <Trash2 className="w-3 h-3" />
                        حذف
                      </Button>
                    </div>
                  </div>
                  <div className="p-3 bg-white rounded-lg border">
                    <p className="text-gray-700">{content.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>تعديل النص</DialogTitle>
          </DialogHeader>
          {editingContent && (
            <form onSubmit={handleEditContent} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="editKey">مفتاح النص</Label>
                <Input
                  id="editKey"
                  value={editingContent.key}
                  onChange={(e) => setEditingContent(prev => prev ? {...prev, key: e.target.value} : null)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="editDescription">الوصف</Label>
                <Input
                  id="editDescription"
                  value={editingContent.description}
                  onChange={(e) => setEditingContent(prev => prev ? {...prev, description: e.target.value} : null)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="editValue">قيمة النص</Label>
                <Textarea
                  id="editValue"
                  value={editingContent.value}
                  onChange={(e) => setEditingContent(prev => prev ? {...prev, value: e.target.value} : null)}
                  rows={4}
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 gap-2"
              >
                <Save className="w-4 h-4" />
                حفظ التغييرات
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}