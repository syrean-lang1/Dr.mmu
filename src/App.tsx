import React, { useState } from 'react'
import { LoginPage } from './components/pages/LoginPage'
import { UserDashboard } from './components/pages/UserDashboard'
import { AdminDashboard } from './components/pages/AdminDashboard'
import { TechSupportDashboard } from './components/pages/TechSupportDashboard'
import { AdminCodeModal } from './components/modals/AdminCodeModal'
import { AdminPasswordModal } from './components/modals/AdminPasswordModal'
import { WhatsAppButton } from './components/common/WhatsAppButton'
import { Toaster } from './components/ui/toaster'

export type UserData = {
  name: string
  email: string
  phone: string
}

export type BookingData = {
  id: string
  name: string
  age: string
  condition: string
  phone: string
  date: string
  time: string
  status: 'pending' | 'confirmed' | 'completed'
}

export type MessageData = {
  id: string
  recipientName: string
  recipientPhone: string
  message: string
  date: string
  type: 'appointment' | 'health_advice'
}

function App() {
  const [currentView, setCurrentView] = useState<'login' | 'user' | 'admin' | 'support'>('login')
  const [userData, setUserData] = useState<UserData | null>(null)
  const [showAdminCodeModal, setShowAdminCodeModal] = useState(false)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [selectedPanel, setSelectedPanel] = useState<'admin' | 'support' | null>(null)
  
  // Mock data for demonstration
  const [bookings, setBookings] = useState<BookingData[]>([
    {
      id: '1',
      name: 'أحمد محمد',
      age: '35',
      condition: 'فحص دوري',
      phone: '+963991234567',
      date: '2025-01-20',
      time: '10:00',
      status: 'pending'
    },
    {
      id: '2',
      name: 'فاطمة علي',
      age: '28',
      condition: 'استشارة',
      phone: '+963991234568',
      date: '2025-01-21',
      time: '11:30',
      status: 'confirmed'
    }
  ])

  const [messages, setMessages] = useState<MessageData[]>([
    {
      id: '1',
      recipientName: 'أحمد محمد',
      recipientPhone: '+963991234567',
      message: 'تذكير: موعدك يوم الأحد الساعة 10:00 صباحاً',
      date: '2025-01-18',
      type: 'appointment'
    }
  ])

  const [userMessages, setUserMessages] = useState<MessageData[]>([])

  const handleLogin = (data: UserData) => {
    setUserData(data)
    // Filter messages for this user
    const filteredMessages = messages.filter(msg => 
      msg.recipientName === data.name || msg.recipientPhone === data.phone
    )
    setUserMessages(filteredMessages)
    setCurrentView('user')
  }

  const handleAdminAccess = () => {
    setShowAdminCodeModal(true)
  }

  const handleCodeSubmit = (code: string) => {
    if (code === '$$$$') {
      setShowAdminCodeModal(false)
      setShowPasswordModal(true)
    } else {
      alert('رمز خاطئ!')
    }
  }

  const handlePasswordSubmit = (password: string, panel: 'admin' | 'support') => {
    const adminPassword = 'a0988'
    const supportPassword = 'ahmed0988634015'
    
    if (panel === 'admin' && password === adminPassword) {
      setShowPasswordModal(false)
      setCurrentView('admin')
    } else if (panel === 'support' && password === supportPassword) {
      setShowPasswordModal(false)
      setCurrentView('support')
    } else {
      alert('كلمة المرور خاطئة!')
    }
  }

  const handleBookingAdd = (booking: Omit<BookingData, 'id'>) => {
    const newBooking: BookingData = {
      ...booking,
      id: Date.now().toString()
    }
    setBookings(prev => [...prev, newBooking])
  }

  const handleMessageSend = (message: Omit<MessageData, 'id'>) => {
    const newMessage: MessageData = {
      ...message,
      id: Date.now().toString()
    }
    setMessages(prev => [...prev, newMessage])
  }

  const handleBackToLogin = () => {
    setCurrentView('login')
    setUserData(null)
    setUserMessages([])
  }

  console.log('App rendering, current view:', currentView)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 font-arabic" dir="rtl">
      {currentView === 'login' && (
        <LoginPage 
          onLogin={handleLogin} 
          onAdminAccess={handleAdminAccess}
        />
      )}
      
      {currentView === 'user' && userData && (
        <UserDashboard 
          userData={userData}
          messages={userMessages}
          onBookingAdd={handleBookingAdd}
          onBackToLogin={handleBackToLogin}
        />
      )}
      
      {currentView === 'admin' && (
        <AdminDashboard 
          bookings={bookings}
          setBookings={setBookings}
          onMessageSend={handleMessageSend}
          onBackToLogin={handleBackToLogin}
        />
      )}
      
      {currentView === 'support' && (
        <TechSupportDashboard 
          onBackToLogin={handleBackToLogin}
        />
      )}

      <AdminCodeModal
        isOpen={showAdminCodeModal}
        onClose={() => setShowAdminCodeModal(false)}
        onSubmit={handleCodeSubmit}
        onSelectPanel={setSelectedPanel}
      />

      <AdminPasswordModal
        isOpen={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
        onSubmit={handlePasswordSubmit}
        selectedPanel={selectedPanel}
      />

      <WhatsAppButton />
      <Toaster />
    </div>
  )
}

export default App