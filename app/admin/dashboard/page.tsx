"use client"

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Tab =
  | "overview"
  | "enquiries"
  | "packages"
  | "homepage"
  | "pages"
  | "global"
  | "settings";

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

type HomepageContent = {
  id: number;
  hero_eyebrow: string | null;
  hero_title: string | null;
  hero_highlight: string | null;
  hero_subtitle: string | null;
  hero_primary_cta: string | null;
  hero_secondary_cta: string | null;
  featured_heading: string | null;
  featured_subheading: string | null;
  domestic_heading: string | null;
  domestic_subheading: string | null;
  international_heading: string | null;
  international_subheading: string | null;
  updated_at: string | null;
};

type Testimonial = {
  id: number;
  created_at: string;
  name: string;
  location: string | null;
  quote: string;
  rating: number;
  published: boolean;
  sort_order: number;
};

type SiteSettings = {
  id: number;
  phone: string | null;
  whatsapp: string | null;
  email: string | null;
  office_address: string | null;
  instagram: string | null;
  facebook: string | null;
  youtube: string | null;
  footer_text: string | null;
  updated_at: string | null;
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

const emptyHomepage: HomepageContent = {
  id: 1,
  hero_eyebrow: "",
  hero_title: "",
  hero_highlight: "",
  hero_subtitle: "",
  hero_primary_cta: "",
  hero_secondary_cta: "",
  featured_heading: "",
  featured_subheading: "",
  domestic_heading: "",
  domestic_subheading: "",
  international_heading: "",
  international_subheading: "",
  updated_at: null,
};

const emptySettings: SiteSettings = {
  id: 1,
  phone: "",
  whatsapp: "",
  email: "",
  office_address: "",
  instagram: "",
  facebook: "",
  youtube: "",
  footer_text: "",
  updated_at: null,
};

const statusStyles: Record<string, string> = {
  new: "border-emerald-400/20 bg-emerald-500/10 text-emerald-300",
  contacted: "border-sky-400/20 bg-sky-500/10 text-sky-300",
  quoted: "border-amber-400/20 bg-amber-500/10 text-amber-300",
  booked: "border-violet-400/20 bg-violet-500/10 text-violet-300",
  closed: "border-slate-400/20 bg-slate-500/10 text-slate-300",
};

const navItems: { id: Tab; label: string; icon: string }[] = [
  { id: "overview", label: "Overview", icon: "⌂" },
  { id: "enquiries", label: "Enquiries", icon: "✉" },
  { id: "packages", label: "Packages", icon: "✦" },
  { id: "homepage", label: "Homepage", icon: "◆" },
  { id: "pages", label: "Other Pages", icon: "▤" },
  { id: "global", label: "Navbar & Footer", icon: "◎" },
  { id: "settings", label: "Site Settings", icon: "⚙" },
];

export default function AdminDashboardPage() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [authChecking, setAuthChecking] = useState(true);

  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const [packages, setPackages] = useState<Package[]>([]);
  const [packagesLoading, setPackagesLoading] = useState(true);
  const [packageSearch, setPackageSearch] = useState("");
  const [packageCategory, setPackageCategory] = useState("all");
  const [packageEditorOpen, setPackageEditorOpen] = useState(false);
  const [editingPackageId, setEditingPackageId] = useState<number | null>(null);
  const [packageForm, setPackageForm] = useState<PackageForm>(emptyPackageForm);
  const [packageSaving, setPackageSaving] = useState(false);
  const [packageError, setPackageError] = useState("");

  const [homepage, setHomepage] = useState<HomepageContent>(emptyHomepage);
  const [homepageSaving, setHomepageSaving] = useState(false);
  const [homepageMessage, setHomepageMessage] = useState("");

  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [testimonialOpen, setTestimonialOpen] = useState(false);
  const [editingTestimonialId, setEditingTestimonialId] = useState<number | null>(null);
  const [testimonialForm, setTestimonialForm] = useState({
    name: "",
    location: "",
    quote: "",
    rating: 5,
    published: true,
    sort_order: 0,
  });

  const [settings, setSettings] = useState<SiteSettings>(emptySettings);
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [settingsMessage, setSettingsMessage] = useState("");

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

      const [
        enquiryResult,
        packageResult,
        homepageResult,
        testimonialsResult,
        settingsResult,
      ] = await Promise.all([
        supabase.from("enquiries").select("*").order("created_at", { ascending: false }),
        supabase.from("packages").select("*").order("created_at", { ascending: false }),
        supabase.from("homepage_content").select("*").eq("id", 1).maybeSingle(),
        supabase.from("testimonials").select("*").order("sort_order", { ascending: true }),
        supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
      ]);

      if (enquiryResult.error) {
        console.error(enquiryResult.error);
        setErrorMessage("Could not load enquiries.");
      } else {
        setEnquiries(enquiryResult.data ?? []);
      }
      setLoading(false);

      if (packageResult.error) {
        console.error(packageResult.error);
        setPackageError("Could not load packages.");
      } else {
        setPackages(packageResult.data ?? []);
      }
      setPackagesLoading(false);

      if (!homepageResult.error && homepageResult.data) {
        setHomepage(homepageResult.data);
      }

      if (!testimonialsResult.error) {
        setTestimonials(testimonialsResult.data ?? []);
      }

      if (!settingsResult.error && settingsResult.data) {
        setSettings(settingsResult.data);
      }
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
    const published = packages.filter((item) => item.published).length;

    return { total, fresh, contacted, booked, published };
  }, [enquiries, packages]);

  const filteredEnquiries = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return enquiries.filter((item) => {
      const status = (item.status ?? "new").toLowerCase();
      const matchesStatus = statusFilter === "all" || status === statusFilter;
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

  const updateStatus = async (enquiryId: number, nextStatus: string) => {
    const previous = enquiries;

    setEnquiries((current) =>
      current.map((item) =>
        item.id === enquiryId ? { ...item, status: nextStatus } : item
      )
    );

    if (selectedEnquiry?.id === enquiryId) {
      setSelectedEnquiry({ ...selectedEnquiry, status: nextStatus });
    }

    const { error } = await supabase
      .from("enquiries")
      .update({ status: nextStatus })
      .eq("id", enquiryId);

    if (error) {
      console.error(error);
      setEnquiries(previous);
      setErrorMessage("Could not update the enquiry status.");
    }
  };

  const deleteEnquiry = async (enquiryId: number) => {
    if (!window.confirm("Delete this enquiry permanently?")) return;

    setDeletingId(enquiryId);

    const { error } = await supabase.from("enquiries").delete().eq("id", enquiryId);

    if (error) {
      console.error(error);
      setErrorMessage("Could not delete the enquiry.");
      setDeletingId(null);
      return;
    }

    setEnquiries((current) => current.filter((item) => item.id !== enquiryId));
    setSelectedEnquiry(null);
    setDeletingId(null);
  };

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
    setPackageEditorOpen(true);
  };

  const savePackage = async () => {
    if (!packageForm.slug.trim() || !packageForm.name.trim()) {
      setPackageError("Package name and slug are required.");
      return;
    }

    setPackageSaving(true);
    setPackageError("");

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
      highlights_description: packageForm.highlights_description.trim() || null,
      inclusions: editorTextToJson(packageForm.inclusions),
      highlights: editorTextToJson(packageForm.highlights),
      published: packageForm.published,
      updated_at: new Date().toISOString(),
    };

    try {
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
      setPackageError("Could not save package.");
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

  const saveHomepage = async () => {
    setHomepageSaving(true);
    setHomepageMessage("");

    const payload = {
      ...homepage,
      id: 1,
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from("homepage_content")
      .upsert(payload)
      .select()
      .single();

    if (error) {
      console.error(error);
      setHomepageMessage("Could not save homepage content.");
    } else {
      setHomepage(data);
      setHomepageMessage("Homepage content saved.");
    }

    setHomepageSaving(false);
  };

  const openNewTestimonial = () => {
    setEditingTestimonialId(null);
    setTestimonialForm({
      name: "",
      location: "",
      quote: "",
      rating: 5,
      published: true,
      sort_order: testimonials.length,
    });
    setTestimonialOpen(true);
  };

  const openEditTestimonial = (item: Testimonial) => {
    setEditingTestimonialId(item.id);
    setTestimonialForm({
      name: item.name,
      location: item.location ?? "",
      quote: item.quote,
      rating: item.rating,
      published: item.published,
      sort_order: item.sort_order,
    });
    setTestimonialOpen(true);
  };

  const saveTestimonial = async () => {
    if (!testimonialForm.name.trim() || !testimonialForm.quote.trim()) return;

    const payload = {
      name: testimonialForm.name.trim(),
      location: testimonialForm.location.trim() || null,
      quote: testimonialForm.quote.trim(),
      rating: testimonialForm.rating,
      published: testimonialForm.published,
      sort_order: testimonialForm.sort_order,
    };

    if (editingTestimonialId) {
      const { data, error } = await supabase
        .from("testimonials")
        .update(payload)
        .eq("id", editingTestimonialId)
        .select()
        .single();

      if (!error && data) {
        setTestimonials((current) =>
          current.map((item) => (item.id === editingTestimonialId ? data : item))
        );
      }
    } else {
      const { data, error } = await supabase
        .from("testimonials")
        .insert(payload)
        .select()
        .single();

      if (!error && data) {
        setTestimonials((current) => [...current, data]);
      }
    }

    setTestimonialOpen(false);
  };

  const deleteTestimonial = async (id: number) => {
    if (!window.confirm("Delete this testimonial?")) return;
    const { error } = await supabase.from("testimonials").delete().eq("id", id);
    if (!error) {
      setTestimonials((current) => current.filter((item) => item.id !== id));
    }
  };

  const saveSettings = async () => {
    setSettingsSaving(true);
    setSettingsMessage("");

    const payload = {
      ...settings,
      id: 1,
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from("site_settings")
      .upsert(payload)
      .select()
      .single();

    if (error) {
      console.error(error);
      setSettingsMessage("Could not save settings.");
    } else {
      setSettings(data);
      setSettingsMessage("Site settings saved.");
    }

    setSettingsSaving(false);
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
      <div className="mx-auto flex max-w-[1600px] gap-0">
        <aside className="hidden min-h-screen w-72 shrink-0 border-r border-white/10 bg-[#09162d] p-6 lg:flex lg:flex-col">
          <div className="flex items-center gap-3">
            <div className="overflow-hidden rounded-2xl bg-white p-2 shadow-lg">
              <img
                src="/images/destination-travels-logo.png"
                alt="Destination Travels"
                className="h-11 w-auto object-contain"
              />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300">
                Destination Travels
              </p>
              <p className="mt-1 font-bold">Control Centre</p>
            </div>
          </div>

          <nav className="mt-10 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
                  activeTab === item.id
                    ? "bg-amber-300 text-slate-950"
                    : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-current/10 bg-current/5">
                  {item.icon}
                </span>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-auto border-t border-white/10 pt-5">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="block rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-center text-sm font-semibold text-slate-300 hover:bg-white/[0.08] hover:text-white"
            >
              View live website ↗
            </a>

            <button
              type="button"
              onClick={handleLogout}
              className="mt-3 w-full rounded-2xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm font-bold text-rose-300 hover:bg-rose-500/20"
            >
              Log out
            </button>
          </div>
        </aside>

        <div className="min-w-0 flex-1 px-5 py-6 sm:px-8 lg:px-10">
          <header className="flex flex-col gap-5 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                Destination Travels
              </p>
              <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
                {navItems.find((item) => item.id === activeTab)?.label}
              </h1>
            </div>

            <div className="flex flex-wrap gap-2 lg:hidden">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`rounded-full px-4 py-2 text-xs font-bold ${
                    activeTab === item.id
                      ? "bg-amber-300 text-slate-950"
                      : "border border-white/10 bg-white/[0.05] text-slate-300"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </header>

          {activeTab === "overview" && (
            <section className="py-8">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                <StatCard label="Total enquiries" value={stats.total} />
                <StatCard label="New leads" value={stats.fresh} />
                <StatCard label="Contacted" value={stats.contacted} />
                <StatCard label="Booked" value={stats.booked} />
                <StatCard label="Published packages" value={stats.published} />
              </div>

              <div className="mt-8 grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
                <Panel title="Recent enquiries" eyebrow="Latest activity">
                  <div className="space-y-3">
                    {enquiries.slice(0, 6).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSelectedEnquiry(item);
                          setActiveTab("enquiries");
                        }}
                        className="flex w-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-left hover:bg-white/[0.07]"
                      >
                        <div>
                          <p className="font-bold">{item.name || "Traveller"}</p>
                          <p className="mt-1 text-xs text-slate-500">
                            {item.destination || "No destination"} · {getEnquirySource(item)}
                          </p>
                        </div>
                        <span className={`rounded-full border px-3 py-1 text-[10px] font-bold uppercase ${statusStyles[(item.status ?? "new").toLowerCase()] ?? statusStyles.new}`}>
                          {item.status ?? "new"}
                        </span>
                      </button>
                    ))}
                  </div>
                </Panel>

                <Panel title="Quick actions" eyebrow="Manage website">
                  <div className="grid gap-3">
                    <QuickAction label="Add package" onClick={() => { setActiveTab("packages"); openNewPackage(); }} />
                    <QuickAction label="Edit homepage" onClick={() => setActiveTab("homepage")} />
                    <QuickAction
  label="Add testimonial"
  onClick={() => {
    setActiveTab("homepage");
    openNewTestimonial();
  }}
/>
                    <QuickAction label="Update contact info" onClick={() => setActiveTab("settings")} />
                  </div>
                </Panel>
              </div>
            </section>
          )}

          {activeTab === "enquiries" && (
            <section className="py-8">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Total enquiries" value={stats.total} />
                <StatCard label="New enquiries" value={stats.fresh} />
                <StatCard label="Contacted" value={stats.contacted} />
                <StatCard label="Booked" value={stats.booked} />
              </div>

              <div className="mt-7 grid gap-3 md:grid-cols-[1fr_auto]">
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search customer, phone, destination..."
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-3.5 text-sm text-white outline-none placeholder:text-slate-500 focus:border-amber-300/50"
                />
                <select
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                  className="rounded-2xl border border-white/10 bg-[#0b1730] px-5 py-3.5 text-sm font-semibold text-white outline-none"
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
                <Notice tone="error">{errorMessage}</Notice>
              )}

              <div className="mt-6 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
                {loading ? (
                  <div className="p-10 text-center text-slate-400">Loading enquiries...</div>
                ) : filteredEnquiries.length === 0 ? (
                  <div className="p-10 text-center text-slate-400">No matching enquiries.</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[900px] text-left">
                      <thead className="border-b border-white/10 bg-white/[0.04]">
                        <tr className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                          <th className="px-6 py-4">Customer</th>
                          <th className="px-6 py-4">Source</th>
                          <th className="px-6 py-4">Destination</th>
                          <th className="px-6 py-4">Travel date</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4">Received</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredEnquiries.map((enquiry) => {
                          const status = (enquiry.status ?? "new").toLowerCase();
                          return (
                            <tr
                              key={enquiry.id}
                              onClick={() => setSelectedEnquiry(enquiry)}
                              className="cursor-pointer border-b border-white/[0.06] transition last:border-b-0 hover:bg-white/[0.05]"
                            >
                              <td className="px-6 py-5">
                                <p className="font-bold">{enquiry.name || "Unknown"}</p>
                                <p className="mt-1 text-xs text-slate-500">{enquiry.phone || "No phone"}</p>
                              </td>
                              <td className="px-6 py-5 text-xs text-slate-300">{getEnquirySource(enquiry)}</td>
                              <td className="px-6 py-5 text-sm text-slate-300">{enquiry.destination || "—"}</td>
                              <td className="px-6 py-5 text-sm text-slate-300">{formatTravelDate(enquiry.travel_date)}</td>
                              <td className="px-6 py-5">
                                <span className={`rounded-full border px-3 py-1.5 text-xs font-bold uppercase ${statusStyles[status] ?? statusStyles.new}`}>
                                  {status}
                                </span>
                              </td>
                              <td className="px-6 py-5 text-sm text-slate-500">{formatCreatedDate(enquiry.created_at)}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </section>
          )}

          {activeTab === "packages" && (
            <section className="py-8">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">Website content</p>
                  <h2 className="mt-2 text-3xl font-bold">Packages</h2>
                  <p className="mt-2 text-sm text-slate-400">Edit once and keep package content consistent across the site.</p>
                </div>
                <button
                  type="button"
                  onClick={openNewPackage}
                  className="rounded-full bg-amber-300 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-amber-200"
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
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-3.5 text-sm text-white outline-none placeholder:text-slate-500"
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

              {packageError && <Notice tone="error">{packageError}</Notice>}

              <div className="mt-6 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
                {packagesLoading ? (
                  <div className="p-10 text-center text-slate-400">Loading packages...</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left">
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
                            <td className="px-6 py-5 text-sm capitalize text-slate-300">{item.category}</td>
                            <td className="px-6 py-5 text-sm text-slate-300">{item.duration || "—"}</td>
                            <td className="px-6 py-5 font-bold text-amber-300">{item.price || "—"}</td>
                            <td className="px-6 py-5">
                              <span className={`rounded-full border px-3 py-1.5 text-xs font-bold ${item.published ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-300" : "border-slate-400/20 bg-slate-500/10 text-slate-300"}`}>
                                {item.published ? "Published" : "Hidden"}
                              </span>
                            </td>
                            <td className="px-6 py-5">
                              <div className="flex gap-2">
                                <button type="button" onClick={() => openEditPackage(item)} className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-bold hover:bg-white/10">Edit</button>
                                <button type="button" onClick={() => deletePackage(item)} className="rounded-full border border-rose-400/20 bg-rose-500/10 px-4 py-2 text-xs font-bold text-rose-300 hover:bg-rose-500/20">Delete</button>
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

          {activeTab === "homepage" && (
            <section className="py-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                  Mirrors your live homepage
                </p>
                <h2 className="mt-2 text-3xl font-bold">Homepage</h2>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
                  These sections follow the same order as app/page.tsx, so what you see here
                  matches what exists on the actual homepage.
                </p>
              </div>

              <div className="mt-8 grid gap-5 xl:grid-cols-2">
                <Panel title="1. Hero" eyebrow="components/Hero.tsx">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <TextField label="Top line / eyebrow" value={homepage.hero_eyebrow ?? ""} onChange={(value) => setHomepage((current) => ({ ...current, hero_eyebrow: value }))} />
                    <TextField label="Main title" value={homepage.hero_title ?? ""} onChange={(value) => setHomepage((current) => ({ ...current, hero_title: value }))} />
                    <TextField label="Highlighted title" value={homepage.hero_highlight ?? ""} onChange={(value) => setHomepage((current) => ({ ...current, hero_highlight: value }))} />
                    <TextField label="Explore packages button" value={homepage.hero_primary_cta ?? ""} onChange={(value) => setHomepage((current) => ({ ...current, hero_primary_cta: value }))} />
                  </div>
                  <div className="mt-4">
                    <TextArea label="Hero description" value={homepage.hero_subtitle ?? ""} onChange={(value) => setHomepage((current) => ({ ...current, hero_subtitle: value }))} />
                  </div>
                  <p className="mt-4 text-xs leading-5 text-slate-500">
                    Main title supports a line break with | — example: Travel beyond|the expected.
                  </p>
                </Panel>

                <Panel title="2. What's My Travel Vibe?" eyebrow="components/HomeTripPlanner.tsx">
                  <div className="rounded-2xl border border-amber-300/20 bg-amber-300/10 p-5">
                    <p className="font-bold text-amber-200">✨ What&apos;s My Travel Vibe?</p>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      This is the real homepage planner: vibe selection, budget, preferences,
                      traveller details and Supabase enquiry submission.
                    </p>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {["Escape Artist", "Main Character", "Explorer", "Luxe Seeker", "Food Hunter", "Wild Card"].map((vibe) => (
                      <div key={vibe} className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-slate-300">
                        {vibe}
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-xs text-slate-500">
                    Planner wording/options are shown here because this section exists on your homepage.
                  </p>
                </Panel>

                <HomepageMirrorCard
                  number="3"
                  title="Destination Cards"
                  file="components/DestinationCards.tsx"
                  description="The destination cards shown immediately after the hero."
                  action="Packages & destination data are managed from Packages."
                  onClick={() => setActiveTab("packages")}
                />

                <HomepageMirrorCard
                  number="4"
                  title="Why Choose Us"
                  file="components/WhyChooseUs.tsx"
                  description="The trust/reasons section on the cream background."
                />

                <HomepageMirrorCard
                  number="5"
                  title="Featured Packages"
                  file="components/FeaturedPackages.tsx"
                  description="Featured holiday cards shown on the homepage."
                  action="Edit package content"
                  onClick={() => setActiveTab("packages")}
                />

                <HomepageMirrorCard
                  number="6"
                  title="Travel Styles"
                  file="components/TravelStyles.tsx"
                  description="Honeymoon, family, adventure, group and other travel-style links."
                  action="Open Other Pages"
                  onClick={() => setActiveTab("pages")}
                />

                <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
                    components/Testimonials.tsx
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-4">
                    <h3 className="text-2xl font-bold">7. Testimonials</h3>
                    <button type="button" onClick={openNewTestimonial} className="rounded-full bg-amber-300 px-4 py-2 text-xs font-bold text-slate-950">
                      + Add
                    </button>
                  </div>
                  <div className="mt-5 space-y-3">
                    {testimonials.length === 0 ? (
                      <p className="text-sm text-slate-500">No database testimonials yet.</p>
                    ) : testimonials.slice(0, 4).map((item) => (
                      <button key={item.id} type="button" onClick={() => openEditTestimonial(item)} className="block w-full rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-left">
                        <p className="font-bold">{item.name}</p>
                        <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-400">{item.quote}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <HomepageMirrorCard
                  number="8"
                  title="Gallery"
                  file="components/Gallery.tsx"
                  description="The homepage travel-photo gallery."
                />

                <HomepageMirrorCard
                  number="9"
                  title="Footer"
                  file="components/Footer.tsx"
                  description="Footer links, business information and social links."
                  action="Open Navbar & Footer"
                  onClick={() => setActiveTab("global")}
                />

                <HomepageMirrorCard
                  number="10"
                  title="Floating WhatsApp"
                  file="components/FloatingWhatsApp.tsx"
                  description="The floating WhatsApp contact button visible across the website."
                  action="Open global settings"
                  onClick={() => setActiveTab("global")}
                />
              </div>

              {homepageMessage && <Notice tone="success">{homepageMessage}</Notice>}

              <button
                type="button"
                disabled={homepageSaving}
                onClick={saveHomepage}
                className="mt-7 rounded-full bg-amber-300 px-7 py-3.5 text-sm font-bold text-slate-950 disabled:opacity-50"
              >
                {homepageSaving ? "Saving..." : "Save Hero Changes"}
              </button>
            </section>
          )}

          {activeTab === "pages" && (
            <section className="py-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                Actual routes in your project
              </p>
              <h2 className="mt-2 text-3xl font-bold">Other Pages</h2>
              <p className="mt-2 text-sm text-slate-400">
                No invented pages — this list comes from the routes that exist in your project.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {[
                  ["Domestic", "/domestic", "Domestic landing page + destination pages"],
                  ["International", "/international", "International landing page + destination pages"],
                  ["Europe", "/europe", "Europe page"],
                  ["About", "/about", "About Destination Travels"],
                  ["Contact", "/contact", "Contact page and enquiry form"],
                  ["Educational Tours", "/educational-tours", "Educational travel page"],
                  ["Honeymoon", "/travel-styles/honeymoon", "Honeymoon travel-style page"],
                  ["Family Holidays", "/travel-styles/family-holidays", "Family holiday page"],
                  ["Group Tours", "/travel-styles/group-tours", "Group tours page"],
                  ["Corporate Travel", "/travel-styles/corporate-travel", "Corporate travel page"],
                  ["Adventure Tours", "/travel-styles/adventure-tours", "Adventure tours page"],
                  ["Wishlist", "/wishlist", "Customer wishlist page"],
                ].map(([name, href, description]) => (
                  <div key={href} className="rounded-[1.7rem] border border-white/10 bg-white/[0.04] p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-amber-300">{href}</p>
                    <h3 className="mt-2 text-xl font-bold">{name}</h3>
                    <p className="mt-3 min-h-[40px] text-sm leading-6 text-slate-400">{description}</p>
                    <a href={href} target="_blank" rel="noreferrer" className="mt-5 inline-flex rounded-full border border-white/10 px-4 py-2 text-xs font-bold text-slate-300 hover:bg-white/10">
                      View page ↗
                    </a>
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeTab === "global" && (
            <section className="py-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                Used across the website
              </p>
              <h2 className="mt-2 text-3xl font-bold">Navbar, Footer & Contact</h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
                Global information belongs here once — phone, WhatsApp, email, address and social links.
              </p>

              <div className="mt-8 grid gap-6 xl:grid-cols-2">
                <Panel title="Contact information" eyebrow="Global">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <TextField label="Phone" value={settings.phone ?? ""} onChange={(value) => setSettings((current) => ({ ...current, phone: value }))} />
                    <TextField label="WhatsApp" value={settings.whatsapp ?? ""} onChange={(value) => setSettings((current) => ({ ...current, whatsapp: value }))} />
                    <TextField label="Email" value={settings.email ?? ""} onChange={(value) => setSettings((current) => ({ ...current, email: value }))} />
                    <TextField label="Office address" value={settings.office_address ?? ""} onChange={(value) => setSettings((current) => ({ ...current, office_address: value }))} />
                  </div>
                </Panel>

                <Panel title="Social links" eyebrow="Footer">
                  <div className="grid gap-4">
                    <TextField label="Instagram" value={settings.instagram ?? ""} onChange={(value) => setSettings((current) => ({ ...current, instagram: value }))} />
                    <TextField label="Facebook" value={settings.facebook ?? ""} onChange={(value) => setSettings((current) => ({ ...current, facebook: value }))} />
                    <TextField label="YouTube" value={settings.youtube ?? ""} onChange={(value) => setSettings((current) => ({ ...current, youtube: value }))} />
                  </div>
                </Panel>

                <Panel title="Navbar" eyebrow="components/Navbar.tsx">
                  <p className="text-sm leading-6 text-slate-400">
                    Your actual Navbar component is represented here as a global website element.
                  </p>
                </Panel>

                <Panel title="Footer & Floating WhatsApp" eyebrow="components/Footer.tsx + FloatingWhatsApp.tsx">
                  <TextArea label="Footer text" value={settings.footer_text ?? ""} onChange={(value) => setSettings((current) => ({ ...current, footer_text: value }))} />
                  <p className="mt-4 text-xs leading-5 text-slate-500">
                    WhatsApp belongs here globally so the same number can be used by the footer, floating button and planners.
                  </p>
                </Panel>
              </div>

              {settingsMessage && <Notice tone="success">{settingsMessage}</Notice>}

              <button
                type="button"
                disabled={settingsSaving}
                onClick={saveSettings}
                className="mt-7 rounded-full bg-amber-300 px-7 py-3.5 text-sm font-bold text-slate-950 disabled:opacity-50"
              >
                {settingsSaving ? "Saving..." : "Save Global Settings"}
              </button>
            </section>
          )}

          {activeTab === "settings" && (
            <section className="py-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">Admin system</p>
              <h2 className="mt-2 text-3xl font-bold">Site Settings</h2>

              <div className="mt-8 grid gap-5 md:grid-cols-2">
                <Panel title="Website content" eyebrow="Structure">
                  <p className="text-sm leading-7 text-slate-400">
                    Homepage follows the exact component order from app/page.tsx. Destination/package
                    data stays under Packages. Other routes stay under Other Pages. Reusable contact
                    information stays under Navbar & Footer.
                  </p>
                </Panel>

                <Panel title="Database" eyebrow="Supabase">
                  <p className="text-sm leading-7 text-slate-400">
                    Enquiries, packages, homepage content, testimonials and global settings use your
                    existing Supabase project. This dashboard does not create a second website.
                  </p>
                </Panel>
              </div>
            </section>
          )}
        </div>
      </div>

      {selectedEnquiry && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedEnquiry(null);
          }}
        >
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[2rem] border border-white/10 bg-[#0b1730] p-6 sm:rounded-[2rem] sm:p-8">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">Enquiry #{selectedEnquiry.id}</p>
                <h3 className="mt-2 text-3xl font-bold">{selectedEnquiry.name || "Traveller"}</h3>
                <p className="mt-2 text-sm text-slate-400">{selectedEnquiry.destination || "Destination not specified"}</p>
              </div>
              <button type="button" onClick={() => setSelectedEnquiry(null)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-xl">×</button>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <DetailCard label="Source" value={getEnquirySource(selectedEnquiry)} />
              <DetailCard label="Phone" value={selectedEnquiry.phone} />
              <DetailCard label="Email" value={selectedEnquiry.email} />
              <DetailCard label="Travel date" value={formatTravelDate(selectedEnquiry.travel_date)} />
              <DetailCard label="Travellers" value={selectedEnquiry.travelers} />
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">Trip preferences</p>
              <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-7 text-slate-300">{selectedEnquiry.message || "No extra details provided."}</pre>
            </div>

            <div className="mt-6">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">Update status</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {["new", "contacted", "quoted", "booked", "closed"].map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => updateStatus(selectedEnquiry.id, status)}
                    className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] ${
                      (selectedEnquiry.status ?? "new").toLowerCase() === status
                        ? statusStyles[status]
                        : "border-white/10 bg-white/[0.04] text-slate-400"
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
                  href={`https://wa.me/${normalisePhone(selectedEnquiry.phone)}?text=${encodeURIComponent(
                    `Hi ${selectedEnquiry.name || ""}, this is Destination Travels regarding your ${selectedEnquiry.destination || ""} enquiry.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 rounded-full bg-[#176b4d] px-5 py-3.5 text-center text-sm font-bold"
                >
                  WhatsApp customer
                </a>
              )}
              {selectedEnquiry.email && (
                <a href={`mailto:${selectedEnquiry.email}`} className="flex-1 rounded-full border border-white/10 bg-white/[0.05] px-5 py-3.5 text-center text-sm font-bold">
                  Email customer
                </a>
              )}
            </div>

            <button
              type="button"
              disabled={deletingId === selectedEnquiry.id}
              onClick={() => deleteEnquiry(selectedEnquiry.id)}
              className="mt-5 rounded-full border border-rose-400/20 bg-rose-500/10 px-5 py-3 text-sm font-bold text-rose-300"
            >
              {deletingId === selectedEnquiry.id ? "Deleting..." : "Delete enquiry"}
            </button>
          </div>
        </div>
      )}

      {packageEditorOpen && (
        <div className="fixed inset-0 z-[110] flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-6">
          <div className="max-h-[94vh] w-full max-w-4xl overflow-y-auto rounded-t-[2rem] border border-white/10 bg-[#0b1730] p-6 sm:rounded-[2rem] sm:p-8">
            <div className="flex items-start justify-between gap-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">Package editor</p>
                <h3 className="mt-2 text-3xl font-bold">{editingPackageId ? "Edit package" : "Add package"}</h3>
              </div>
              <button type="button" onClick={() => setPackageEditorOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-xl">×</button>
            </div>

            {packageError && <Notice tone="error">{packageError}</Notice>}

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <TextField label="Package name *" value={packageForm.name} onChange={(value) => setPackageForm((f) => ({ ...f, name: value }))} />
              <TextField label="Slug *" value={packageForm.slug} onChange={(value) => setPackageForm((f) => ({ ...f, slug: value }))} />
              <SelectField label="Category" value={packageForm.category} onChange={(value) => setPackageForm((f) => ({ ...f, category: value }))} />
              <TextField label="Location" value={packageForm.location} onChange={(value) => setPackageForm((f) => ({ ...f, location: value }))} />
              <TextField label="Duration" value={packageForm.duration} onChange={(value) => setPackageForm((f) => ({ ...f, duration: value }))} />
              <TextField label="Price" value={packageForm.price} onChange={(value) => setPackageForm((f) => ({ ...f, price: value }))} />
              <TextField label="Ideal for" value={packageForm.ideal_for} onChange={(value) => setPackageForm((f) => ({ ...f, ideal_for: value }))} />
              <TextField label="Image URL" value={packageForm.image} onChange={(value) => setPackageForm((f) => ({ ...f, image: value }))} />
              <TextField label="Title line one" value={packageForm.title_line_one} onChange={(value) => setPackageForm((f) => ({ ...f, title_line_one: value }))} />
              <TextField label="Title line two" value={packageForm.title_line_two} onChange={(value) => setPackageForm((f) => ({ ...f, title_line_two: value }))} />
            </div>

            <div className="mt-4 space-y-4">
              <TextArea label="Tagline" value={packageForm.tagline} onChange={(value) => setPackageForm((f) => ({ ...f, tagline: value }))} />
              <TextArea label="Hero description" value={packageForm.hero_description} onChange={(value) => setPackageForm((f) => ({ ...f, hero_description: value }))} />
              <TextField label="Content heading" value={packageForm.heading} onChange={(value) => setPackageForm((f) => ({ ...f, heading: value }))} />
              <TextArea label="Description" value={packageForm.description} onChange={(value) => setPackageForm((f) => ({ ...f, description: value }))} />
              <TextArea label="Highlights description" value={packageForm.highlights_description} onChange={(value) => setPackageForm((f) => ({ ...f, highlights_description: value }))} />
              <TextArea label="Inclusions — one item per line" value={packageForm.inclusions} onChange={(value) => setPackageForm((f) => ({ ...f, inclusions: value }))} rows={6} />
              <TextArea
                label={packageForm.category === "domestic" ? "Highlights — icon | title | description" : "Highlights — one item per line"}
                value={packageForm.highlights}
                onChange={(value) => setPackageForm((f) => ({ ...f, highlights: value }))}
                rows={7}
              />
            </div>

            <label className="mt-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <input type="checkbox" checked={packageForm.published} onChange={(event) => setPackageForm((f) => ({ ...f, published: event.target.checked }))} className="h-5 w-5" />
              <span className="font-semibold">Published on website</span>
            </label>

            <div className="mt-7 flex justify-end gap-3">
              <button type="button" onClick={() => setPackageEditorOpen(false)} className="rounded-full border border-white/10 px-5 py-3 text-sm font-bold text-slate-300">Cancel</button>
              <button type="button" disabled={packageSaving} onClick={savePackage} className="rounded-full bg-amber-300 px-6 py-3 text-sm font-bold text-slate-950 disabled:opacity-50">
                {packageSaving ? "Saving..." : "Save package"}
              </button>
            </div>
          </div>
        </div>
      )}

      {testimonialOpen && (
        <div className="fixed inset-0 z-[120] flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-6">
          <div className="w-full max-w-xl rounded-t-[2rem] border border-white/10 bg-[#0b1730] p-6 sm:rounded-[2rem] sm:p-8">
            <div className="flex items-start justify-between gap-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">Testimonial editor</p>
                <h3 className="mt-2 text-3xl font-bold">{editingTestimonialId ? "Edit testimonial" : "Add testimonial"}</h3>
              </div>
              <button type="button" onClick={() => setTestimonialOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-xl">×</button>
            </div>

            <div className="mt-7 space-y-4">
              <TextField label="Customer name" value={testimonialForm.name} onChange={(value) => setTestimonialForm((f) => ({ ...f, name: value }))} />
              <TextField label="Location" value={testimonialForm.location} onChange={(value) => setTestimonialForm((f) => ({ ...f, location: value }))} />
              <TextArea label="Testimonial" value={testimonialForm.quote} onChange={(value) => setTestimonialForm((f) => ({ ...f, quote: value }))} rows={5} />
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField label="Rating (1-5)" value={String(testimonialForm.rating)} onChange={(value) => setTestimonialForm((f) => ({ ...f, rating: Math.max(1, Math.min(5, Number(value) || 5)) }))} />
                <TextField label="Sort order" value={String(testimonialForm.sort_order)} onChange={(value) => setTestimonialForm((f) => ({ ...f, sort_order: Number(value) || 0 }))} />
              </div>
              <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <input type="checkbox" checked={testimonialForm.published} onChange={(event) => setTestimonialForm((f) => ({ ...f, published: event.target.checked }))} />
                <span className="font-semibold">Published</span>
              </label>
            </div>

            <div className="mt-7 flex justify-end gap-3">
              <button type="button" onClick={() => setTestimonialOpen(false)} className="rounded-full border border-white/10 px-5 py-3 text-sm font-bold text-slate-300">Cancel</button>
              <button type="button" onClick={saveTestimonial} className="rounded-full bg-amber-300 px-6 py-3 text-sm font-bold text-slate-950">Save testimonial</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function HomepageMirrorCard({
  number,
  title,
  file,
  description,
  action,
  onClick,
}: {
  number: string;
  title: string;
  file: string;
  description: string;
  action?: string;
  onClick?: () => void;
}) {
  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">{file}</p>
      <h3 className="mt-2 text-2xl font-bold">{number}. {title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
      {action && onClick && (
        <button
          type="button"
          onClick={onClick}
          className="mt-5 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-bold text-slate-300 hover:bg-white/10"
        >
          {action} →
        </button>
      )}
    </div>
  );
}

function Panel({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">{eyebrow}</p>
      <h3 className="mt-2 text-2xl font-bold">{title}</h3>
      <div className="mt-5">{children}</div>
    </div>
  );
}

function QuickAction({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-left text-sm font-bold hover:border-amber-300/30 hover:bg-amber-300/10"
    >
      {label}
      <span className="text-amber-300">→</span>
    </button>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-[1.6rem] border border-white/10 bg-white/[0.05] p-6">
      <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">{label}</p>
      <p className="mt-3 text-4xl font-bold">{value}</p>
    </div>
  );
}

function DetailCard({ label, value }: { label: string; value: string | null }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{label}</p>
      <p className="mt-2 break-words text-sm font-semibold">{value || "—"}</p>
    </div>
  );
}

function TextField({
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
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-amber-300/50"
      />
    </label>
  );
}

function TextArea({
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
      <textarea
        rows={rows}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full resize-y rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm leading-6 text-white outline-none focus:border-amber-300/50"
      />
    </label>
  );
}

function SelectField({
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
      <select value={value} onChange={(event) => onChange(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-[#0b1730] px-4 py-3 text-sm text-white outline-none">
        <option value="domestic">Domestic</option>
        <option value="international">International</option>
      </select>
    </label>
  );
}

function Notice({
  children,
  tone,
}: {
  children: React.ReactNode;
  tone: "success" | "error";
}) {
  return (
    <div className={`mt-5 rounded-2xl border px-5 py-4 text-sm font-semibold ${
      tone === "success"
        ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-300"
        : "border-rose-400/20 bg-rose-500/10 text-rose-300"
    }`}>
      {children}
    </div>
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

function getEnquirySource(enquiry: Enquiry) {
  const destination = (enquiry.destination ?? "").toLowerCase();
  const message = (enquiry.message ?? "").toLowerCase();

  if (destination === "travel vibe" || message.includes("travel vibe enquiry")) {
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
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function normalisePhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length === 10 ? `91${digits}` : digits;
}