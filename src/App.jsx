import React, { useMemo, useState } from "react";
import {
  Search,
  Wrench,
  AlertTriangle,
  ClipboardList,
  Car,
  Gauge,
  Bell,
  PoundSterling,
  CheckCircle2,
  ChevronRight,
  Home,
  BookOpen,
  Settings,
  FileText,
  Clock3,
  Users,
  CalendarDays,
  ReceiptText
} from "lucide-react";

const issuesData = [
  {
    id: 1,
    title: "Car won't start",
    severity: "High",
    symptoms: ["Single click", "Slow crank", "No dash lights", "Starts with jump pack"],
    likelyCauses: ["Weak battery", "Starter motor fault", "Bad earth strap", "Immobiliser issue"],
    firstChecks: ["Check battery voltage", "Inspect battery terminals", "Listen for starter click", "Try spare key if available"]
  },
  {
    id: 2,
    title: "Engine overheating",
    severity: "High",
    symptoms: ["Temp gauge rising", "Coolant warning", "Steam", "Heater goes cold"],
    likelyCauses: ["Low coolant", "Thermostat stuck", "Cooling fan failure", "Water pump issue"],
    firstChecks: ["Stop driving", "Let engine cool", "Check coolant level", "Look for visible leaks"]
  },
  {
    id: 3,
    title: "Brakes grinding",
    severity: "High",
    symptoms: ["Metallic noise", "Poor braking", "Vibration", "Wheel dust"],
    likelyCauses: ["Pads fully worn", "Scored discs", "Seized caliper", "Debris trapped"],
    firstChecks: ["Do not ignore it", "Inspect pad thickness", "Check disc condition", "Avoid hard driving"]
  },
  {
    id: 4,
    title: "Battery keeps dying",
    severity: "Medium",
    symptoms: ["Flat after overnight", "Needs jump often", "Dim lights", "Electrical glitches"],
    likelyCauses: ["Old battery", "Alternator fault", "Parasitic drain", "Loose terminals"],
    firstChecks: ["Test battery health", "Check charging voltage", "Inspect terminals", "Measure parasitic draw"]
  },
  {
    id: 5,
    title: "Rough idle",
    severity: "Medium",
    symptoms: ["Shaking at idle", "Misfire feel", "Engine light", "Poor fuel economy"],
    likelyCauses: ["Dirty throttle body", "Vacuum leak", "Ignition coil issue", "Spark plugs worn"],
    firstChecks: ["Scan for codes", "Inspect intake hoses", "Check spark plug history", "Listen for air leaks"]
  },
  {
    id: 6,
    title: "Clunk over bumps",
    severity: "Medium",
    symptoms: ["Front end knock", "Loose feel", "Noise on potholes"],
    likelyCauses: ["Drop links", "Top mounts", "Bush wear", "Ball joint play"],
    firstChecks: ["Bounce test", "Inspect anti-roll bar links", "Check bushes", "Look for split boots"]
  }
];

const serviceSchedule = [
  { item: "Engine oil", interval: "10,000 miles / 12 months", due: "Due in 1,200 miles" },
  { item: "Oil filter", interval: "Every oil service", due: "Due with oil" },
  { item: "Air filter", interval: "12,000 to 15,000 miles", due: "Check next service" },
  { item: "Cabin filter", interval: "12 months", due: "Due in 2 months" },
  { item: "Brake fluid", interval: "2 years", due: "Due this summer" },
  { item: "Coolant", interval: "3 to 5 years", due: "Check service history" }
];

const savedJobs = [
  { reg: "BT12 GAZ", vehicle: "Ford Focus 1.6 TDCi", customer: "Gareth J", issue: "Battery drain", status: "Diagnose", eta: "45 mins" },
  { reg: "VX09 FIX", vehicle: "Vauxhall Astra 1.4", customer: "Liam P", issue: "Misfire cyl 2", status: "Awaiting parts", eta: "Tomorrow" },
  { reg: "MEC 247", vehicle: "VW Golf 2.0 TDI", customer: "Sarah W", issue: "Front brakes", status: "Ready to quote", eta: "20 mins" }
];

