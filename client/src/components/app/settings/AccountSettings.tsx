import { SettingsCard } from "./SettingsUi";
import {
  Camera,
  ChevronLeftIcon,
  UserCircle2,
  Verified,
  Wallet,
} from "lucide-react";
import { FormField, inputCls } from "./FormField";
import { useState } from "react";
// import WalletPage from "./Wallet";

interface AccounttSettingsProps {
  role: "creator" | "brand" | "customer";
  onBack: React.Dispatch<React.SetStateAction<string>>;
}
export function AccountSettings({ role, onBack }: AccounttSettingsProps) {
  const AccountNav = [
    { id: "profile", label: "Profile", icon: UserCircle2 },
    { id: "kyc", label: "KYC and Verification", icon: Verified },
    { id: "wallet", label: "Wallet", icon: Wallet },
  ];
  const [section, setSection] = useState("profile");
  return (
    <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
      <aside className="lg:w-56 flex-shrink-0">
        <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2">
          {AccountNav.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setSection(id)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap text-left"
              style={{
                background: section === id ? "#fff" : "transparent",
                color: section === id ? "#111" : "#888",
                border:
                  section === id
                    ? "1px solid #e9e5df"
                    : "1px solid transparent",
              }}
            >
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>
        <div className="hidden lg:block h-px bg-[#e9e5df] my-4" />
        <button
          className="hidden lg:flex items-center gap-3 px-3 py-2.5 text-xs font-semibold text-gray-400"
          onClick={() => onBack("dashboard")}
        >
          <ChevronLeftIcon size={15} /> Back
        </button>
      </aside>
      {section === 'wallet' && <Wallet />}
      <div>
        <h2
          className="text-2xl text-gray-900 mb-1"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Profile
        </h2>
        <p className="text-sm text-gray-400 mb-6">
          Manage how you appear across drip.
        </p>
        <SettingsCard title="Profile details">
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="relative w-20 h-20 shrink-0">
              <img
                src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=160&h=160&fit=crop&auto=format"
                alt="Profile"
                className="w-full h-full rounded-2xl object-cover"
              />
              <button className="absolute -right-2 -bottom-2 w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center border-2 border-white">
                <Camera size={13} />
              </button>
            </div>
            <div className="flex-1 grid sm:grid-cols-2 gap-4">
              <FormField
                label={role === "brand" ? "Brand name" : "Display name"}
              >
                <input
                  defaultValue={
                    role === "brand" ? "Aster Studio" : "Sofia Marlowe"
                  }
                  className={inputCls}
                />
              </FormField>
              <FormField label="Username">
                <input
                  defaultValue={
                    role === "brand" ? "@asterstudio" : "@sofiamarlowe"
                  }
                  className={inputCls}
                />
              </FormField>
              <div className="sm:col-span-2">
                <FormField label="Bio">
                  <input
                    defaultValue="Quiet luxury, considered forms, and everyday pieces."
                    className={inputCls}
                  />
                </FormField>
              </div>
            </div>
          </div>
          <div className="flex justify-end mt-5">
            <button className="px-5 py-2.5 bg-gray-900 text-white rounded-xl text-xs font-semibold">
              Save changes
            </button>
          </div>
        </SettingsCard>
      </div>
    </div>
  );
}
