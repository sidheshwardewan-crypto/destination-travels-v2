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

type Package = {
  id: number;
  created_at: string;
  slug: string;
  category: string;
  name: string;
  location: string | null;
  tagline: string | null;
  title_line_one: string | null;
  title_line_two: string | null;
  hero_description: string | null;
  image: string | null;
  duration: string | null;
  price: string | null;
  ideal_for: string | null;
  heading: string | null;
  description: string | null;
  highlights_description: string | null;
  inclusions: unknown;
  highlights: unknown;
  published: boolean;
  updated_at: string | null;
};

type PackageForm = {
  slug: string;
  category: string;
  name: string;
  location: string;
  tagline: string;
  title_line_one: string;
  title_line_two: string;
  hero_description: string;
  image: string;
  duration: string;
  price: string;
  ideal_for: string;
  heading: string;
  description: string;
  highlights_description: string;
  inclusions: string;
  highlights: string;
  published: boolean;
};

const emptyPackageForm: PackageForm = {
  slug: "",
  category: "domestic",
  name: "",
  location: "",
  tagline: "",
  title_line_one: "",
  title_line_two: "",
  hero_description: "",
  image: "",
  duration: "",
  price: "",
  ideal_for: "",
  heading: "",
  description: "",
  highlights_description: "",
  inclusions: "",
  highlights: "",
  published: true,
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
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"enquiries" | "packages">("enquiries");
  const [packages, setPackages] = useState<Package[]>([]);
  const [packagesLoading, setPackagesLoading] = useState(true);
  const [packageSearch, setPackageSearch] = useState("");
  const [packageCategory, setPackageCategory] = useState("all");
  const [packageEditorOpen, setPackageEditorOpen] = useState(false);
  const [editingPackageId, setEditingPackageId] = useState<number | null>(null);
  const [packageForm, setPackageForm] = useState<PackageForm>(emptyPackageForm);
  const [packageSaving, setPackageSaving] = useState(false);
  const [packageError, setPackageError] = useState("");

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

      const { data: packageRows, error: packageLoadError } = await supabase
        .from("packages")
        .select("*")
        .order("created_at", { ascending: false });

      if (packageLoadError) {
        console.error(packageLoadError);
        setPackageError("Could not load packages.");
      } else {
        setPackages(packageRows ?? []);
      }

      setPackagesLoading(false);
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

  const filteredEnquiries = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return enquiries.filter((item) => {
      const status = (item.status ?? "new").toLowerCase();

      const matchesStatus =
        statusFilter === "all" || status === statusFilter;

      const matchesSearch =
        query === "" ||
        [
          item.name,
          item.email,
          item.phone,
          item.destination,
          item.travel_date,
          item.travelers,
          item.message,
          getEnquirySource(item),
        ]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(query));

      return matchesStatus && matchesSearch;
    });
  }, [enquiries, searchTerm, statusFilter]);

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

  const deleteEnquiry = async (enquiryId: number) => {
    const confirmed = window.confirm(
      "Delete this enquiry permanently? This cannot be undone."
    );

    if (!confirmed) return;

    setDeletingId(enquiryId);
    setErrorMessage("");

    const { error } = await supabase
      .from("enquiries")
      .delete()
      .eq("id", enquiryId);

    if (error) {
      console.error(error);
      setErrorMessage("Could not delete the enquiry.");
      setDeletingId(null);
      return;
    }

    setEnquiries((current) =>
      current.filter((item) => item.id !== enquiryId)
    );
    setSelectedEnquiry(null);
    setDeletingId(null);
  };

  const filteredPackages = useMemo(() => {
    const query = packageSearch.trim().toLowerCase();

    return packages.filter((item) => {
      const matchesCategory =
        packageCategory === "all" || item.category === packageCategory;
      const matchesSearch =
        query === "" ||
        [item.name, item.slug, item.location, item.tagline, item.price]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [packages, packageSearch, packageCategory]);

  const openNewPackage = () => {
    setEditingPackageId(null);
    setPackageForm(emptyPackageForm);
    setPackageError("");
    setPackageEditorOpen(true);
  };

  const openEditPackage = (item: Package) => {
    setEditingPackageId(item.id);
    setPackageForm({
      slug: item.slug ?? "",
      category: item.category ?? "domestic",
      name: item.name ?? "",
      location: item.location ?? "",
      tagline: item.tagline ?? "",
      title_line_one: item.title_line_one ?? "",
      title_line_two: item.title_line_two ?? "",
      hero_description: item.hero_description ?? "",
      image: item.image ?? "",
      duration: item.duration ?? "",
      price: item.price ?? "",
      ideal_for: item.ideal_for ?? "",
      heading: item.heading ?? "",
      description: item.description ?? "",
      highlights_description: item.highlights_description ?? "",
      inclusions: jsonToEditorText(item.inclusions),
      highlights: jsonToEditorText(item.highlights),
      published: item.published ?? true,
    });
    setPackageError("");
    setPackageEditorOpen(true);
  };

  const savePackage = async () => {
    if (!packageForm.slug.trim() || !packageForm.name.trim()) {
      setPackageError("Package name and slug are required.");
      return;
    }

    setPackageSaving(true);
    setPackageError("");

    try {
      const payload = {
        slug: packageForm.slug.trim().toLowerCase().replace(/\s+/g, "-"),
        category: packageForm.category,
        name: packageForm.name.trim(),
        location: packageForm.location.trim() || null,
        tagline: packageForm.tagline.trim() || null,
        title_line_one: packageForm.title_line_one.trim() || null,
        title_line_two: packageForm.title_line_two.trim() || null,
        hero_description: packageForm.hero_description.trim() || null,
        image: packageForm.image.trim() || null,
        duration: packageForm.duration.trim() || null,
        price: packageForm.price.trim() || null,
        ideal_for: packageForm.ideal_for.trim() || null,
        heading: packageForm.heading.trim() || null,
        description: packageForm.description.trim() || null,
        highlights_description:
          packageForm.highlights_description.trim() || null,
        inclusions: editorTextToJson(packageForm.inclusions),
        highlights: editorTextToJson(packageForm.highlights),
        published: packageForm.published,
        updated_at: new Date().toISOString(),
      };

      if (editingPackageId) {
        const { data, error } = await supabase
          .from("packages")
          .update(payload)
          .eq("id", editingPackageId)
          .select()
          .single();

        if (error) throw error;

        setPackages((current) =>
          current.map((item) => (item.id === editingPackageId ? data : item))
        );
      } else {
        const { data, error } = await supabase
          .from("packages")
          .insert(payload)
          .select()
          .single();

        if (error) throw error;
        setPackages((current) => [data, ...current]);
      }

      setPackageEditorOpen(false);
      setEditingPackageId(null);
      setPackageForm(emptyPackageForm);
    } catch (error) {
      console.error(error);
      setPackageError(
        "Could not save package. Check the fields, slug and Supabase policy."
      );
    } finally {
      setPackageSaving(false);
    }
  };

  const deletePackage = async (item: Package) => {
    if (!window.confirm(`Delete ${item.name} permanently?`)) return;

    const { error } = await supabase.from("packages").delete().eq("id", item.id);

    if (error) {
      console.error(error);
      setPackageError("Could not delete package.");
      return;
    }

    setPackages((current) => current.filter((pkg) => pkg.id !== item.id));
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

        <nav className="mt-7 flex w-fit gap-2 rounded-full border border-white/10 bg-white/[0.04] p-1.5">
          <button
            type="button"
            onClick={() => setActiveTab("enquiries")}
            className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
              activeTab === "enquiries"
                ? "bg-amber-300 text-slate-950"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Enquiries
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("packages")}
            className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
              activeTab === "packages"
                ? "bg-amber-300 text-slate-950"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Packages
          </button>
        </nav>

        {activeTab === "enquiries" && (
          <>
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

          <div className="mt-6 grid gap-3 md:grid-cols-[1fr_auto]">
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search name, phone, email, destination or details..."
              className="w-full rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-3.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-amber-300/50 focus:bg-white/[0.07]"
            />

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="rounded-2xl border border-white/10 bg-[#0b1730] px-5 py-3.5 text-sm font-semibold text-white outline-none focus:border-amber-300/50"
            >
              <option value="all">All statuses</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="quoted">Quoted</option>
              <option value="booked">Booked</option>
              <option value="closed">Closed</option>
            </select>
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
            ) : filteredEnquiries.length === 0 ? (
              <div className="p-10 text-center">
                <p className="text-xl font-bold">
                  No matching enquiries
                </p>

                <p className="mt-2 text-sm text-slate-400">
                  Try changing your search or status filter.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px] text-left">
                  <thead className="border-b border-white/10 bg-white/[0.04]">
                    <tr className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                      <th className="px-6 py-4">Customer</th>
                      <th className="px-6 py-4">Source</th>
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
                    {filteredEnquiries.map((enquiry) => {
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

                          <td className="px-6 py-5">
                            <span className="inline-flex rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-bold text-slate-300">
                              {getEnquirySource(enquiry)}
                            </span>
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
          </>
        )}

        {activeTab === "packages" && (
          <section className="mt-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                  Website content
                </p>
                <h2 className="mt-2 text-3xl font-bold">Packages</h2>
                <p className="mt-2 text-sm text-slate-400">
                  Add and edit the package content that will power your website.
                </p>
              </div>
              <button
                type="button"
                onClick={openNewPackage}
                className="rounded-full bg-amber-300 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-200"
              >
                + Add package
              </button>
            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-[1fr_auto]">
              <input
                type="search"
                value={packageSearch}
                onChange={(event) => setPackageSearch(event.target.value)}
                placeholder="Search package, slug, location or price..."
                className="w-full rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-3.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-amber-300/50"
              />
              <select
                value={packageCategory}
                onChange={(event) => setPackageCategory(event.target.value)}
                className="rounded-2xl border border-white/10 bg-[#0b1730] px-5 py-3.5 text-sm font-semibold text-white outline-none"
              >
                <option value="all">All categories</option>
                <option value="domestic">Domestic</option>
                <option value="international">International</option>
              </select>
            </div>

            {packageError && !packageEditorOpen && (
              <div className="mt-5 rounded-2xl border border-rose-400/20 bg-rose-500/10 px-5 py-4 text-sm font-semibold text-rose-300">
                {packageError}
              </div>
            )}

            <div className="mt-6 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
              {packagesLoading ? (
                <div className="p-10 text-center text-slate-400">Loading packages...</div>
              ) : filteredPackages.length === 0 ? (
                <div className="p-10 text-center">
                  <p className="text-xl font-bold">No packages yet</p>
                  <p className="mt-2 text-sm text-slate-400">
                    Add the first package, then we will connect these records to the public website.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[800px] text-left">
                    <thead className="border-b border-white/10 bg-white/[0.04]">
                      <tr className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                        <th className="px-6 py-4">Package</th>
                        <th className="px-6 py-4">Category</th>
                        <th className="px-6 py-4">Duration</th>
                        <th className="px-6 py-4">Price</th>
                        <th className="px-6 py-4">Visibility</th>
                        <th className="px-6 py-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredPackages.map((item) => (
                        <tr key={item.id} className="border-b border-white/[0.06] last:border-b-0">
                          <td className="px-6 py-5">
                            <p className="font-bold">{item.name}</p>
                            <p className="mt-1 text-xs text-slate-500">/{item.slug}</p>
                          </td>
                          <td className="px-6 py-5 text-sm capitalize text-slate-300">
                            {item.category}
                          </td>
                          <td className="px-6 py-5 text-sm text-slate-300">{item.duration || "—"}</td>
                          <td className="px-6 py-5 font-bold text-amber-300">{item.price || "—"}</td>
                          <td className="px-6 py-5">
                            <span className={`rounded-full border px-3 py-1.5 text-xs font-bold ${
                              item.published
                                ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-300"
                                : "border-slate-400/20 bg-slate-500/10 text-slate-300"
                            }`}>
                              {item.published ? "Published" : "Hidden"}
                            </span>
                          </td>
                          <td className="px-6 py-5">
                            <div className="flex gap-2">
                              <button type="button" onClick={() => openEditPackage(item)}
                                className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-bold hover:bg-white/10">
                                Edit
                              </button>
                              <button type="button" onClick={() => deletePackage(item)}
                                className="rounded-full border border-rose-400/20 bg-rose-500/10 px-4 py-2 text-xs font-bold text-rose-300 hover:bg-rose-500/20">
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        )}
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
                label="Source"
                value={getEnquirySource(selectedEnquiry)}
              />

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

            <div className="mt-5 border-t border-white/10 pt-5">
              <button
                type="button"
                disabled={deletingId === selectedEnquiry.id}
                onClick={() => deleteEnquiry(selectedEnquiry.id)}
                className="rounded-full border border-rose-400/20 bg-rose-500/10 px-5 py-3 text-sm font-bold text-rose-300 transition hover:bg-rose-500/20 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {deletingId === selectedEnquiry.id
                  ? "Deleting..."
                  : "Delete enquiry"}
              </button>

              <p className="mt-2 text-xs text-slate-500">
                Delete is permanent. Use Closed instead if you only want to archive the lead.
              </p>
            </div>
          </div>
        </div>
      )}

      {packageEditorOpen && (
        <div className="fixed inset-0 z-[110] flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-6">
          <div className="max-h-[94vh] w-full max-w-4xl overflow-y-auto rounded-t-[2rem] border border-white/10 bg-[#0b1730] p-6 sm:rounded-[2rem] sm:p-8">
            <div className="flex items-start justify-between gap-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
                  Package editor
                </p>
                <h3 className="mt-2 text-3xl font-bold">
                  {editingPackageId ? "Edit package" : "Add package"}
                </h3>
              </div>
              <button type="button" onClick={() => setPackageEditorOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-xl">
                ×
              </button>
            </div>

            {packageError && (
              <div className="mt-5 rounded-2xl border border-rose-400/20 bg-rose-500/10 px-5 py-4 text-sm font-semibold text-rose-300">
                {packageError}
              </div>
            )}

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <PackageInput label="Package name *" value={packageForm.name}
                onChange={(value) => setPackageForm((f) => ({...f, name: value}))} />
              <PackageInput label="Slug *" value={packageForm.slug} placeholder="e.g. himachal-pradesh"
                onChange={(value) => setPackageForm((f) => ({...f, slug: value}))} />
              <PackageSelect label="Category" value={packageForm.category}
                onChange={(value) => setPackageForm((f) => ({...f, category: value}))} />
              <PackageInput label="Location" value={packageForm.location}
                onChange={(value) => setPackageForm((f) => ({...f, location: value}))} />
              <PackageInput label="Duration" value={packageForm.duration} placeholder="5 Days / 4 Nights"
                onChange={(value) => setPackageForm((f) => ({...f, duration: value}))} />
              <PackageInput label="Price" value={packageForm.price} placeholder="₹18,999"
                onChange={(value) => setPackageForm((f) => ({...f, price: value}))} />
              <PackageInput label="Ideal for" value={packageForm.ideal_for}
                onChange={(value) => setPackageForm((f) => ({...f, ideal_for: value}))} />
              <PackageInput label="Image URL" value={packageForm.image}
                onChange={(value) => setPackageForm((f) => ({...f, image: value}))} />
              <PackageInput label="Title line one" value={packageForm.title_line_one}
                onChange={(value) => setPackageForm((f) => ({...f, title_line_one: value}))} />
              <PackageInput label="Title line two" value={packageForm.title_line_two}
                onChange={(value) => setPackageForm((f) => ({...f, title_line_two: value}))} />
            </div>

            <div className="mt-4 space-y-4">
              <PackageTextarea label="Tagline" value={packageForm.tagline}
                onChange={(value) => setPackageForm((f) => ({...f, tagline: value}))} />
              <PackageTextarea label="Hero description" value={packageForm.hero_description}
                onChange={(value) => setPackageForm((f) => ({...f, hero_description: value}))} />
              <PackageInput label="Content heading" value={packageForm.heading}
                onChange={(value) => setPackageForm((f) => ({...f, heading: value}))} />
              <PackageTextarea label="Description" value={packageForm.description}
                onChange={(value) => setPackageForm((f) => ({...f, description: value}))} />
              <PackageTextarea label="Highlights description" value={packageForm.highlights_description}
                onChange={(value) => setPackageForm((f) => ({...f, highlights_description: value}))} />
              <PackageTextarea label="Inclusions — one item per line" value={packageForm.inclusions}
                onChange={(value) => setPackageForm((f) => ({...f, inclusions: value}))} rows={6} />
              <PackageTextarea
                label={packageForm.category === "domestic"
                  ? 'Highlights — one per line as: icon | title | description'
                  : "Highlights — one item per line"}
                value={packageForm.highlights}
                onChange={(value) => setPackageForm((f) => ({...f, highlights: value}))}
                rows={7}
              />
            </div>

            <label className="mt-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <input type="checkbox" checked={packageForm.published}
                onChange={(event) => setPackageForm((f) => ({...f, published: event.target.checked}))}
                className="h-5 w-5" />
              <span className="font-semibold">Published on website</span>
            </label>

            <div className="mt-7 flex justify-end gap-3">
              <button type="button" onClick={() => setPackageEditorOpen(false)}
                className="rounded-full border border-white/10 px-5 py-3 text-sm font-bold text-slate-300">
                Cancel
              </button>
              <button type="button" disabled={packageSaving} onClick={savePackage}
                className="rounded-full bg-amber-300 px-6 py-3 text-sm font-bold text-slate-950 disabled:opacity-50">
                {packageSaving ? "Saving..." : "Save package"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function PackageInput({
  label,
  value,
  onChange,
  placeholder = "",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{label}</span>
      <input value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-amber-300/50" />
    </label>
  );
}

function PackageTextarea({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{label}</span>
      <textarea rows={rows} value={value} onChange={(e) => onChange(e.target.value)}
        className="w-full resize-y rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm leading-6 text-white outline-none focus:border-amber-300/50" />
    </label>
  );
}

function PackageSelect({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-white/10 bg-[#0b1730] px-4 py-3 text-sm text-white outline-none">
        <option value="domestic">Domestic</option>
        <option value="international">International</option>
      </select>
    </label>
  );
}

function editorTextToJson(value: string) {
  const lines = value.split("\n").map((line) => line.trim()).filter(Boolean);
  const structured = lines.some((line) => line.includes("|"));

  if (structured) {
    return lines.map((line) => {
      const [icon = "", title = "", ...rest] = line.split("|").map((part) => part.trim());
      return { icon, title, text: rest.join(" | ") };
    });
  }

  return lines;
}

function jsonToEditorText(value: unknown) {
  if (!Array.isArray(value)) return "";

  return value
    .map((item) => {
      if (typeof item === "string") return item;
      if (item && typeof item === "object") {
        const record = item as { icon?: string; title?: string; text?: string };
        return [record.icon, record.title, record.text].filter(Boolean).join(" | ");
      }
      return "";
    })
    .filter(Boolean)
    .join("\n");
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

function getEnquirySource(enquiry: Enquiry) {
  const destination = (enquiry.destination ?? "").toLowerCase();
  const message = (enquiry.message ?? "").toLowerCase();

  if (
    destination === "travel vibe" ||
    message.includes("travel vibe enquiry")
  ) {
    return "Travel Vibe";
  }

  if (message.includes("contact page enquiry")) {
    return "Contact";
  }

  return "Trip Planner";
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