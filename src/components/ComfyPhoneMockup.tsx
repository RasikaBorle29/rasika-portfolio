import { useState } from 'react';
import {
  ArrowLeft,
  Brush,
  Calendar,
  CheckCircle2,
  Droplets,
  Home,
  MapPin,
  Search,
  Wrench,
  Zap,
} from 'lucide-react';
import { TiltCard } from './TiltCard';

type ScreenId = 'home' | 'detail' | 'booking' | 'confirmed';

interface ServiceItem {
  id: string;
  name: string;
  group: string;
  summary: string;
  included: string[];
  icon: typeof Wrench;
  tint: string;
  accent: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'plumbing',
    name: 'Plumbing Care',
    group: 'Maintenance',
    summary: 'Tap fittings, pipe checks, and everyday kitchen or bath leak repairs.',
    included: ['Basic inspection', 'Leak sealing guidance', 'Fixture replacement support'],
    icon: Droplets,
    tint: 'bg-[#E9EFF7]',
    accent: 'text-[#4A6FA5]',
  },
  {
    id: 'electrical',
    name: 'Electrical Help',
    group: 'Safety & Power',
    summary: 'Switches, lighting fixtures, fan setup, and routine home electrical checks.',
    included: ['Switchboard check', 'Light & fan fitting', 'Safety walkthrough'],
    icon: Zap,
    tint: 'bg-[#F5EFE2]',
    accent: 'text-[#8C6D3A]',
  },
  {
    id: 'cleaning',
    name: 'Home Cleaning',
    group: 'Upkeep',
    summary: 'Organised room-by-room tidying and kitchen or bathroom refresh sessions.',
    included: ['Surface dusting', 'Floor mopping', 'Organised room reset'],
    icon: Brush,
    tint: 'bg-[#ECE9F8]',
    accent: 'text-[#6C63B5]',
  },
  {
    id: 'repairs',
    name: 'Quick Repairs',
    group: 'Handyman',
    summary: 'Everyday carpentry adjustments, door hinges, shelving, and small mounts.',
    included: ['Hinge alignment', 'Shelf mounting', 'Furniture check'],
    icon: Wrench,
    tint: 'bg-[#EDEAE4]',
    accent: 'text-[#152036]',
  },
];

const SLOTS = ['9:30 AM', '11:30 AM', '2:00 PM', '4:30 PM'];

