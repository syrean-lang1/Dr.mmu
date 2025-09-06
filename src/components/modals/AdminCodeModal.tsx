import React, { useState } from 'react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Shield, X } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog'

interface AdminCodeModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (code: string) => void
  onSelectPanel: (panel: 'admin' | 'support') => void
}

export function AdminCodeModal({ isOpen, onClose, onSubmit, onSelectPanel }: AdminCodeModalProps) {
  const [code, setCode] = useState('')
  const [showPanelSelection, setShowPanelSelection] = useState(false)

  console.log('AdminCodeModal rendering, isOpen:', isOpen)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (code === '$$$$') {
      setShowPanelSelection(true)
    } else {
      alert('رمز خاطئ!')
      setCode('')
    }
  }

  const handlePanelSelect = (panel: 'admin' | 'support') => {
    onSelectPanel(panel)
    onSubmit(code)
    setCode('')
    setShowPanelSelection(false)
  }

  const handleClose = () => {
    setCode('')
    setShowPanelSelection(false)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-center">
            <Shield className="w-5 h-5 text-yellow-600" />
            وصول المدير
          </DialogTitle>
        </DialogHeader>
        
        {!showPanelSelection ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="accessCode">أدخل رمز الوصول</Label>
              <Input
                id="accessCode"
                type="password"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="••••"
                className="text-center text-2xl tracking-widest"
                maxLength={4}
                required
              />
            </div>
            
            <div className="flex gap-2">
              <Button type="submit" className="flex-1">
                تأكيد
              </Button>
              <Button type="button" variant="outline" onClick={handleClose} className="flex-1">
                إلغاء
              </Button>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <p className="text-center text-gray-600 mb-6">
              اختر اللوحة المراد الوصول إليها:
            </p>
            
            <div className="space-y-3">
              <Card 
                className="cursor-pointer hover:bg-blue-50 border-blue-200 transition-colors"
                onClick={() => handlePanelSelect('admin')}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Shield className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-blue-800">اللوحة الإدارية</h3>
                      <p className="text-sm text-blue-600">إدارة الحجوزات والرسائل</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card 
                className="cursor-pointer hover:bg-purple-50 border-purple-200 transition-colors"
                onClick={() => handlePanelSelect('support')}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <Shield className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-purple-800">لوحة الدعم الفني</h3>
                      <p className="text-sm text-purple-600">تعديل النصوص والمحتوى</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Button variant="outline" onClick={handleClose} className="w-full">
              إلغاء
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}