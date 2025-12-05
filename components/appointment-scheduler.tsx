"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Clock } from "lucide-react"

interface TimeSlot {
  time: string
  available: boolean
}

const generateTimeSlots = (): TimeSlot[] => {
  const slots: TimeSlot[] = []
  const now = new Date()
  const currentHour = now.getHours()

  for (let i = 9; i < 18; i++) {
    if (i <= currentHour) {
      slots.push({ time: `${i % 12 || 12}:00 ${i >= 12 ? "PM" : "AM"}`, available: false })
    } else {
      slots.push({ time: `${i % 12 || 12}:00 ${i >= 12 ? "PM" : "AM"}`, available: Math.random() > 0.3 })
    }
  }

  return slots
}

export default function AppointmentScheduler() {
  const [selectedDate, setSelectedDate] = useState(new Date(Date.now() + 86400000))
  const [selectedTime, setSelectedTime] = useState("")
  const [showConfirmation, setShowConfirmation] = useState(false)
  const timeSlots = generateTimeSlots()

  const handleDateChange = (days: number) => {
    setSelectedDate(new Date(selectedDate.getTime() + days * 86400000))
    setSelectedTime("")
  }

  const handleBooking = () => {
    if (selectedTime) {
      setShowConfirmation(true)
    }
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })
  }

  return (
    <div className="space-y-6">
      {!showConfirmation ? (
        <>
          <div>
            <label className="block text-sm font-medium mb-3">Select Date</label>
            <div className="flex items-center justify-between gap-4">
              <button onClick={() => handleDateChange(-1)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <ChevronLeft size={20} />
              </button>
              <div className="flex-1 text-center p-3 bg-muted rounded-lg font-semibold">{formatDate(selectedDate)}</div>
              <button onClick={() => handleDateChange(1)} className="p-2 hover:bg-muted rounded-lg transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-3 flex items-center gap-2">
              <Clock size={16} />
              Select Time
            </label>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map((slot, i) => (
                <button
                  key={i}
                  onClick={() => slot.available && setSelectedTime(slot.time)}
                  disabled={!slot.available}
                  className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                    selectedTime === slot.time
                      ? "bg-secondary text-foreground"
                      : slot.available
                        ? "bg-muted text-foreground hover:bg-muted/80"
                        : "bg-muted/50 text-muted-foreground cursor-not-allowed"
                  }`}
                >
                  {slot.time}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleBooking}
            disabled={!selectedTime}
            className="w-full px-6 py-3 bg-secondary text-foreground rounded-lg font-semibold hover:bg-secondary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Confirm Appointment
          </button>
        </>
      ) : (
        <div className="text-center py-8 space-y-4">
          <div className="text-5xl">✓</div>
          <h3 className="text-2xl font-serif font-bold">Appointment Confirmed</h3>
          <p className="text-muted-foreground">
            Your consultation is scheduled for <br />
            <span className="font-semibold text-foreground">
              {formatDate(selectedDate)} at {selectedTime}
            </span>
          </p>
          <p className="text-sm text-muted-foreground">Check your email for confirmation details.</p>
          <button
            onClick={() => {
              setSelectedDate(new Date(Date.now() + 86400000))
              setSelectedTime("")
              setShowConfirmation(false)
            }}
            className="w-full px-6 py-3 border-2 border-secondary text-secondary rounded-lg font-semibold hover:bg-secondary/5 transition-colors"
          >
            Schedule Another Appointment
          </button>
        </div>
      )}
    </div>
  )
}