export function ComfyPhoneMockup() {
  const [screen, setScreen] = useState<ScreenId>('home');
  const [selectedService, setSelectedService] = useState<ServiceItem>(SERVICES[0]);
  const [selectedSlot, setSelectedSlot] = useState<string>(SLOTS[1]);
  const [query, setQuery] = useState('');

  const filtered = SERVICES.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.group.toLowerCase().includes(query.toLowerCase())
  );

  const openService = (item: ServiceItem) => {
    setSelectedService(item);
    setScreen('detail');
  };

  return (
    <div className="flex flex-col items-center">
      <TiltCard maxTilt={5.5} className="rounded-[2.8rem]">
        {/* Outer architectural phone chassis */}
        <div className="relative w-[290px] rounded-[2.8rem] border-[6px] border-[#152036] bg-[#152036] p-1.5 shadow-[0_36px_80px_-24px_rgba(21,32,54,0.38)] sm:w-[310px]">
          {/* Subtle notch */}
          <div
            aria-hidden="true"
            className="mx-auto mb-1.5 flex h-5 w-24 items-center justify-center rounded-b-2xl bg-[#152036]"
          >
            <div className="h-1.5 w-10 rounded-full bg-[#2D3B59]" />
          </div>

          {/* Inner interactive screen */}
          <div className="flex h-[515px] flex-col overflow-hidden rounded-[2.25rem] bg-[#FAF7F2]">
            {/* App Top Bar */}
            <div className="flex items-center justify-between border-b border-[#E4DDD0] bg-[#FFFFFF] px-4 py-3">
              {screen === 'home' ? (
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#6C63B5] text-white">
                    <Home className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-medium leading-none text-[#152036]">
                      Comfy Services
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-[10px] text-[#566074]">
                      <MapPin className="h-2.5 w-2.5" aria-hidden="true" />
                      <span>Local Concept Preview</span>
                    </p>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setScreen(screen === 'detail' ? 'home' : screen === 'booking' ? 'detail' : 'home')
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#152036] hover:text-[#6C63B5] cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{screen === 'confirmed' ? 'Back Home' : 'Back'}</span>
                </button>
              )}
              <span className="text-[10px] font-medium text-[#566074]">UI Flow</span>
            </div>

            {/* Screen Content */}
            <div className="flex-1 overflow-y-auto px-4 py-4">
              {screen === 'home' && (
                <div>
                  <p className="font-display text-lg font-medium leading-snug text-[#152036]">
                    Explore home care, simply.
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#566074]">
                    Tap any service category to preview organised details and flow.
                  </p>

                  {/* Search bar */}
                  <div className="mt-3.5 flex items-center gap-2 rounded-xl border border-[#E4DDD0] bg-[#FFFFFF] px-3 py-2">
                    <Search className="h-3.5 w-3.5 shrink-0 text-[#566074]" aria-hidden="true" />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Filter services..."
                      aria-label="Filter home services"
                      className="w-full bg-transparent text-xs text-[#152036] placeholder:text-[#8A92A2] focus:outline-none"
                    />
                  </div>

                  {/* Service list */}
                  <div className="mt-4 space-y-2.5">
                    {filtered.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => openService(item)}
                          className="flex w-full items-center gap-3 rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-3 text-left transition-colors hover:border-[#6C63B5] cursor-pointer"
                        >
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.tint} ${item.accent}`}
                          >
                            <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-[#152036]">{item.name}</p>
                            <p className="truncate text-[10.5px] text-[#566074]">{item.group}</p>
                          </div>
                          <span className="text-[11px] font-medium text-[#6C63B5]">View</span>
                        </button>
                      );
                    })}
                    {filtered.length === 0 && (
                      <p className="py-6 text-center text-xs text-[#566074]">
                        No matching service found.
                      </p>
                    )}
                  </div>
                </div>
              )}

              {screen === 'detail' && (
                <div>
                  <div
                    className={`flex h-24 items-center justify-center rounded-2xl ${selectedService.tint} ${selectedService.accent}`}
                  >
                    <selectedService.icon className="h-10 w-10" aria-hidden="true" />
                  </div>

                  <p className="mt-4 text-[10.5px] font-semibold tracking-wider text-[#6C63B5]">
                    {selectedService.group}
                  </p>
                  <h4 className="font-display mt-1 text-xl font-medium text-[#152036]">
                    {selectedService.name}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#566074]">
                    {selectedService.summary}
                  </p>

                  <div className="mt-5 border-t border-[#E4DDD0] pt-4">
                    <p className="text-[11px] font-semibold text-[#152036]">
                      Organised Service Info
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {selectedService.included.map((line) => (
                        <li
                          key={line}
                          className="flex items-center gap-2 text-xs text-[#2D3648]"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-[#6C63B5]"
                            aria-hidden="true"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => setScreen('booking')}
                    className="mt-6 w-full rounded-full bg-[#152036] py-2.5 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#6C63B5] cursor-pointer"
                  >
                    Preview Request Flow
                  </button>
                </div>
              )}

              {screen === 'booking' && (
                <div>
                  <p className="text-[10.5px] font-semibold tracking-wider text-[#6C63B5]">
                    Step 2 · Preference
                  </p>
                  <h4 className="font-display mt-1 text-xl font-medium text-[#152036]">
                    Choose a Time Window
                  </h4>
                  <p className="mt-1.5 text-xs text-[#566074]">
                    Interactive preview for {selectedService.name}.
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    {SLOTS.map((slot) => {
                      const active = selectedSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                            active
                              ? 'border-[#6C63B5] bg-[#ECE9F8] text-[#152036]'
                              : 'border-[#E4DDD0] bg-[#FFFFFF] text-[#566074] hover:border-[#6C63B5]'
                          }`}
                        >
                          <Calendar className="mx-auto mb-1 h-3.5 w-3.5" aria-hidden="true" />
                          <span className="tabular-nums">{slot}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 rounded-2xl border border-[#E4DDD0] bg-[#FFFFFF] p-3.5">
                    <p className="text-[11px] font-semibold text-[#152036]">Summary</p>
                    <p className="mt-1 text-xs text-[#566074]">
                      Service: <span className="text-[#152036]">{selectedService.name}</span>
                    </p>
                    <p className="mt-0.5 text-xs text-[#566074]">
                      Preferred slot:{' '}
                      <span className="tabular-nums text-[#152036]">{selectedSlot}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setScreen('confirmed')}
                    className="mt-5 w-full rounded-full bg-[#6C63B5] py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#152036] cursor-pointer"
                  >
                    Confirm Preview Step
                  </button>
                </div>
              )}

              {screen === 'confirmed' && (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#ECE9F8] text-[#6C63B5]">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h4 className="font-display mt-4 text-xl font-medium text-[#152036]">
                    Flow Preview Complete
                  </h4>
                  <p className="mt-2 max-w-[220px] text-xs leading-relaxed text-[#566074]">
                    {selectedService.name} scheduled for concept review at{' '}
                    <span className="tabular-nums font-medium text-[#152036]">{selectedSlot}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setScreen('home')}
                    className="mt-6 rounded-full border border-[#D4CBBA] bg-[#FFFFFF] px-5 py-2 text-xs font-semibold text-[#152036] hover:border-[#6C63B5] cursor-pointer"
                  >
                    Restart Preview
                  </button>
                </div>
              )}
            </div>

            {/* Bottom Home Indicator */}
            <div className="border-t border-[#E4DDD0] bg-[#FFFFFF] py-2">
              <div className="mx-auto h-1 w-20 rounded-full bg-[#D8D1C3]" />
            </div>
          </div>
        </div>
      </TiltCard>
      <p className="mt-4 text-xs text-[#566074]">
        Interactive concept mockup · Tap categories to explore
      </p>
    </div>
  );
}
