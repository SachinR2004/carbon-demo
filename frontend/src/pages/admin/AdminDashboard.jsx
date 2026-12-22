import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/Card';
import api from '../../api/api';
import { Users, Clock, Truck, Activity, CheckCircle2, Leaf, ArrowRight } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalDrivers: 0,
    pendingApprovals: 0,
    fleetVehicles: 2,
    activeTrips: 0,
    totalTrips: 0,
    co2Saved: '0.0 kg'
  });

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        // Fetch pending and approved drivers from SQL backend
        const pendingRes = await api.get('/driver?status=pending');
        const approvedRes = await api.get('/driver?status=approved');
        const fleetList = JSON.parse(localStorage.getItem('fleetVehicles') || '[]');

        setStats({
          totalDrivers: (approvedRes.data || []).length,
          pendingApprovals: (pendingRes.data || []).length,
          fleetVehicles: Math.max(2, fleetList.length),
          activeTrips: 1,
          totalTrips: 4,
          co2Saved: '142.8 kg'
        });
      } catch (err) {
        console.error('Failed to load admin stats:', err);
      }
    };

    fetchAdminStats();
  }, []);

  return (
    <div className="max-w-7xl mx-auto space-y-6 font-sans p-4 sm:p-6 text-slate-800 bg-gradient-to-b from-slate-50/70 via-white to-emerald-50/20 rounded-2xl">
      
      {/* Page Header */}
      <div className="border-b border-slate-200/90 pb-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">System Administration Dashboard</h1>
          <p className="text-xs text-slate-500 mt-0.5">Manage system resources, driver onboarding verification, and telemetry oversight.</p>
        </div>
        <span className="inline-flex items-center gap-1.5 self-start sm:self-auto px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Live Overview
        </span>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        
        <Card className="p-4 rounded-xl border border-slate-200/90 hover:border-blue-300 hover:bg-blue-50/30 hover:shadow-sm transition duration-200 space-y-1.5 bg-white">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Total Drivers</span>
            <span className="w-6 h-6 rounded-md bg-blue-50 text-blue-600 flex items-center justify-center">
              <Users size={14} />
            </span>
          </div>
          <h3 className="text-xl font-bold text-slate-900 font-mono tabular-nums">{stats.totalDrivers}</h3>
        </Card>

        <Card className="p-4 rounded-xl border border-slate-200/90 hover:border-amber-300 hover:bg-amber-50/35 hover:shadow-sm transition duration-200 space-y-1.5 bg-white">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Pending</span>
            <span className="w-6 h-6 rounded-md bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock size={14} />
            </span>
          </div>
          <h3 className="text-xl font-bold text-slate-900 font-mono tabular-nums">{stats.pendingApprovals}</h3>
        </Card>

        <Card className="p-4 rounded-xl border border-slate-200/90 hover:border-sky-300 hover:bg-sky-50/35 hover:shadow-sm transition duration-200 space-y-1.5 bg-white">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Vehicles</span>
            <span className="w-6 h-6 rounded-md bg-sky-50 text-sky-600 flex items-center justify-center">
              <Truck size={14} />
            </span>
          </div>
          <h3 className="text-xl font-bold text-slate-900 font-mono tabular-nums">{stats.fleetVehicles}</h3>
        </Card>

        <Card className="p-4 rounded-xl border border-slate-200/90 hover:border-indigo-300 hover:bg-indigo-50/35 hover:shadow-sm transition duration-200 space-y-1.5 bg-white">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Active Trips</span>
            <span className="w-6 h-6 rounded-md bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Activity size={14} />
            </span>
          </div>
          <h3 className="text-xl font-bold text-slate-900 font-mono tabular-nums">{stats.activeTrips}</h3>
        </Card>

        <Card className="p-4 rounded-xl border border-slate-200/90 hover:border-violet-300 hover:bg-violet-50/35 hover:shadow-sm transition duration-200 space-y-1.5 bg-white">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Total Trips</span>
            <span className="w-6 h-6 rounded-md bg-violet-50 text-violet-600 flex items-center justify-center">
              <CheckCircle2 size={14} />
            </span>
          </div>
          <h3 className="text-xl font-bold text-slate-900 font-mono tabular-nums">{stats.totalTrips}</h3>
        </Card>

        <Card className="p-4 rounded-xl border border-emerald-200/80 bg-emerald-50/40 hover:border-emerald-300 hover:bg-emerald-50/75 hover:shadow-sm transition duration-200 space-y-1.5">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">CO₂ Saved</span>
            <span className="w-6 h-6 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <Leaf size={14} />
            </span>
          </div>
          <h3 className="text-xl font-bold text-emerald-950 font-mono tabular-nums whitespace-nowrap">{stats.co2Saved}</h3>
        </Card>

      </div>

      {/* Quick Navigation */}
      <div className="space-y-3 pt-2">
        <h3 className="text-xs font-bold text-slate-600 uppercase tracking-wider">Quick Navigation</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link to="/admin/approvals" className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl">
            <Card className="p-5 rounded-xl border border-slate-200/90 hover:border-blue-300 hover:bg-blue-50/35 hover:-translate-y-0.5 active:translate-y-0 transition duration-200 cursor-pointer group bg-white shadow-xs hover:shadow-md flex items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-50 text-blue-700 uppercase tracking-wider">User Management</span>
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition">Review Driver Approvals</h4>
                <p className="text-xs text-slate-500">Process pending account registrations and verify driver credentials.</p>
              </div>
              <span className="w-9 h-9 rounded-full bg-slate-100 text-slate-500 group-hover:bg-blue-600 group-hover:text-white transition flex items-center justify-center flex-shrink-0">
                <ArrowRight size={17} className="group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Card>
          </Link>

          <Link to="/admin/vehicles" className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-xl">
            <Card className="p-5 rounded-xl border border-slate-200/90 hover:border-sky-300 hover:bg-sky-50/35 hover:-translate-y-0.5 active:translate-y-0 transition duration-200 cursor-pointer group bg-white shadow-xs hover:shadow-md flex items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold bg-sky-50 text-sky-700 uppercase tracking-wider">Fleet Inventory</span>
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-sky-700 transition">Manage Vehicles</h4>
                <p className="text-xs text-slate-500">Add or remove transport units and monitor vehicle assignments.</p>
              </div>
              <span className="w-9 h-9 rounded-full bg-slate-100 text-slate-500 group-hover:bg-sky-600 group-hover:text-white transition flex items-center justify-center flex-shrink-0">
                <ArrowRight size={17} className="group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Card>
          </Link>

          <Link to="/admin/sustainability" className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-xl">
            <Card className="p-5 rounded-xl border border-slate-200/90 hover:border-emerald-300 hover:bg-emerald-50/35 hover:-translate-y-0.5 active:translate-y-0 transition duration-200 cursor-pointer group bg-white shadow-xs hover:shadow-md flex items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-700 uppercase tracking-wider">Analytics</span>
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition">Sustainability Reports</h4>
                <p className="text-xs text-slate-500">Evaluate environmental metrics, emissions data, and efficiency logs.</p>
              </div>
              <span className="w-9 h-9 rounded-full bg-slate-100 text-slate-500 group-hover:bg-emerald-600 group-hover:text-white transition flex items-center justify-center flex-shrink-0">
                <ArrowRight size={17} className="group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Card>
          </Link>

          <Link to="/admin/reports" className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-xl">
            <Card className="p-5 rounded-xl border border-slate-200/90 hover:border-violet-300 hover:bg-violet-50/35 hover:-translate-y-0.5 active:translate-y-0 transition duration-200 cursor-pointer group bg-white shadow-xs hover:shadow-md flex items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold bg-violet-50 text-violet-700 uppercase tracking-wider">Data Exports</span>
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-violet-700 transition">System Logs & Exports</h4>
                <p className="text-xs text-slate-500">Download formatted CSV reports and operational summaries.</p>
              </div>
              <span className="w-9 h-9 rounded-full bg-slate-100 text-slate-500 group-hover:bg-violet-600 group-hover:text-white transition flex items-center justify-center flex-shrink-0">
                <ArrowRight size={17} className="group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Card>
          </Link>
        </div>
      </div>

    </div>
  );
}
