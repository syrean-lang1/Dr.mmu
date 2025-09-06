import React, { useState } from 'react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Lock } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog'

interface AdminPasswordModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (password: string, panel: 'admin' | 'support') => void
  selectedPanel: 'admin' | 'support' | null
}

export function AdminPasswordModal({ isOpen, onClose, onSubmit, selectedPanel }: AdminPasswordModalProps) {
  const [password, setPassword] = useState('')

  console.log('AdminPasswordModal rendering, selectedPanel:', selectedPanel)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password && selectedPanel) {
      onSubmit(password, selectedPanel)
      setPassword('')
    }
  }

  const handleClose = () => {
    setPassword('')
    onClose()
  }

  const getPanelTitle = () => {
    return selectedPanel === 'admin' ? 'اللوحة الإدارية' : 'لوحة الدعم الفني'
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-center">
            <Lock className="w-5 h-5 text-blue-600" />
            {getPanelTitle()}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="text-center mb-4">
            <p className="text-gray-600">
              أدخل كلمة المرور للوصول إلى {getPanelTitle()}
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">كلمة المرور</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="text-center"
              required
            />
          </div>
          
          <div className="flex gap-2">
            <Button type="submit" className="flex-1">
              دخول
            </Button>
            <Button type="button" variant="outline" onClick={handleClose} className="flex-1">
              إلغاء
            </Button>
          </div>

          <div className="text-xs text-center text-gray-500 mt-4">
            <p>
              {selectedPanel === 'admin' 
                ? 'كلمة مرور اللوحة الإدارية مطلوبة' 
                : 'كلمة مرور لوحة الدعم الفني مطلوبة'
              }
            </p>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}