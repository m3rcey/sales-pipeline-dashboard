import { useState } from 'react'
import { Plus, X, TrendingUp, Calendar, Phone, Mail, CheckCircle2 } from 'lucide-react'

interface Lead {
  id: string
  name: string
  phone: string
  email: string
  product: string
  price: number
  source: string
  notes: string
  createdAt: string
  lastContact: string
  daysInStage: number
}

interface Stage {
  id: string
  name: string
  color: string
  leads: Lead[]
}

const initialStages: Stage[] = [
  { id: 'new', name: 'New Leads', color: '#3b82f6', leads: [] },
  { id: 'contacted', name: 'Contacted', color: '#8b5cf6', leads: [] },
  { id: 'qualified', name: 'Qualified', color: '#f59e0b', leads: [] },
  { id: 'proposal', name: 'Proposal', color: '#06b6d4', leads: [] },
  { id: 'negotiation', name: 'Negotiation', color: '#ec4899', leads: [] },
  { id: 'closed', name: 'Closed Won', color: '#22c55e', leads: [] },
]

const sampleLeads: Lead[] = [
  { id: '1', name: 'Sarah Johnson', phone: '555-0101', email: 'sarah@email.com', product: ' Saatva Classic King', price: 2499, source: 'Website', notes: 'Replacing 8-year-old mattress. Back sleeper.', createdAt: '2026-02-20', lastContact: '2026-02-21', daysInStage: 2 },
  { id: '2', name: 'Mike Chen', phone: '555-0102', email: 'mchen@email.com', product: 'Loom & Leaf Queen', price: 1899, source: 'Referral', notes: 'Hot couple, ready to buy today.', createdAt: '2026-02-19', lastContact: '2026-02-21', daysInStage: 3 },
  { id: '3', name: 'Emily Davis', phone: '555-0103', email: 'emily.d@email.com', product: 'Zenhaven Twin XL', price: 1299, source: 'Showroom', notes: 'First-time mattress buyer. Needs education.', createdAt: '2026-02-18', lastContact: '2026-02-20', daysInStage: 4 },
  { id: '4', name: 'James Wilson', phone: '555-0104', email: 'jwilson@email.com', product: 'Saatva HD California King', price: 3499, source: 'Website', notes: 'Heavy person, needs extra support. Budget not an issue.', createdAt: '2026-02-15', lastContact: '2026-02-19', daysInStage: 5 },
  { id: '5', name: 'Lisa Brown', phone: '555-0105', email: 'lbrown@email.com', product: 'Loom & Leaf King', price: 2299, source: 'Google Ads', notes: 'Comparing with Casper. Need to follow up.', createdAt: '2026-02-10', lastContact: '2026-02-18', daysInStage: 6 },
]

