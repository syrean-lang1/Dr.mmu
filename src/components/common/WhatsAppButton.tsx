import React from 'react'
import { Button } from '../ui/button'
import { MessageCircle } from 'lucide-react'

export function WhatsAppButton() {
  const phoneNumber = '+963932175450'
  const message = 'مرحباً، أحتاج للمساعدة في موقع عيادة الدكتور مصطفى اليوسف'
  
  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  console.log('WhatsAppButton rendering')

  return (
    <Button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 left-6 w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 shadow-lg hover:shadow-xl transition-all duration-300 z-50 animate-pulse"
      size="icon"
    >
      <MessageCircle className="w-6 h-6 text-white" />
    </Button>
  )
}