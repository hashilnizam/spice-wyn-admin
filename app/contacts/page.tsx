"use client"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { Contact, Mail, Phone, MapPin, Star } from "lucide-react"

const contacts = [
  { name: "John Smith", email: "john@example.com", phone: "+1 234 567 8900", location: "New York, USA", starred: true },
  { name: "Emma Johnson", email: "emma@example.com", phone: "+1 234 567 8901", location: "Los Angeles, USA", starred: false },
  { name: "Michael Brown", email: "michael@example.com", phone: "+1 234 567 8902", location: "Chicago, USA", starred: true },
  { name: "Sarah Davis", email: "sarah@example.com", phone: "+1 234 567 8903", location: "Houston, USA", starred: false },
  { name: "David Wilson", email: "david@example.com", phone: "+1 234 567 8904", location: "Phoenix, USA", starred: true },
  { name: "Lisa Anderson", email: "lisa@example.com", phone: "+1 234 567 8905", location: "Philadelphia, USA", starred: false },
]

export default function ContactsPage() {
  return (
    <LayoutWrapper>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Contacts</h1>
            <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-gray-400">
              <span>Dashboard</span>
              <span>›</span>
              <span className="text-blue-500">Contacts</span>
            </div>
          </div>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">
            Add Contact
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <Contact className="text-blue-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">245</p>
            <p className="text-sm text-gray-400 mt-1">Total Contacts</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <Star className="text-yellow-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">42</p>
            <p className="text-sm text-gray-400 mt-1">Starred Contacts</p>
          </div>
          <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-5">
            <Mail className="text-green-500 mb-3" size={24} />
            <p className="text-2xl font-bold text-white">18</p>
            <p className="text-sm text-gray-400 mt-1">New This Month</p>
          </div>
        </div>

        <div className="bg-[#1a1d2e] border border-gray-800 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Contact List</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {contacts.map((contact, index) => (
              <div key={index} className="p-5 bg-gray-800/30 border border-gray-800 rounded-lg hover:shadow-lg transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {contact.name.charAt(0)}
                  </div>
                  <button className="p-1 hover:bg-gray-700 rounded text-gray-400 hover:text-yellow-500">
                    <Star size={18} fill={contact.starred ? "currentColor" : "none"} />
                  </button>
                </div>
                <h3 className="text-base font-semibold text-white mb-3">{contact.name}</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Mail size={14} />
                    <span className="truncate">{contact.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Phone size={14} />
                    <span>{contact.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <MapPin size={14} />
                    <span>{contact.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </LayoutWrapper>
  )
}