const customersData = [
  { id: 1, name: "Gareth Jones", phone: "07400 111222", reg: "BT12 GAZ", vehicle: "Ford Focus 1.6 TDCi", notes: "Prefers text updates" },
  { id: 2, name: "Liam Price", phone: "07400 333444", reg: "VX09 FIX", vehicle: "Vauxhall Astra 1.4", notes: "Needs evening collection" },
  { id: 3, name: "Sarah Williams", phone: "07400 555666", reg: "MEC 247", vehicle: "VW Golf 2.0 TDI", notes: "Approved quote up to £250" },
  { id: 4, name: "Amy Thomas", phone: "07400 777888", reg: "AK16 CAR", vehicle: "BMW 320d", notes: "Waiting room customer" }
];

const bookingRequests = [
  { id: 1, name: "Amy T", service: "Full service", when: "Tue 10:00", reg: "AK16 CAR", status: "New" },
  { id: 2, name: "Ben R", service: "Diagnostic", when: "Wed 14:30", reg: "BN19 FIX", status: "Confirmed" },
  { id: 3, name: "Sian M", service: "Front brakes", when: "Thu 09:15", reg: "SM18 PAD", status: "New" }
];

const quoteItems = [
  { name: "Front brake pads", price: 65 },
  { name: "Oil + filter service", price: 95 },
  { name: "Diagnostic scan", price: 45 },
  { name: "Battery replacement", price: 120 }
];

const invoiceLines = [
  { item: "Diagnostics", qty: 1, price: 45 },
  { item: "Battery supply + fit", qty: 1, price: 120 },
  { item: "Labour", qty: 1.5, price: 60 }
];

function Badge({ children, tone = "slate" }) {
  const tones = {
    slate: "bg-slate-100 text-slate-700",
    red: "bg-red-100 text-red-700",
    amber: "bg-amber-100 text-amber-700",
    green: "bg-emerald-100 text-emerald-700"
  };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}>{children}</span>;
}

function Card({ children, className = "" }) {
  return <div className={`rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-200 ${className}`}>{children}</div>;
}

