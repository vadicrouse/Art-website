import { saveSettingsAction } from "@/app/admin/actions";
import { getSettings } from "@/lib/data";

export default async function AdminSettingsPage() {
  const settings = await getSettings();
  const fields = [
    ["siteName", "Site name"],
    ["siteDescription", "Site description"],
    ["siteUrl", "Site URL"],
    ["artistEmail", "Artist email"],
    ["artistPhone", "Artist phone"],
    ["instagramUrl", "Instagram URL"],
    ["facebookUrl", "Facebook URL"],
    ["whatsappUrl", "WhatsApp URL"],
    ["bitPhone", "Bit phone"],
    ["paypalMerchantEmail", "PayPal merchant email"]
  ] as const;

  return (
    <section>
      <p className="text-sm font-extrabold uppercase text-gold">Configuration</p>
      <h1 className="mt-2 font-serif text-5xl">Settings</h1>
      <form action={saveSettingsAction} className="mt-8 grid gap-4 rounded-lg border border-stone-200 bg-chalk p-5 shadow-soft">
        {fields.map(([name, label]) => (
          <label className="grid gap-2 font-bold" key={name}>
            {label}
            <input className="rounded border border-stone-300 px-3 py-3" name={name} defaultValue={settings[name] ?? ""} required={name === "siteName" || name === "siteDescription" || name === "siteUrl" || name === "artistEmail"} />
          </label>
        ))}
        <button className="rounded bg-ink px-5 py-3 font-bold text-chalk focus-ring" type="submit">Save settings</button>
      </form>
    </section>
  );
}