function App() {
  const [stages, setStages] = useState<Stage[]>(() => {
    const result = [...initialStages]
    result[0].leads = sampleLeads.slice(0, 2)
    result[1].leads = sampleLeads.slice(2, 4)
    result[2].leads = sampleLeads.slice(4, 5)
    return result
  })
  const [draggedLead, setDraggedLead] = useState<{ lead: Lead; stageId: string } | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [newLead, setNewLead] = useState<Partial<Lead>>({
    name: '',
    phone: '',
    email: '',
    product: '',
    price: 0,
    source: 'Website',
    notes: '',
  })

  const handleDragStart = (lead: Lead, stageId: string) => {
    setDraggedLead({ lead, stageId })
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (targetStageId: string) => {
    if (!draggedLead) return
    
    setStages(prev => prev.map(stage => {
      if (stage.id === draggedLead.stageId) {
        return { ...stage, leads: stage.leads.filter(l => l.id !== draggedLead.lead.id) }
      }
      if (stage.id === targetStageId) {
        const updatedLead = { ...draggedLead.lead, daysInStage: 0 }
        return { ...stage, leads: [...stage.leads, updatedLead] }
      }
      return stage
    }))
    setDraggedLead(null)
  }

  const handleAddLead = () => {
    if (!newLead.name || !newLead.product) return
    
    const lead: Lead = {
      id: Date.now().toString(),
      name: newLead.name,
      phone: newLead.phone || '',
      email: newLead.email || '',
      product: newLead.product,
      price: newLead.price || 0,
      source: newLead.source || 'Website',
      notes: newLead.notes || '',
      createdAt: new Date().toISOString().split('T')[0],
      lastContact: new Date().toISOString().split('T')[0],
      daysInStage: 0,
    }
    
    setStages(prev => prev.map(stage => {
      if (stage.id === 'new') {
        return { ...stage, leads: [...stage.leads, lead] }
      }
      return stage
    }))
    
    setNewLead({ name: '', phone: '', email: '', product: '', price: 0, source: 'Website', notes: '' })
    setShowAddModal(false)
  }

  const totalPipeline = stages.slice(0, -1).reduce((sum, stage) => 
    sum + stage.leads.reduce((s, l) => s + l.price, 0), 0
  )
  const totalLeads = stages.slice(0, -1).reduce((sum, stage) => sum + stage.leads.length, 0)
  const closedWon = stages.find(s => s.id === 'closed')?.leads.reduce((sum, l) => sum + l.price, 0) || 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-[1800px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">Sales Pipeline</h1>
              <p className="text-sm text-slate-500">Mattress Sales Tracker</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex gap-8">
              <div className="text-center">
                <p className="text-2xl font-bold text-indigo-600">${totalPipeline.toLocaleString()}</p>
                <p className="text-xs text-slate-500">Pipeline Value</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-slate-700">{totalLeads}</p>
                <p className="text-xs text-slate-500">Active Leads</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">${closedWon.toLocaleString()}</p>
                <p className="text-xs text-slate-500">Closed Won</p>
              </div>
            </div>
            
            <button 
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Lead
            </button>
          </div>
        </div>
      </header>

      {/* Pipeline Board */}
      <main className="p-6 overflow-x-auto">
        <div className="flex gap-4 min-w-max">
          {stages.map(stage => (
            <div 
              key={stage.id}
              className="w-72 flex-shrink-0"
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(stage.id)}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: stage.color }} />
                  <h3 className="font-semibold text-slate-700">{stage.name}</h3>
                  <span className="bg-slate-200 text-slate-600 text-xs px-2 py-0.5 rounded-full">
                    {stage.leads.length}
                  </span>
                </div>
                <span className="text-sm text-slate-500">
                  ${stage.leads.reduce((s, l) => s + l.price, 0).toLocaleString()}
                </span>
              </div>
              
              <div className="space-y-3">
                {stage.leads.map(lead => (
                  <div
                    key={lead.id}
                    draggable
                    onDragStart={() => handleDragStart(lead, stage.id)}
                    onClick={() => setSelectedLead(lead)}
                    className="bg-white rounded-lg border border-slate-200 p-4 cursor-grab hover:shadow-md hover:border-indigo-300 transition-all active:cursor-grabbing"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-slate-800">{lead.name}</h4>
                      <span className="text-lg font-bold text-green-600">${lead.price.toLocaleString()}</span>
                    </div>
                    <p className="text-sm text-slate-600 mb-2">{lead.product}</p>
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {lead.daysInStage}d
                      </span>
                      <span className="bg-slate-100 px-2 py-0.5 rounded">{lead.source}</span>
                    </div>
                  </div>
                ))}
                
                {stage.leads.length === 0 && (
                  <div className="border-2 border-dashed border-slate-200 rounded-lg p-8 text-center text-slate-400 text-sm">
                    Drop leads here
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Add Lead Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-800">Add New Lead</h2>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Customer Name *</label>
                <input
                  type="text"
                  value={newLead.name}
                  onChange={e => setNewLead({ ...newLead, name: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="John Smith"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    value={newLead.phone}
                    onChange={e => setNewLead({ ...newLead, phone: e.target.value })}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="555-0100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={newLead.email}
                    onChange={e => setNewLead({ ...newLead, email: e.target.value })}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="john@email.com"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Product *</label>
                <input
                  type="text"
                  value={newLead.product}
                  onChange={e => setNewLead({ ...newLead, product: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Saatva Classic King"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Price ($)</label>
                  <input
                    type="number"
                    value={newLead.price}
                    onChange={e => setNewLead({ ...newLead, price: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="2499"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Source</label>
                  <select
                    value={newLead.source}
                    onChange={e => setNewLead({ ...newLead, source: e.target.value })}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    <option>Website</option>
                    <option>Showroom</option>
                    <option>Referral</option>
                    <option>Google Ads</option>
                    <option>Facebook</option>
                    <option>Phone</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Notes</label>
                <textarea
                  value={newLead.notes}
                  onChange={e => setNewLead({ ...newLead, notes: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  rows={3}
                  placeholder="Any relevant notes about this lead..."
                />
              </div>
              
              <button
                onClick={handleAddLead}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-medium transition-colors"
              >
                Add Lead
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lead Detail Modal */}
      {selectedLead && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-2xl">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-slate-800">{selectedLead.name}</h2>
                <p className="text-green-600 font-semibold">${selectedLead.price.toLocaleString()}</p>
              </div>
              <button onClick={() => setSelectedLead(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                  <Phone className="w-4 h-4 text-slate-500" />
                  <span className="text-sm text-slate-700">{selectedLead.phone || 'N/A'}</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                  <Mail className="w-4 h-4 text-slate-500" />
                  <span className="text-sm text-slate-700">{selectedLead.email || 'N/A'}</span>
                </div>
              </div>
              
              <div className="p-4 bg-indigo-50 rounded-lg">
                <p className="text-sm text-indigo-600 font-medium mb-1">Product</p>
                <p className="text-lg font-semibold text-indigo-900">{selectedLead.product}</p>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-1 p-3 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500 mb-1">Source</p>
                  <p className="font-medium text-slate-700">{selectedLead.source}</p>
                </div>
                <div className="flex-1 p-3 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500 mb-1">Created</p>
                  <p className="font-medium text-slate-700">{selectedLead.createdAt}</p>
                </div>
                <div className="flex-1 p-3 bg-slate-50 rounded-lg">
                  <p className="text-xs text-slate-500 mb-1">Last Contact</p>
                  <p className="font-medium text-slate-700">{selectedLead.lastContact}</p>
                </div>
              </div>
              
              {selectedLead.notes && (
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-sm text-amber-800">{selectedLead.notes}</p>
                </div>
              )}
              
              <div className="flex gap-3 pt-4">
                <button className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-medium transition-colors">
                  <CheckCircle2 className="w-4 h-4" />
                  Mark Closed
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 rounded-lg font-medium transition-colors">
                  <Phone className="w-4 h-4" />
                  Call
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
