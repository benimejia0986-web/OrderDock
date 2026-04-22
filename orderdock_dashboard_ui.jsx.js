'use client'
import React from 'react'

export default function OrderDockDashboardUI() {
  const [selectedOrder, setSelectedOrder] = React.useState(null)
  const [showAddOrder, setShowAddOrder] = React.useState(false)

  const stats = [
    { label: 'Total Orders', value: '128', sub: '↑ 12% from last week', icon: '📦', tint: 'from-violet-500 to-violet-600' },
    { label: 'Orders This Week', value: '42', sub: '↑ 8% from last week', icon: '🗓️', tint: 'from-blue-500 to-blue-600' },
    { label: 'Delivered', value: '96', sub: '↑ 15% from last week', icon: '✅', tint: 'from-emerald-500 to-emerald-600' },
    { label: 'Pending Payment', value: '12', sub: '↓ 5% from last week', icon: '💰', tint: 'from-amber-500 to-orange-500' },
    { label: "Today's Orders", value: '8', sub: '2 in progress', icon: '⏱️', tint: 'from-pink-500 to-fuchsia-500' },
  ]

  const columns = [
    {
      day: 'Mon',
      date: 'May 18',
      count: 6,
      orders: [
        { id: 'ORD-2025-048', customer: 'Sarah Johnson', details: 'Grilled Chicken Bowl', amount: '$84', status: 'Paid', time: '10:00 AM' },
        { id: 'ORD-2025-049', customer: 'Michael Brown', details: 'Beef & Rice Bowl', amount: '$62', status: 'Paid', time: '12:30 PM' },
        { id: 'ORD-2025-050', customer: 'Emily Davis', details: 'Salmon Salad', amount: '$58', status: 'Pending', time: '2:00 PM' },
      ],
    },
    {
      day: 'Tue',
      date: 'May 19',
      count: 7,
      orders: [
        { id: 'ORD-2025-051', customer: 'David Wilson', details: 'Chicken Burrito Bowl', amount: '$91', status: 'Paid', time: '9:00 AM' },
        { id: 'ORD-2025-052', customer: 'Jessica Martinez', details: 'Veggie Power Bowl', amount: '$76', status: 'Paid', time: '11:30 AM' },
        { id: 'ORD-2025-053', customer: 'Chris Anderson', details: 'Teriyaki Chicken Bowl', amount: '$70', status: 'Pending', time: '1:00 PM' },
      ],
    },
    {
      day: 'Wed',
      date: 'May 20',
      count: 8,
      orders: [
        { id: 'ORD-2025-054', customer: 'Amanda Taylor', details: 'Greek Chicken Bowl', amount: '$68', status: 'Paid', time: '9:30 AM' },
        { id: 'ORD-2025-055', customer: 'Daniel Thomas', details: 'Beef & Broccoli Bowl', amount: '$74', status: 'Paid', time: '12:00 PM' },
        { id: 'ORD-2025-056', customer: 'Olivia Jackson', details: 'Quinoa Buddha Bowl', amount: '$64', status: 'Paid', time: '2:30 PM' },
      ],
    },
    {
      day: 'Thu',
      date: 'May 21',
      count: 10,
      orders: [
        { id: 'ORD-2025-057', customer: 'Matthew White', details: 'Spicy Chicken Bowl', amount: '$80', status: 'Paid', time: '9:30 AM' },
        { id: 'ORD-2025-058', customer: 'Sophia Harris', details: 'Turkey Avocado Bowl', amount: '$72', status: 'Pending', time: '11:00 AM' },
        { id: 'ORD-2025-059', customer: 'Ryan Martin', details: 'Steak & Veggies Bowl', amount: '$88', status: 'Paid', time: '1:30 PM' },
      ],
    },
    {
      day: 'Fri',
      date: 'May 22',
      count: 7,
      orders: [
        { id: 'ORD-2025-060', customer: 'Brittany Lee', details: 'Chicken Caesar Salad', amount: '$54', status: 'Paid', time: '9:30 AM' },
        { id: 'ORD-2025-061', customer: 'Joshua Thompson', details: 'Buffalo Chicken Bowl', amount: '$78', status: 'Paid', time: '12:30 PM' },
        { id: 'ORD-2025-062', customer: 'Lauren Garcia', details: 'Mediterranean Bowl', amount: '$66', status: 'Pending', time: '2:00 PM' },
      ],
    },
    {
      day: 'Sat',
      date: 'May 23',
      count: 4,
      orders: [
        { id: 'ORD-2025-063', customer: 'Andrew Clark', details: 'Pesto Chicken Bowl', amount: '$71', status: 'Paid', time: '10:00 AM' },
        { id: 'ORD-2025-064', customer: 'Megan Lewis', details: 'Vegan Power Bowl', amount: '$63', status: 'Paid', time: '12:00 PM' },
        { id: 'ORD-2025-065', customer: 'Nicholas Walker', details: 'BBQ Chicken Bowl', amount: '$75', status: 'Paid', time: '2:00 PM' },
      ],
    },
  ]

  const recentActivity = [
    { title: 'Order ORD-2025-046 delivered', sub: '2 min ago', dot: 'bg-emerald-500' },
    { title: 'New order ORD-2025-066', sub: '1h ago', dot: 'bg-blue-500' },
    { title: 'Payment received', sub: '2h ago', dot: 'bg-amber-500' },
    { title: 'Order ORD-2025-047 status updated', sub: '3h ago', dot: 'bg-violet-500' },
  ]

  const statusClasses = {
    Paid: 'bg-emerald-500/20 text-emerald-300',
    Pending: 'bg-amber-500/20 text-amber-300',
  }

  return (
    <div className="min-h-screen bg-[#030816] text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.18),_transparent_22%),radial-gradient(circle_at_70%_20%,_rgba(139,92,246,0.16),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.10),_transparent_20%),linear-gradient(to_bottom,_#030816,_#081122)]" />

      <div className="flex min-h-screen">
        <aside className="hidden w-64 border-r border-white/10 bg-[#081122]/90 lg:block">
          <div className="flex h-full flex-col p-4">
            <div className="flex items-center gap-3 px-2 py-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-lg">◈</div>
              <div className="text-2xl font-bold tracking-tight">OrderDock</div>
            </div>

            <nav className="mt-6 space-y-2 text-sm">
              {[
                ['Dashboard', true],
                ['Orders', false],
                ['Customers', false],
                ['Calendar', false],
                ['Payments', false],
                ['Reports', false],
                ['Settings', false],
              ].map(([label, active]) => (
                <button
                  key={label}
                  className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 transition ${
                    active ? 'bg-[#5b34d6] text-white shadow-lg shadow-[#5b34d6]/30' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="text-base">•</span>
                  <span>{label}</span>
                </button>
              ))}
            </nav>

            <div className="mt-auto rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-[#241d56] to-[#101a31] p-4 shadow-xl shadow-black/20">
              <p className="text-sm text-slate-300">Current Plan</p>
              <p className="mt-2 text-4xl font-bold tracking-tight">Pro</p>
              <p className="mt-2 text-sm text-slate-400">Renews on June 24, 2025</p>
              <button className="mt-5 w-full rounded-2xl border border-white/10 bg-[#121d33] px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                Manage Plan
              </button>
            </div>
          </div>
        </aside>

        <main className="flex-1">
          <header className="border-b border-white/10 bg-[#07101f]/75 px-6 py-4 backdrop-blur-xl lg:px-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h1 className="text-4xl font-bold tracking-tight">Good morning, Alex! 👋</h1>
                <p className="mt-2 text-slate-400">Here&apos;s what&apos;s happening with your orders today.</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden items-center rounded-2xl border border-white/10 bg-[#0a1326] px-4 py-3 text-sm text-slate-300 shadow-inner shadow-black/20 md:flex">
                  <span className="mr-3">🔎</span>
                  <input className="w-80 bg-transparent outline-none placeholder:text-slate-500" placeholder="Search orders, customers..." />
                </div>
                <button className="rounded-2xl bg-[#5b34d6] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#5b34d6]/30 transition hover:bg-[#6a42ec]">
                  + Add Order
                </button>
              </div>
            </div>
          </header>

          <div className="px-6 py-8 lg:px-8">
            <section className="grid gap-4 xl:grid-cols-5">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-[1.75rem] border border-white/10 bg-[#10192e]/95 p-5 shadow-xl shadow-black/20">
                  <div className="flex items-start gap-4">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.tint} text-2xl shadow-lg shadow-black/20`}>
                      {stat.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm text-slate-400">{stat.label}</p>
                      <p className="mt-2 text-4xl font-bold tracking-tight">{stat.value}</p>
                      <p className="mt-2 text-sm text-slate-400">{stat.sub}</p>
                    </div>
                  </div>
                </div>
              ))}
            </section>

            <section className="mt-5 grid gap-4 xl:grid-cols-[1.55fr_0.34fr]">
              <div className="rounded-[2rem] border border-white/10 bg-[#0c162c]/95 p-5 shadow-2xl shadow-black/25">
                <div className="flex flex-col gap-4 border-b border-white/10 pb-5 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h2 className="text-3xl font-bold tracking-tight">Weekly Delivery Board</h2>
                    <p className="mt-2 text-slate-400">May 18 – May 24, 2025</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="rounded-2xl border border-white/10 bg-[#10192e] px-5 py-3 text-sm font-medium text-white">Today</button>
                    <button className="rounded-2xl border border-white/10 bg-[#10192e] px-4 py-3 text-white">‹</button>
                    <button className="rounded-2xl border border-white/10 bg-[#10192e] px-4 py-3 text-white">›</button>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 2xl:grid-cols-6">
                  {columns.map((column) => (
                    <div key={column.day} className="rounded-[1.5rem] border border-white/10 bg-[#0f1a31] p-3 shadow-lg shadow-black/20">
                      <div className="mb-4 flex items-start justify-between">
                        <div>
                          <h3 className="text-3xl font-bold leading-none">{column.day}</h3>
                          <p className="mt-2 text-sm text-slate-400">{column.date}</p>
                        </div>
                        <span className="rounded-xl bg-[#5b34d6] px-3 py-1 text-sm font-semibold text-white">{column.count}</span>
                      </div>

                      <div className="space-y-3">
                        {column.orders.map((order) => (
                          <div key={order.id} className="rounded-2xl border border-white/10 bg-[#16233a] p-4 shadow-md shadow-black/20">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <div className="mb-2 inline-flex rounded-full bg-[#10192e] px-3 py-1 text-[11px] font-medium tracking-wide text-slate-300">
                                  {order.id}
                                </div>
                                <p className="font-semibold text-white">{order.customer}</p>
                                <p className="mt-2 text-sm text-slate-400">{order.details}</p>
                              </div>
                              <button className="text-slate-400 hover:text-white">⋮</button>
                            </div>

                            <div className="mt-4 flex items-center gap-2 text-xs">
                              <span className={`rounded-lg px-3 py-1 font-medium ${statusClasses[order.status]}`}>{order.status}</span>
                              <span className="text-slate-400">◷ {order.time}</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <button className="mt-4 w-full rounded-2xl border border-dashed border-white/10 px-4 py-3 text-sm font-medium text-[#8b5cf6] transition hover:bg-white/5">
                        + Add Order
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-[1.75rem] border border-white/10 bg-[#10192e]/95 p-5 shadow-xl shadow-black/20">
                  <p className="text-sm font-semibold text-white">Today&apos;s Summary</p>
                  <p className="mt-1 text-slate-400">May 18, 2025</p>
                  <div className="mt-5 space-y-3">
                    {[
                      ['Total Orders', '8', 'bg-[#5b34d6]'],
                      ['Delivered', '3', 'bg-[#2563eb]'],
                      ['In Progress', '2', 'bg-[#f59e0b]'],
                      ['Pending', '3', 'bg-[#ec4899]'],
                    ].map(([label, value, color]) => (
                      <div key={label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0b1325] px-4 py-3">
                        <div className="flex items-center gap-3">
                          <span className={`h-3 w-3 rounded-full ${color}`}></span>
                          <span className="text-slate-300">{label}</span>
                        </div>
                        <span className="text-lg font-semibold text-white">{value}</span>
                      </div>
                    ))}
                  </div>
                  <button className="mt-5 w-full rounded-2xl border border-white/10 bg-[#131d33] px-4 py-3 font-medium text-white transition hover:bg-white/10">
                    View Full Report
                  </button>
                </div>

                <div className="rounded-[1.75rem] border border-white/10 bg-[#10192e]/95 p-5 shadow-xl shadow-black/20">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-lg font-semibold text-white">Quick Actions</p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-3">
                    {['Add New Order', 'Add Customer', 'Send SMS Reminder', 'View Calendar'].map((action) => (
                      <button key={action} className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-[#0b1325] px-4 py-4 text-left text-slate-200 transition hover:bg-white/5">
                        <span>{action}</span>
                        <span>›</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-[1.75rem] border border-white/10 bg-[#10192e]/95 p-5 shadow-xl shadow-black/20">
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-semibold text-white">Recent Activity</p>
                    <button className="text-sm text-[#8b5cf6] hover:text-white">View All</button>
                  </div>
                  <div className="mt-4 space-y-4">
                    {recentActivity.map((item) => (
                      <div key={item.title} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#0b1325] p-4">
                        <span className={`mt-1 h-3 w-3 rounded-full ${item.dot}`}></span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-white">{item.title}</p>
                          <p className="mt-1 text-xs text-slate-400">{item.sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}