function SectionTitle({ icon: Icon, title, subtitle }) {
  return (
    <div className="mb-3 flex items-start gap-3">
      <div className="rounded-2xl bg-slate-900 p-2 text-white">
        <Icon size={18} />
      </div>
      <div>
        <h2 className="text-lg font-bold text-slate-900">{title}</h2>
        {subtitle ? <p className="text-sm text-slate-500">{subtitle}</p> : null}
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("home");
  const [query, setQuery] = useState("");
  const [selectedIssue, setSelectedIssue] = useState(issuesData[0]);
  const [garageName] = useState("Big G Auto Assist");
  const [regSearch, setRegSearch] = useState("");
  const [customerSearch, setCustomerSearch] = useState("");

  const filteredIssues = useMemo(() => {
    if (!query.trim()) return issuesData;
    const q = query.toLowerCase();
    return issuesData.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.symptoms.some((s) => s.toLowerCase().includes(q)) ||
        item.likelyCauses.some((c) => c.toLowerCase().includes(q))
    );
  }, [query]);

  const quoteTotal = quoteItems.reduce((sum, item) => sum + item.price, 0);
  const invoiceSubtotal = invoiceLines.reduce((sum, line) => sum + line.qty * line.price, 0);
  const invoiceVat = +(invoiceSubtotal * 0.2).toFixed(2);
  const invoiceTotal = +(invoiceSubtotal + invoiceVat).toFixed(2);

  const foundVehicle = useMemo(() => {
    if (!regSearch.trim()) return null;
    const q = regSearch.toLowerCase().replace(/\s+/g, "");
    return [...savedJobs, ...customersData].find(
      (item) => item.reg.toLowerCase().replace(/\s+/g, "") === q
    ) || null;
  }, [regSearch]);

  const filteredCustomers = useMemo(() => {
    if (!customerSearch.trim()) return customersData;
    const q = customerSearch.toLowerCase();
    return customersData.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.reg.toLowerCase().includes(q) ||
        c.vehicle.toLowerCase().includes(q)
    );
  }, [customerSearch]);

  const NavButton = ({ id, label, icon: Icon }) => (
    <button
      onClick={() => setTab(id)}
      className={`flex flex-1 flex-col items-center gap-1 rounded-2xl px-2 py-2 text-xs font-semibold transition ${
        tab === id ? "bg-slate-900 text-white" : "text-slate-500"
      }`}
    >
      <Icon size={18} />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-100 p-3 md:p-8">
      <div className="mx-auto max-w-md rounded-[2rem] bg-slate-100">
        <div className="space-y-4 pb-24">
          <div className="rounded-[2rem] bg-gradient-to-br from-slate-950 via-slate-800 to-slate-700 p-5 text-white shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-300">{garageName}</p>
                <h1 className="mt-2 text-3xl font-black">Mechanic Help</h1>
              </div>
              <div className="rounded-2xl bg-white/10 p-3 backdrop-blur">
                <Wrench size={22} />
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-200">
              Fault finding, saved jobs, bookings, invoices, customer records, and quick repair guidance from one pocket garage.
            </p>

            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-white/10 p-3">
                <div className="text-xs text-slate-300">Open jobs</div>
                <div className="mt-1 text-2xl font-bold">12</div>
              </div>
              <div className="rounded-2xl bg-white/10 p-3">
                <div className="text-xs text-slate-300">Customers</div>
                <div className="mt-1 text-2xl font-bold">{customersData.length}</div>
              </div>
              <div className="rounded-2xl bg-amber-400 p-3 text-slate-950">
                <div className="text-xs opacity-70">Today</div>
                <div className="mt-1 text-2xl font-bold">£420</div>
              </div>
            </div>
          </div>

          {tab === "home" && (
            <>
              <Card>
                <SectionTitle icon={Search} title="Registration lookup" subtitle="Quick vehicle and customer search" />
                <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3">
                  <Search size={18} className="text-slate-400" />
                  <input
                    value={regSearch}
                    onChange={(e) => setRegSearch(e.target.value)}
                    placeholder="Enter reg, e.g. BT12 GAZ"
                    className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                  />
                </div>
                <div className="mt-3 rounded-2xl bg-slate-50 p-3 text-sm text-slate-700">
                  {foundVehicle ? (
                    <div>
                      <div className="font-semibold text-slate-900">{foundVehicle.vehicle}</div>
                      <div className="mt-1 text-slate-600">Reg: {foundVehicle.reg}</div>
                      {"customer" in foundVehicle && foundVehicle.customer ? <div className="mt-1 text-slate-600">Customer: {foundVehicle.customer}</div> : null}
                      {"name" in foundVehicle && foundVehicle.name ? <div className="mt-1 text-slate-600">Customer: {foundVehicle.name}</div> : null}
                    </div>
                  ) : (
                    <span>{regSearch ? "No saved match yet" : "Search a saved registration to pull up a job or customer"}</span>
                  )}
                </div>
              </Card>

              <Card>
                <SectionTitle icon={Search} title="Quick fault search" subtitle="Search by symptom, noise, or likely cause" />
                <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3">
                  <Search size={18} className="text-slate-400" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Try 'rough idle' or 'battery'"
                    className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                  />
                </div>
                <div className="mt-3 space-y-2">
                  {filteredIssues.slice(0, 4).map((issue) => (
                    <button
                      key={issue.id}
                      onClick={() => {
                        setSelectedIssue(issue);
                        setTab("faults");
                      }}
                      className="flex w-full items-center justify-between rounded-2xl border border-slate-200 p-3 text-left"
                    >
                      <div>
                        <div className="font-semibold text-slate-900">{issue.title}</div>
                        <div className="mt-1 text-xs text-slate-500">{issue.symptoms.slice(0, 2).join(" • ")}</div>
                      </div>
                      <ChevronRight size={18} className="text-slate-400" />
                    </button>
                  ))}
                </div>
              </Card>

              <Card>
                <SectionTitle icon={ClipboardList} title="Saved jobs" subtitle="Pick up where you left off" />
                <div className="space-y-3">
                  {savedJobs.map((job) => (
                    <div key={job.reg} className="rounded-2xl bg-slate-50 p-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="font-semibold text-slate-900">{job.vehicle}</div>
                          <div className="text-xs text-slate-500">{job.reg} • {job.customer}</div>
                        </div>
                        <Badge tone={job.status === "Awaiting parts" ? "amber" : job.status === "Diagnose" ? "red" : "green"}>
                          {job.status}
                        </Badge>
                      </div>
                      <div className="mt-2 text-sm text-slate-700">{job.issue}</div>
                      <div className="mt-2 text-xs text-slate-500">ETA: {job.eta}</div>
                    </div>
                  ))}
                </div>
              </Card>

              <div className="grid grid-cols-2 gap-3">
                <Card className="bg-emerald-50 ring-emerald-100">
                  <SectionTitle icon={Bell} title="Reminders" subtitle="2 due soon" />
                  <p className="text-sm text-slate-700">Brake fluid service and MOT prep are approaching.</p>
                </Card>
                <Card className="bg-amber-50 ring-amber-100">
                  <SectionTitle icon={PoundSterling} title="Quotes" subtitle="Fast pricing" />
                  <p className="text-sm text-slate-700">Build labour + parts quotes in seconds.</p>
                </Card>
              </div>
            </>
          )}

          {tab === "faults" && (
            <>
              <Card>
                <SectionTitle icon={AlertTriangle} title={selectedIssue.title} subtitle="Structured first-check workflow" />
                <div className="mb-3"><Badge tone={selectedIssue.severity === "High" ? "red" : "amber"}>{selectedIssue.severity} priority</Badge></div>
                <div className="space-y-4">
                  <div>
                    <h3 className="mb-2 text-sm font-bold text-slate-900">Symptoms</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedIssue.symptoms.map((item) => <Badge key={item}>{item}</Badge>)}
                    </div>
                  </div>
                  <div>
                    <h3 className="mb-2 text-sm font-bold text-slate-900">Likely causes</h3>
                    <ul className="space-y-2 text-sm text-slate-700">
                      {selectedIssue.likelyCauses.map((item) => (
                        <li key={item} className="flex items-start gap-2"><ChevronRight size={16} className="mt-0.5 text-slate-400" />{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="mb-2 text-sm font-bold text-slate-900">First checks</h3>
                    <ul className="space-y-2 text-sm text-slate-700">
                      {selectedIssue.firstChecks.map((item) => (
                        <li key={item} className="flex items-start gap-2"><CheckCircle2 size={16} className="mt-0.5 text-emerald-600" />{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>

              <Card>
                <SectionTitle icon={BookOpen} title="Other common faults" subtitle="Tap to switch diagnosis" />
                <div className="space-y-2">
                  {issuesData.map((issue) => (
                    <button key={issue.id} onClick={() => setSelectedIssue(issue)} className="flex w-full items-center justify-between rounded-2xl border border-slate-200 p-3 text-left">
                      <span className="font-medium text-slate-900">{issue.title}</span>
                      <ChevronRight size={18} className="text-slate-400" />
                    </button>
                  ))}
                </div>
              </Card>
            </>
          )}

          {tab === "service" && (
            <>
              <Card>
                <SectionTitle icon={Clock3} title="Service tracker" subtitle="Keep maintenance neat and predictable" />
                <div className="space-y-3">
                  {serviceSchedule.map((service) => (
                    <div key={service.item} className="rounded-2xl border border-slate-200 p-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="font-semibold text-slate-900">{service.item}</div>
                          <div className="text-sm text-slate-500">{service.interval}</div>
                        </div>
                        <Badge tone="green">{service.due}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <SectionTitle icon={Car} title="Vehicle profile" subtitle="Example customer record" />
                <div className="space-y-2 text-sm text-slate-700">
                  <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3"><span>Vehicle</span><span className="font-semibold text-slate-900">BMW 320d</span></div>
                  <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3"><span>Mileage</span><span className="font-semibold text-slate-900">98,420</span></div>
                  <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3"><span>Last service</span><span className="font-semibold text-slate-900">8 months ago</span></div>
                  <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3"><span>Next MOT</span><span className="font-semibold text-slate-900">14 Aug 2026</span></div>
                </div>
              </Card>
            </>
          )}

          {tab === "quotes" && (
            <>
              <Card>
                <SectionTitle icon={FileText} title="Quote builder" subtitle="Example fast-price basket" />
                <div className="space-y-3">
                  {quoteItems.map((item) => (
                    <div key={item.name} className="flex items-center justify-between rounded-2xl bg-slate-50 p-3 text-sm">
                      <span className="font-medium text-slate-900">{item.name}</span>
                      <span className="font-bold text-slate-900">£{item.price}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-2xl bg-slate-900 p-4 text-white">
                  <div className="text-sm text-slate-300">Estimated total</div>
                  <div className="mt-1 text-3xl font-black">£{quoteTotal}</div>
                </div>
              </Card>

              <Card>
                <SectionTitle icon={ReceiptText} title="Invoice generator" subtitle="Simple garage invoice preview" />
                <div className="space-y-2">
                  {invoiceLines.map((line) => (
                    <div key={line.item} className="flex items-center justify-between rounded-2xl bg-slate-50 p-3 text-sm">
                      <span className="font-medium text-slate-900">{line.item} × {line.qty}</span>
                      <span className="font-bold text-slate-900">£{(line.qty * line.price).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 space-y-2 rounded-2xl border border-slate-200 p-3 text-sm text-slate-700">
                  <div className="flex justify-between"><span>Subtotal</span><strong>£{invoiceSubtotal.toFixed(2)}</strong></div>
                  <div className="flex justify-between"><span>VAT</span><strong>£{invoiceVat.toFixed(2)}</strong></div>
                  <div className="flex justify-between text-base text-slate-900"><span>Total</span><strong>£{invoiceTotal.toFixed(2)}</strong></div>
                </div>
              </Card>

              <Card>
                <SectionTitle icon={Gauge} title="How it makes money" subtitle="Built-in revenue routes" />
                <div className="space-y-2 text-sm text-slate-700">
                  <div className="rounded-2xl bg-slate-50 p-3">Premium diagnostics library</div>
                  <div className="rounded-2xl bg-slate-50 p-3">Affiliate parts and tool links</div>
                  <div className="rounded-2xl bg-slate-50 p-3">Lead generation for local garages</div>
                  <div className="rounded-2xl bg-slate-50 p-3">Paid invoice and quote templates</div>
                </div>
              </Card>
            </>
          )}

          {tab === "settings" && (
            <>
              <Card>
                <SectionTitle icon={Users} title="Customer database" subtitle="Search saved customer records" />
                <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3">
                  <Search size={18} className="text-slate-400" />
                  <input
                    value={customerSearch}
                    onChange={(e) => setCustomerSearch(e.target.value)}
                    placeholder="Search name, reg, or vehicle"
                    className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                  />
                </div>
                <div className="mt-3 space-y-3">
                  {filteredCustomers.map((customer) => (
                    <div key={customer.id} className="rounded-2xl bg-slate-50 p-3 text-sm text-slate-700">
                      <div className="font-semibold text-slate-900">{customer.name}</div>
                      <div className="mt-1">{customer.vehicle}</div>
                      <div className="mt-1 text-slate-500">{customer.reg} • {customer.phone}</div>
                      <div className="mt-2 text-slate-600">{customer.notes}</div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <SectionTitle icon={CalendarDays} title="Booking form" subtitle="Example incoming requests" />
                <div className="space-y-3">
                  {bookingRequests.map((booking) => (
                    <div key={booking.id} className="rounded-2xl bg-slate-50 p-3 text-sm text-slate-700">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="font-semibold text-slate-900">{booking.name}</div>
                          <div className="mt-1 text-slate-500">{booking.service} • {booking.reg}</div>
                        </div>
                        <Badge tone={booking.status === "Confirmed" ? "green" : "amber"}>{booking.status}</Badge>
                      </div>
                      <div className="mt-2 text-slate-600">Requested slot: {booking.when}</div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <SectionTitle icon={Settings} title="Settings" subtitle="App controls and future options" />
                <div className="space-y-2 text-sm text-slate-700">
                  <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3"><span>Dark mode</span><Badge tone="green">On</Badge></div>
                  <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3"><span>Reminder notifications</span><Badge tone="green">Enabled</Badge></div>
                  <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3"><span>Offline repair notes</span><Badge tone="amber">Coming soon</Badge></div>
                  <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3"><span>Customer sync</span><Badge tone="amber">Planned</Badge></div>
                </div>
              </Card>
            </>
          )}
        </div>

        <div className="fixed bottom-0 left-0 right-0 mx-auto max-w-md border-t border-slate-200 bg-white/95 p-3 backdrop-blur">
          <div className="flex items-center gap-2">
            <NavButton id="home" label="Home" icon={Home} />
            <NavButton id="faults" label="Faults" icon={AlertTriangle} />
            <NavButton id="service" label="Service" icon={Clock3} />
            <NavButton id="quotes" label="Quotes" icon={PoundSterling} />
            <NavButton id="settings" label="Manage" icon={Settings} />
          </div>
        </div>
      </div>
    </div>
  );
}
