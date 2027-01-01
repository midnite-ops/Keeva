import { ArrowRight, Plus } from "lucide-react";
import { useState } from 'react'
import { type UserRole } from "../../../types/userTypes";




export function SettingsCard({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-[#e9e5df] p-5 sm:p-6 mb-4">
      <h2 className="text-sm font-semibold text-gray-900">{title}</h2>
      {description && <p className="text-xs text-gray-400 mt-1 mb-5">{description}</p>}
      {!description && <div className="h-5" />}
      {children}
    </div>
  );
}


export function SettingRow({ title, copy, defaultOn = true }: { title: string; copy: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-center justify-between gap-5 py-4 border-b border-[#f0ede8] last:border-0">
      <div><p className="text-xs font-semibold text-gray-800">{title}</p><p className="text-[11px] text-gray-400 mt-1">{copy}</p></div>
      <button onClick={() => setOn(!on)} className="w-10 h-6 rounded-full p-0.5 transition-colors flex-shrink-0" style={{ background: on ? "#111" : "#ddd" }} aria-pressed={on}>
        <span className="block w-5 h-5 rounded-full bg-white shadow-sm transition-transform" style={{ transform: `translateX(${on ? 16 : 0}px)` }} />
      </button>
    </div>
  );
}



export function PrivacySettings() {
  return (
    <div>
      <h2 className="text-2xl text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>Privacy & security</h2>
      <p className="text-sm text-gray-400 mb-6">Control your visibility and keep your account safe.</p>
      <SettingsCard title="Privacy">
        <SettingRow title="Private profile" copy="Only approved followers can see your posts." defaultOn={false} />
        <SettingRow title="Activity status" copy="Let people you follow see when you are active." />
        <SettingRow title="Personalized recommendations" copy="Use your activity to tailor your feed." />
      </SettingsCard>
      <SettingsCard title="Security">
        <SettingRow title="Two-factor authentication" copy="Require a verification code when signing in." defaultOn={false} />
        <button className="flex items-center justify-between w-full py-4 text-left text-xs font-semibold text-gray-800">Change password <ArrowRight size={14} className="text-gray-300" /></button>
        <button className="flex items-center justify-between w-full py-4 border-t border-[#f0ede8] text-left text-xs font-semibold text-gray-800">Active sessions <span className="text-[10px] text-gray-400 font-normal">3 devices</span></button>
      </SettingsCard>
    </div>
  );
}

export function PaymentSettings({ role }: { role: UserRole }) {
  return (
    <div>
      <h2 className="text-2xl text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>{role === "customer" ? "Payments" : "Payments & payouts"}</h2>
      <p className="text-sm text-gray-400 mb-6">Manage cards, billing, and earning preferences.</p>
      {role !== "customer" && (
        <SettingsCard title="Payout balance" description="Your next payout is scheduled for August 30.">
          <div className="rounded-2xl bg-[#171717] text-white p-5 flex items-end justify-between">
            <div><p className="text-[10px] text-white/50 mb-1">Available to withdraw</p><p className="text-2xl font-semibold">$2,480.60</p></div>
            <button className="px-4 py-2.5 rounded-xl bg-white text-gray-900 text-xs font-semibold">Withdraw</button>
          </div>
        </SettingsCard>
      )}
      <SettingsCard title="Payment methods">
        <div className="flex items-center gap-4 py-2">
          <div className="w-12 h-8 rounded-lg bg-[#1a1f71] text-white flex items-center justify-center text-[10px] font-bold italic">VISA</div>
          <div className="flex-1"><p className="text-xs font-semibold text-gray-800">Visa ending in 4242</p><p className="text-[10px] text-gray-400 mt-1">Expires 09/28 · Default</p></div>
          <button className="text-xs font-semibold text-gray-400">Edit</button>
        </div>
        <button className="mt-4 text-xs font-semibold text-gray-900 flex items-center gap-2"><Plus size={13} /> Add payment method</button>
      </SettingsCard>
    </div>
  );
}