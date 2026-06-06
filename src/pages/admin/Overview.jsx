import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import {
  Users, TrendingUp, Target, UserCheck, FileText,
  UserPlus, FileBarChart, Settings, MessageCircle,
} from 'lucide-react'
import PageTransition from '../../components/PageTransition'
import StatCard from '../../components/StatCard'
import Avatar from '../../components/Avatar'
import Badge from '../../components/Badge'
import { adminStats, staff } from '../../data/mockData'

// Map staff color names to avatar background classes.
const STAFF_COLORS = {
  green: 'bg-[#0D9488]',
  purple: 'bg-purple-600',
  blue: 'bg-blue-600',
  orange: 'bg-orange-500',
}

// Quick-action buttons config.
const QUICK_ACTIONS = [
  { label: 'Add New Staff', icon: UserPlus },
  { label: 'Generate Monthly Report', icon: FileBarChart },
  { label: 'Clinic Settings', icon: Settings },
  { label: 'WhatsApp Bot Settings', icon: MessageCircle },
]

export default function Overview() {
  return (
    <PageTransition>
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-[#1E293B]">Admin Dashboard</h2>
        <p className="text-sm text-[#64748B]">Clinic performance at a glance</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <StatCard label="Today's Patients" value={adminStats.todayPatients} icon={Users} delay={0} />
        <StatCard
          label="Revenue Today" value={adminStats.revenue} prefix="Rs. "
          icon={TrendingUp} iconColor="text-[#0D9488]" iconBg="bg-[#0D9488]/10" delay={0.05}
        />
        <StatCard
          label="Target" value={adminStats.targetRevenue} prefix="Rs. "
          icon={Target} iconColor="text-[#1B3A6B]" iconBg="bg-[#1B3A6B]/10"
          progress={{ current: adminStats.revenue, target: adminStats.targetRevenue }} delay={0.1}
        />
        <StatCard
          label="Active Staff" value={adminStats.activeStaff}
          icon={UserCheck} iconColor="text-[#166534]" iconBg="bg-[#DCFCE7]" delay={0.15}
        />
        <StatCard
          label="Prescriptions" value={adminStats.prescriptionsToday}
          icon={FileText} iconColor="text-purple-600" iconBg="bg-purple-100" delay={0.2}
        />
      </div>

      {/* Charts */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Weekly patients bar chart */}
        <div className="cf-card">
          <h3 className="mb-4 font-semibold text-[#1E293B]">Weekly Patients</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={adminStats.weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <Tooltip
                cursor={{ fill: '#F1F5F9' }}
                contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0', fontSize: 13 }}
              />
              <Bar dataKey="patients" fill="#1B3A6B" radius={[6, 6, 0, 0]} barSize={28} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly revenue line chart */}
        <div className="cf-card">
          <h3 className="mb-4 font-semibold text-[#1E293B]">Weekly Revenue</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={adminStats.weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0', fontSize: 13 }}
                formatter={(v) => [`Rs. ${v.toLocaleString('en-PK')}`, 'Revenue']}
              />
              <Line
                type="monotone" dataKey="revenue" stroke="#0D9488" strokeWidth={3}
                dot={{ r: 4, fill: '#0D9488' }} activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Staff + quick actions */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Staff on duty */}
        <div className="cf-card">
          <h3 className="mb-4 font-semibold text-[#1E293B]">Staff on Duty</h3>
          <div className="space-y-3">
            {staff.map((s) => (
              <div key={s.name} className="flex items-center gap-3">
                <Avatar initials={s.initials} color={STAFF_COLORS[s.color]} size="sm" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#1E293B]">{s.name}</p>
                  <p className="text-xs text-[#64748B]">{s.role}</p>
                </div>
                <Badge status={s.status === 'On Duty' ? 'Done' : 'Waiting'}>{s.status}</Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="cf-card">
          <h3 className="mb-4 font-semibold text-[#1E293B]">Quick Actions</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {QUICK_ACTIONS.map(({ label, icon: Icon }) => (
              <button
                key={label}
                className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3
                           text-left text-sm font-medium text-[#1E293B] transition hover:border-[#0D9488] hover:shadow-sm"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1B3A6B]/10 text-[#1B3A6B]">
                  <Icon size={17} />
                </span>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
