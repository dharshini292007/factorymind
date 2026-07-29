import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  Search,
  Filter,
  Phone,
  Mail,
  Clock,
  Award,
  CheckCircle2,
  AlertTriangle,
  X,
  ChevronRight,
  Shield,
  Star,
  Activity,
  Briefcase
} from "lucide-react";
import { useWorkflow } from "../context/WorkflowContext";

export function WorkerDatabase() {
  const { workers } = useWorkflow();
  const [searchTerm, setSearchTerm] = useState("");
  const [shiftFilter, setShiftFilter] = useState("All");
  const [skillFilter, setSkillFilter] = useState("All");
  const [availabilityFilter, setAvailabilityFilter] = useState("All");
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [viewMode, setViewMode] = useState("card"); // 'card' | 'table'

  const navigate = useNavigate();

  const filteredWorkers = workers.filter((w) => {
    const matchesSearch =
      w.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      w.workerId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      w.primarySkill.toLowerCase().includes(searchTerm.toLowerCase()) ||
      w.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesShift = shiftFilter === "All" || w.assignedShift === shiftFilter;
    const matchesSkill = skillFilter === "All" || w.primarySkill === skillFilter;
    const matchesAvail = availabilityFilter === "All" || w.currentAvailability === availabilityFilter;
    return matchesSearch && matchesShift && matchesSkill && matchesAvail;
  });

  const totalWorkers = workers.length;
  const morningCount = workers.filter((w) => w.assignedShift === "Morning Shift").length;
  const eveningCount = workers.filter((w) => w.assignedShift === "Evening Shift").length;
  const nightCount = workers.filter((w) => w.assignedShift === "Night Shift").length;
  const availableCount = workers.filter((w) => w.currentAvailability === "Available").length;
  const assignedCount = workers.filter((w) => w.currentAvailability === "Assigned" || w.currentAvailability === "Working").length;
  const onLeaveCount = workers.filter((w) => w.currentAvailability === "On Leave").length;
  const emergencyCount = workers.filter((w) => w.emergencyAvailability === "Yes").length;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950 border border-slate-800 p-6 rounded-3xl shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950 border border-blue-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Users className="w-3.5 h-3.5" /> 30 Certified Plant Specialists
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Maintenance Technician Directory</h1>
          <p className="text-xs text-slate-400 mt-1">Autonomous Technician Assignment Database for Agent 4 Integration.</p>
        </div>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl">
          <span className="text-[10px] text-slate-500 font-bold block uppercase">Total Techs</span>
          <span className="text-xl font-extrabold text-white font-mono">{totalWorkers}</span>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl">
          <span className="text-[10px] text-slate-500 font-bold block uppercase">Morning Shift</span>
          <span className="text-xl font-extrabold text-cyan-400 font-mono">{morningCount}</span>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl">
          <span className="text-[10px] text-slate-500 font-bold block uppercase">Evening Shift</span>
          <span className="text-xl font-extrabold text-blue-400 font-mono">{eveningCount}</span>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl">
          <span className="text-[10px] text-slate-500 font-bold block uppercase">Night Shift</span>
          <span className="text-xl font-extrabold text-purple-400 font-mono">{nightCount}</span>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl">
          <span className="text-[10px] text-slate-500 font-bold block uppercase">Available</span>
          <span className="text-xl font-extrabold text-emerald-400 font-mono">{availableCount}</span>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl">
          <span className="text-[10px] text-slate-500 font-bold block uppercase">Assigned</span>
          <span className="text-xl font-extrabold text-amber-400 font-mono">{assignedCount}</span>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl">
          <span className="text-[10px] text-slate-500 font-bold block uppercase">On Leave</span>
          <span className="text-xl font-extrabold text-rose-400 font-mono">{onLeaveCount}</span>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl">
          <span className="text-[10px] text-slate-500 font-bold block uppercase">Emergency Ready</span>
          <span className="text-xl font-extrabold text-cyan-300 font-mono">{emergencyCount}</span>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search worker name, ID, skill, or department..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400">Shift:</span>
            <select
              value={shiftFilter}
              onChange={(e) => setShiftFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-white rounded-lg px-2.5 py-1.5 focus:outline-none text-xs"
            >
              <option value="All">All Shifts</option>
              <option value="Morning Shift">Morning (06:00 AM - 02:00 PM)</option>
              <option value="Evening Shift">Evening (02:00 PM - 10:00 PM)</option>
              <option value="Night Shift">Night (10:00 PM - 06:00 AM)</option>
            </select>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400">Availability:</span>
            <select
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-white rounded-lg px-2.5 py-1.5 focus:outline-none text-xs"
            >
              <option value="All">All Statuses</option>
              <option value="Available">Available</option>
              <option value="Assigned">Assigned</option>
              <option value="Working">Working</option>
              <option value="On Leave">On Leave</option>
            </select>
          </div>

          <div className="flex items-center bg-slate-950 border border-slate-800 rounded-lg p-1">
            <button
              onClick={() => setViewMode("card")}
              className={`px-3 py-1 text-xs rounded font-semibold transition-colors ${viewMode === "card" ? "bg-blue-600 text-white" : "text-slate-400"}`}
            >
              Card View
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`px-3 py-1 text-xs rounded font-semibold transition-colors ${viewMode === "table" ? "bg-blue-600 text-white" : "text-slate-400"}`}
            >
              Table View
            </button>
          </div>
        </div>
      </div>

      {/* Card Grid View */}
      {viewMode === "card" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWorkers.map((w) => {
            let statusBadge = "bg-emerald-950 text-emerald-300 border-emerald-500/40";
            if (w.currentAvailability === "Assigned" || w.currentAvailability === "Working") {
              statusBadge = "bg-blue-950 text-blue-300 border-blue-500/40";
            } else if (w.currentAvailability === "On Leave") {
              statusBadge = "bg-rose-950 text-rose-300 border-rose-500/40";
            }

            return (
              <div
                key={w.workerId}
                className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col justify-between hover:border-slate-700 transition-all group"
              >
                <div>
                  <div className="flex items-center gap-4 mb-4 border-b border-slate-800 pb-4">
                    <img
                      src={w.avatar}
                      alt={w.fullName}
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-blue-500/30 group-hover:border-cyan-400 transition-colors"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-cyan-400">{w.workerId}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${statusBadge}`}>
                          {w.currentAvailability}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {w.fullName}
                      </h3>
                      <p className="text-xs text-slate-400">{w.department}</p>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Primary Skill:</span>
                      <span className="text-white font-bold">{w.primarySkill}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Assigned Shift:</span>
                      <span className="text-cyan-400 font-mono font-bold">{w.assignedShift}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Working Hours:</span>
                      <span className="text-slate-300 font-mono">{w.workingHours}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Experience & Rating:</span>
                      <span className="text-amber-400 font-bold flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-current" /> {w.performanceRating} ({w.experienceYears} yrs)
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Assigned Machine:</span>
                      <span className="text-slate-200 font-mono">{w.assignedMachine}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center gap-2">
                  <button
                    onClick={() => setSelectedWorker(w)}
                    className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-colors"
                  >
                    View Complete Profile & Summary
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Table View */
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase">
                <th className="py-3 px-3">Worker ID</th>
                <th className="py-3 px-3">Name</th>
                <th className="py-3 px-3">Primary Skill</th>
                <th className="py-3 px-3">Shift</th>
                <th className="py-3 px-3">Working Hours</th>
                <th className="py-3 px-3">Availability</th>
                <th className="py-3 px-3">Assigned Machine</th>
                <th className="py-3 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {filteredWorkers.map((w) => (
                <tr key={w.workerId} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-3 font-bold text-cyan-400">{w.workerId}</td>
                  <td className="py-3 px-3 font-bold text-white font-sans">{w.fullName}</td>
                  <td className="py-3 px-3 text-slate-300 font-sans">{w.primarySkill}</td>
                  <td className="py-3 px-3 text-slate-200 font-sans">{w.assignedShift}</td>
                  <td className="py-3 px-3 text-slate-400">{w.workingHours}</td>
                  <td className="py-3 px-3 font-sans font-bold text-emerald-400">{w.currentAvailability}</td>
                  <td className="py-3 px-3 text-slate-300">{w.assignedMachine}</td>
                  <td className="py-3 px-3 text-right font-sans">
                    <button
                      onClick={() => setSelectedWorker(w)}
                      className="px-3 py-1 rounded bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-bold"
                    >
                      Profile
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Worker Detail Modal */}
      {selectedWorker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <img src={selectedWorker.avatar} alt={selectedWorker.fullName} className="w-12 h-12 rounded-xl object-cover" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-cyan-400">{selectedWorker.workerId}</span>
                    <span className="text-base font-bold text-white">{selectedWorker.fullName}</span>
                  </div>
                  <p className="text-xs text-slate-400">{selectedWorker.department}</p>
                </div>
              </div>
              <button onClick={() => setSelectedWorker(null)} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-mono">
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="text-slate-500 block text-[10px]">Phone Number</span>
                <span className="text-white font-bold">{selectedWorker.phoneNumber}</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="text-slate-500 block text-[10px]">Email Address</span>
                <span className="text-cyan-400 font-bold truncate block">{selectedWorker.email}</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="text-slate-500 block text-[10px]">Assigned Shift</span>
                <span className="text-white font-bold">{selectedWorker.assignedShift}</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="text-slate-500 block text-[10px]">Shift Start - End</span>
                <span className="text-slate-200">{selectedWorker.workingHours}</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="text-slate-500 block text-[10px]">Primary Skill</span>
                <span className="text-white font-bold">{selectedWorker.primarySkill}</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <span className="text-slate-500 block text-[10px]">Secondary Skill</span>
                <span className="text-slate-300">{selectedWorker.secondarySkill}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-2">
              <div><span className="text-slate-500">Certification:</span> <strong className="text-white">{selectedWorker.certification}</strong></div>
              <div><span className="text-slate-500">Safety Clearance:</span> <strong className="text-emerald-400">{selectedWorker.safetyTrainingStatus}</strong></div>
              <div><span className="text-slate-500">Current Task:</span> <span className="text-slate-200">{selectedWorker.currentTask}</span></div>
              <div><span className="text-slate-500">Work Order ID:</span> <span className="text-cyan-400 font-mono">{selectedWorker.currentWorkOrder}</span></div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                onClick={() => setSelectedWorker(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-bold"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
