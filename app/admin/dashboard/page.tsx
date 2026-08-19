"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Enquiry = {
  id: number;
  created_at: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  destination: string | null;
  travel_date: string | null;
  travelers: string | null;
  message: string | null;
  status: string | null;
};

const statusStyles: Record<string, string> = {
  new: "border-emerald-400/20 bg-emerald-500/10 text-emerald-300",
  contacted: "border-sky-400/20 bg-sky-500/10 text-sky-300",
  quoted: "border-amber-400/20 bg-amber-500/10 text-amber-300",
  booked: "border-violet-400/20 bg-violet-500/10 text-violet-300",
  closed: "border-slate-400/20 bg-slate-500/10 text-slate-300",
};

export default function AdminDashboardPage() {
  const router = useRouter();

  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [authChecking, setAuthChecking] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] =
    useState<Enquiry | null>(null);

  useEffect(() => {
    const initialiseDashboard = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.replace("/admin");
        return;
      }

      setAuthChecking(false);

      const { data, error } = await supabase
        .from("enquiries")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error(error);
        setErrorMessage("Could not load enquiries.");
        setLoading(false);
        return;
      }

      setEnquiries(data ?? []);
      setLoading(false);
    };

    initialiseDashboard();
  }, [router]);

  const stats = useMemo(() => {
    const total = enquiries.length;
    const fresh = enquiries.filter(
      (item) => (item.status ?? "new").toLowerCase() === "new"
    ).length;
    const contacted = enquiries.filter(
      (item) => (item.status ?? "").toLowerCase() === "contacted"
    ).length;
    const booked = enquiries.filter(
      (item) => (item.status ?? "").toLowerCase() === "booked"
    ).length;

    return {
      total,
      fresh,
      contacted,
      booked,
    };
  }, [enquiries]);

  const updateStatus = async (
    enquiryId: number,
    nextStatus: string
  ) => {
    const previous = enquiries;

    setEnquiries((current) =>
      current.map((item) =>
        item.id === enquiryId
          ? {
              ...item,
              status: nextStatus,
            }
          : item
      )
    );

    if (selectedEnquiry?.id === enquiryId) {
      setSelectedEnquiry({
        ...selectedEnquiry,
        status: nextStatus,
      });
    }

    const { error } = await supabase
      .from("enquiries")
      .update({
        status: nextStatus,
      })
      .eq("id", enquiryId);

    if (error) {
      console.error(error);
      setEnquiries(previous);
      setErrorMessage(
        "Could not update the enquiry status."
      );
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace("/admin");
    router.refresh();
  };

  if (authChecking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#071329] text-white">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
          Checking admin access...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#071329] text-white">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <header className="flex flex-col justify-between gap-6 border-b border-white/10 pb-7 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <div className="overflow-hidden rounded-2xl bg-white p-2 shadow-lg">
              <img
                src="/images/destination-travels-logo.png"
                alt="Destination Travels"
                className="h-14 w-auto object-contain"
              />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                Destination Travels
              </p>

              <h1 className="mt-1 text-3xl font-bold">
                Admin Dashboard
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-fit rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-bold text-white transition hover:border-rose-300/40 hover:bg-rose-500/10 hover:text-rose-300"
          >
            Log out
          </button>
        </header>

        <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Total enquiries"
            value={stats.total}
          />

          <StatCard
            label="New enquiries"
            value={stats.fresh}
          />

          <StatCard
            label="Contacted"
            value={stats.contacted}
          />

          <StatCard
            label="Booked"
            value={stats.booked}
          />
        </section>

        <section className="mt-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                Customer enquiries
              </p>

              <h2 className="mt-2 text-3xl font-bold">
                Recent travel leads
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Click an enquiry to view full details.
              </p>
            </div>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-fit rounded-full border border-white/10 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              Refresh
            </button>
          </div>

          {errorMessage && (
            <div className="mt-6 rounded-2xl border border-rose-400/20 bg-rose-500/10 px-5 py-4 text-sm font-semibold text-rose-300">
              {errorMessage}
            </div>
          )}

          <div className="mt-6 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-[0_24px_70px_rgba(0,0,0,0.2)]">
            {loading ? (
              <div className="p-10 text-center text-slate-400">
                Loading enquiries...
              </div>
            ) : enquiries.length === 0 ? (
              <div className="p-10 text-center">
                <p className="text-xl font-bold">
                  No enquiries yet
                </p>

                <p className="mt-2 text-sm text-slate-400">
                  New trip enquiries will appear here.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px] text-left">
                  <thead className="border-b border-white/10 bg-white/[0.04]">
                    <tr className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                      <th className="px-6 py-4">Customer</th>
                      <th className="px-6 py-4">
                        Destination
                      </th>
                      <th className="px-6 py-4">
                        Travel date
                      </th>
                      <th className="px-6 py-4">
                        Travellers
                      </th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Received</th>
                    </tr>
                  </thead>

                  <tbody>
                    {enquiries.map((enquiry) => {
                      const status = (
                        enquiry.status ?? "new"
                      ).toLowerCase();

                      return (
                        <tr
                          key={enquiry.id}
                          onClick={() =>
                            setSelectedEnquiry(enquiry)
                          }
                          className="cursor-pointer border-b border-white/[0.06] transition last:border-b-0 hover:bg-white/[0.05]"
                        >
                          <td className="px-6 py-5">
                            <p className="font-bold text-white">
                              {enquiry.name || "Unknown"}
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                              {enquiry.phone || "No phone"}
                            </p>
                          </td>

                          <td className="px-6 py-5 text-sm text-slate-300">
                            {enquiry.destination || "—"}
                          </td>

                          <td className="px-6 py-5 text-sm text-slate-300">
                            {formatTravelDate(
                              enquiry.travel_date
                            )}
                          </td>

                          <td className="px-6 py-5 text-sm text-slate-300">
                            {enquiry.travelers || "—"}
                          </td>

                          <td className="px-6 py-5">
                            <span
                              className={`inline-flex rounded-full border px-3 py-1.5 text-xs font-bold uppercase tracking-[0.1em] ${
                                statusStyles[status] ??
                                statusStyles.new
                              }`}
                            >
                              {status}
                            </span>
                          </td>

                          <td className="px-6 py-5 text-sm text-slate-500">
                            {formatCreatedDate(
                              enquiry.created_at
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </div>

      {selectedEnquiry && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedEnquiry(null);
            }
          }}
        >
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[2rem] border border-white/10 bg-[#0b1730] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.5)] sm:rounded-[2rem] sm:p-8">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
                  Enquiry #{selectedEnquiry.id}
                </p>

                <h3 className="mt-2 text-3xl font-bold">
                  {selectedEnquiry.name || "Traveller"}
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  {selectedEnquiry.destination ||
                    "Destination not specified"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-xl text-white transition hover:bg-white/10"
              >
                ×
              </button>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <DetailCard
                label="Phone"
                value={selectedEnquiry.phone}
              />

              <DetailCard
                label="Email"
                value={selectedEnquiry.email}
              />

              <DetailCard
                label="Travel date"
                value={formatTravelDate(
                  selectedEnquiry.travel_date
                )}
              />

              <DetailCard
                label="Travellers"
                value={selectedEnquiry.travelers}
              />
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
                Trip preferences
              </p>

              <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-7 text-slate-300">
                {selectedEnquiry.message ||
                  "No extra details provided."}
              </pre>
            </div>

            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
                Update status
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  "new",
                  "contacted",
                  "quoted",
                  "booked",
                  "closed",
                ].map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() =>
                      updateStatus(
                        selectedEnquiry.id,
                        status
                      )
                    }
                    className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] transition ${
                      (
                        selectedEnquiry.status ?? "new"
                      ).toLowerCase() === status
                        ? statusStyles[status]
                        : "border-white/10 bg-white/[0.04] text-slate-400 hover:bg-white/[0.08] hover:text-white"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              {selectedEnquiry.phone && (
                <a
                  href={`https://wa.me/${normalisePhone(
                    selectedEnquiry.phone
                  )}?text=${encodeURIComponent(
                    `Hi ${
                      selectedEnquiry.name || ""
                    }, this is Destination Travels regarding your ${
                      selectedEnquiry.destination || ""
                    } enquiry.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 rounded-full bg-[#176b4d] px-5 py-3.5 text-center text-sm font-bold text-white transition hover:bg-[#20855f]"
                >
                  WhatsApp customer
                </a>
              )}

              {selectedEnquiry.email && (
                <a
                  href={`mailto:${selectedEnquiry.email}`}
                  className="flex-1 rounded-full border border-white/10 bg-white/[0.05] px-5 py-3.5 text-center text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Email customer
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function StatCard({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-[1.6rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_15px_45px_rgba(0,0,0,0.15)]">
      <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
        {label}
      </p>

      <p className="mt-3 text-4xl font-bold text-white">
        {value}
      </p>
    </div>
  );
}

function DetailCard({
  label,
  value,
}: {
  label: string;
  value: string | null;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
        {label}
      </p>

      <p className="mt-2 break-words text-sm font-semibold text-white">
        {value || "—"}
      </p>
    </div>
  );
}

function formatCreatedDate(value: string) {
  if (!value) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function formatTravelDate(value: string | null) {
  if (!value) return "—";

  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function normalisePhone(value: string) {
  const digits = value.replace(/\D/g, "");

  if (digits.length === 10) {
    return `91${digits}`;
  }

  return digits;
}