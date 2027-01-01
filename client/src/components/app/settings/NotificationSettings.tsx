import { SettingRow, SettingsCard } from '@/components/app/settings/SettingsUi'
export function NotificationSettings() {
  return (
    <div>
      <h2 className="text-2xl text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>Notifications</h2>
      <p className="text-sm text-gray-400 mb-6">Choose what you want to hear about.</p>
      <SettingsCard title="Social activity">
        <SettingRow title="Likes and comments" copy="When someone engages with your posts." />
        <SettingRow title="New followers" copy="When someone new follows your profile." />
        <SettingRow title="Mentions and tags" copy="When you are included in a post or comment." />
      </SettingsCard>
      <SettingsCard title="Shopping">
        <SettingRow title="Order updates" copy="Delivery, return, and refund notifications." />
        <SettingRow title="Price drops" copy="Discounts on items you have saved." />
        <SettingRow title="Editorial email" copy="Weekly trends and curated looks." defaultOn={false} />
      </SettingsCard>
    </div>
  );
}