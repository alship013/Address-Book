import React, { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { Contact } from '../types/contact'
import { PlusIcon, MagnifyingGlassIcon, PencilIcon, TrashIcon, EnvelopeIcon, PhoneIcon, DocumentPlusIcon } from '@heroicons/react/24/outline'
import { ContactForm } from './ContactForm'
import { SeedDataModal } from './SeedDataModal'
import { seedDatabase } from '../utils/seedData'
import { useTheme } from '../contexts/ThemeContext'

interface AddressBookProps {
  className?: string
}

export const AddressBook: React.FC<AddressBookProps> = ({ className = '' }) => {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [showSeedModal, setShowSeedModal] = useState(false)
  const [seedingLoading, setSeedingLoading] = useState(false)
  const [editingContact, setEditingContact] = useState<Contact | null>(null)
  const { theme } = useTheme()
  const [formData, setFormData] = useState<Partial<Contact>>({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    company: '',
    job_title: '',
    address: '',
    city: '',
    state: '',
    postal_code: '',
    country: '',
    birthday: '',
    notes: ''
  })

  useEffect(() => {
    fetchContacts()
  }, [])

  const fetchContacts = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .eq('user_id', user.id)
        .order('last_name', { ascending: true })

      if (error) throw error
      setContacts(data || [])
    } catch (error) {
      console.error('Error fetching contacts:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredContacts = contacts.filter(contact =>
    `${contact.first_name} ${contact.last_name} ${contact.email || ''} ${contact.company || ''}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  )

  const handleEdit = (contact: Contact) => {
    setEditingContact(contact)
    setFormData(contact)
    setShowAddModal(true)
  }

  const handleFormSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      if (editingContact) {
        // Update existing contact
        const { error } = await supabase
          .from('contacts')
          .update(formData)
          .eq('id', editingContact.id)
          .eq('user_id', user.id)

        if (error) throw error
      } else {
        // Create new contact
        const { error } = await supabase
          .from('contacts')
          .insert({ ...formData, user_id: user.id })

        if (error) throw error
      }

      await fetchContacts()
      setShowAddModal(false)
      setEditingContact(null)
      setFormData({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        company: '',
        job_title: '',
        address: '',
        city: '',
        state: '',
        postal_code: '',
        country: '',
        birthday: '',
        notes: ''
      })
    } catch (error) {
      console.error('Error saving contact:', error)
    }
  }, [editingContact, formData])

  const handleFormCancel = useCallback(() => {
    setShowAddModal(false)
    setEditingContact(null)
    setFormData({
      first_name: '',
      last_name: '',
      email: '',
      phone: '',
      company: '',
      job_title: '',
      address: '',
      city: '',
      state: '',
      postal_code: '',
      country: '',
      birthday: '',
      notes: ''
    })
  }, [])

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this contact?')) return

    try {
      const { error } = await supabase
        .from('contacts')
        .delete()
        .eq('id', id)

      if (error) throw error
      await fetchContacts()
    } catch (error) {
      console.error('Error deleting contact:', error)
    }
  }

  const handleWhatsApp = (phoneNumber: string) => {
    // Remove all non-digit characters from phone number
    const cleanPhone = phoneNumber.replace(/\D/g, '')
    if (cleanPhone) {
      const whatsappUrl = `https://wa.me/${cleanPhone}`
      window.open(whatsappUrl, '_blank')
    }
  }

  const handleEmail = (email: string) => {
    const mailtoUrl = `mailto:${email}`
    window.location.href = mailtoUrl
  }

  const handleSeedData = async (count: number) => {
    setSeedingLoading(true)
    try {
      const result = await seedDatabase(count)
      if (result.success) {
        setShowSeedModal(false)
        await fetchContacts() // Refresh the contacts list
      } else {
        alert(`Error adding dummy data: ${result.error}`)
      }
    } catch (error) {
      console.error('Error seeding data:', error)
      alert('An error occurred while adding dummy data.')
    } finally {
      setSeedingLoading(false)
    }
  }

  return (
    <div className={`max-w-6xl mx-auto p-6 ${className}`}>
      <div className={`rounded-lg shadow-sm transition-colors duration-300 ${
        theme === 'dark' ? 'bg-gray-800' : 'bg-white'
      }`}>
        {/* Header */}
        <div className={`p-6 border-b transition-colors duration-300 ${
          theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <h1 className={`text-2xl font-bold transition-colors duration-300 ${
              theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
            }`}>
              Address Book
            </h1>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowSeedModal(true)}
                className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors text-sm ${
                  theme === 'dark'
                    ? 'bg-gray-700 text-white hover:bg-gray-600'
                    : 'bg-gray-600 text-white hover:bg-gray-700'
                }`}
                title="Add dummy contacts"
              >
                <DocumentPlusIcon className="w-4 h-4" />
                Seed Data
              </button>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
              >
                <PlusIcon className="w-5 h-5" />
                Add Contact
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <MagnifyingGlassIcon className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-400'
            }`} />
            <input
              type="text"
              placeholder="Search contacts..."
              className={`w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors duration-300 ${
                theme === 'dark'
                  ? 'bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-400'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
              }`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Contacts List */}
        <div className={`divide-y transition-colors duration-300 ${
          theme === 'dark' ? 'divide-gray-700' : 'divide-gray-200'
        }`}>
          {loading ? (
            <div className={`p-8 text-center transition-colors duration-300 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
            }`}>
              Loading contacts...
            </div>
          ) : filteredContacts.length === 0 ? (
            <div className={`p-8 text-center transition-colors duration-300 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
            }`}>
              {searchTerm ? 'No contacts found matching your search.' : 'No contacts yet. Add your first contact!'}
            </div>
          ) : (
            filteredContacts.map((contact) => (
              <div key={contact.id} className={`p-6 transition-colors duration-300 ${
                theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
              }`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className={`text-lg font-semibold transition-colors duration-300 ${
                        theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
                      }`}>
                        {contact.first_name} {contact.last_name}
                      </h3>
                      {contact.company && (
                        <span className={`text-sm transition-colors duration-300 ${
                          theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
                        }`}>• {contact.company}</span>
                      )}
                    </div>

                    <div className={`space-y-1 text-sm transition-colors duration-300 ${
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {contact.email && (
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Email:</span>
                          <a href={`mailto:${contact.email}`} className="text-primary-600 hover:underline">
                            {contact.email}
                          </a>
                        </div>
                      )}
                      {contact.phone && (
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Phone:</span>
                          <a href={`tel:${contact.phone}`} className="text-primary-600 hover:underline">
                            {contact.phone}
                          </a>
                        </div>
                      )}
                      {contact.job_title && (
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Title:</span>
                          <span>{contact.job_title}</span>
                        </div>
                      )}
                      {(contact.address || contact.city || contact.state || contact.postal_code) && (
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Address:</span>
                          <span>
                            {[contact.address, contact.city, contact.state, contact.postal_code]
                              .filter(Boolean)
                              .join(', ')}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {contact.phone && (
                      <button
                        onClick={() => handleWhatsApp(contact.phone!)}
                        className={`p-2 rounded-md transition-colors ${
                          theme === 'dark'
                            ? 'text-gray-400 hover:text-green-400 hover:bg-green-900/20'
                            : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
                        }`}
                        title="Send WhatsApp message"
                      >
                        <PhoneIcon className="w-4 h-4" />
                      </button>
                    )}
                    {contact.email && (
                      <button
                        onClick={() => handleEmail(contact.email!)}
                        className={`p-2 rounded-md transition-colors ${
                          theme === 'dark'
                            ? 'text-gray-400 hover:text-blue-400 hover:bg-blue-900/20'
                            : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                        }`}
                        title="Send email"
                      >
                        <EnvelopeIcon className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => handleEdit(contact)}
                      className={`p-2 rounded-md transition-colors ${
                        theme === 'dark'
                          ? 'text-gray-400 hover:text-primary-400 hover:bg-primary-900/20'
                          : 'text-gray-600 hover:text-primary-600 hover:bg-primary-50'
                      }`}
                      title="Edit contact"
                    >
                      <PencilIcon className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(contact.id)}
                      className={`p-2 rounded-md transition-colors ${
                        theme === 'dark'
                          ? 'text-gray-400 hover:text-red-400 hover:bg-red-900/20'
                          : 'text-gray-600 hover:text-red-600 hover:bg-red-50'
                      }`}
                      title="Delete contact"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {showAddModal && (
        <ContactForm
          editingContact={editingContact}
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      )}

      {showSeedModal && (
        <SeedDataModal
          isOpen={showSeedModal}
          onClose={() => setShowSeedModal(false)}
          onConfirm={handleSeedData}
          loading={seedingLoading}
        />
      )}
    </div>
  )
}