"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Tab =
  | "overview"
  | "enquiries"
  | "packages"
  | "hot_deals"
  | "homepage"
  | "pages"
  | "testimonials"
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

type HotDeal = {
  id: number;
  destination: string;
  title: string;
  price: string;
  duration: string | null;
  departure_from: string | null;
  hotel: string | null;
  room: string | null;
  validity: string | null;
  image_url: string | null;
  spotlight_badge: string | null;
  promo_label: string | null;
  hero_line: string | null;
  cta_text: string | null;
  flights_included: boolean;
  breakfast_included: boolean;
  private_transfers: boolean;
  highlights: string[] | null;
  featured: boolean;
  active: boolean;
  sort_order: number;
  created_at: string;
};

type HotDealForm = {
  destination: string;
  title: string;
  price: string;
  duration: string;
  departure_from: string;
  hotel: string;
  room: string;
  validity: string;
  image_url: string;
  spotlight_badge: string;
  promo_label: string;
  hero_line: string;
  cta_text: string;
  flights_included: boolean;
  breakfast_included: boolean;
  private_transfers: boolean;
  highlights: string;
  featured: boolean;
  active: boolean;
  sort_order: number;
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


type GalleryItem = {
  id: number;
  image: string;
  destination: string;
  caption: string;
  size: string;
  href: string;
  published: boolean;
  sort_order: number;
};

type PageContentRow = {
  page_key: string;
  route: string;
  title: string;
  content: Record<string, any>;
  updated_at?: string | null;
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

const emptyHotDealForm: HotDealForm = {
  destination: "",
  title: "",
  price: "",
  duration: "",
  departure_from: "",
  hotel: "",
  room: "",
  validity: "",
  image_url: "",
  spotlight_badge: "HOT RIGHT NOW",
  promo_label: "ALL-INCLUSIVE ESCAPE",
  hero_line: "Flights · Breakfast · Private transfers · Experiences",
  cta_text: "EXPLORE DEAL",
  flights_included: true,
  breakfast_included: true,
  private_transfers: true,
  highlights: "",
  featured: true,
  active: true,
  sort_order: 0,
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
  { id: "hot_deals", label: "Hot Deals", icon: "🔥" },
  { id: "homepage", label: "Homepage", icon: "◆" },
  { id: "pages", label: "Other Pages", icon: "▤" },
  { id: "testimonials", label: "Testimonials", icon: "★" },
  { id: "settings", label: "Site settings", icon: "⚙" },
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

  const [hotDeals, setHotDeals] = useState<HotDeal[]>([]);
  const [hotDealsLoading, setHotDealsLoading] = useState(true);
  const [hotDealEditorOpen, setHotDealEditorOpen] = useState(false);
  const [editingHotDealId, setEditingHotDealId] = useState<number | null>(null);
  const [hotDealForm, setHotDealForm] = useState<HotDealForm>(emptyHotDealForm);
  const [hotDealSaving, setHotDealSaving] = useState(false);
  const [hotDealMessage, setHotDealMessage] = useState("");

  const [homepage, setHomepage] = useState<HomepageContent>(emptyHomepage);
  const [homepageSaving, setHomepageSaving] = useState(false);
  const [homepageMessage, setHomepageMessage] = useState("");

  const [sections, setSections] = useState<Record<string, any>>({});
  const [sectionsSaving, setSectionsSaving] = useState(false);
  const [sectionsMessage, setSectionsMessage] = useState("");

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

  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [gallerySavingId, setGallerySavingId] = useState<number | null>(null);
  const [galleryMessage, setGalleryMessage] = useState("");

  const [pageContent, setPageContent] = useState<PageContentRow[]>([]);
  const [pageSavingKey, setPageSavingKey] = useState<string | null>(null);
  const [pageMessage, setPageMessage] = useState("");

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
        hotDealResult,
        homepageResult,
        testimonialsResult,
        settingsResult,
        homepageSectionsResult,
        galleryResult,
        pageContentResult,
      ] = await Promise.all([
        supabase.from("enquiries").select("*").order("created_at", { ascending: false }),
        supabase.from("packages").select("*").order("created_at", { ascending: false }),
        supabase.from("hot_deals").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: false }),
        supabase.from("homepage_content").select("*").eq("id", 1).maybeSingle(),
        supabase.from("testimonials").select("*").order("sort_order", { ascending: true }),
        supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
        supabase.from("homepage_sections").select("section_key, content"),
        supabase.from("gallery_items").select("*").order("sort_order", { ascending: true }),
        supabase.from("page_content").select("*").order("title", { ascending: true }),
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

      if (hotDealResult.error) {
        console.error(hotDealResult.error);
        setHotDealMessage(`Could not load hot deals: ${hotDealResult.error.message}`);
      } else {
        setHotDeals(hotDealResult.data ?? []);
      }
      setHotDealsLoading(false);

      if (!homepageResult.error && homepageResult.data) {
        setHomepage(homepageResult.data);
      }

      if (!testimonialsResult.error) {
        setTestimonials(testimonialsResult.data ?? []);
      }

      if (!settingsResult.error && settingsResult.data) {
        setSettings(settingsResult.data);
      }
      if (!homepageSectionsResult.error) {
        const nextSections: Record<string, any> = {};
        (homepageSectionsResult.data ?? []).forEach((row: any) => {
          nextSections[row.section_key] = row.content ?? {};
        });
        setSections(nextSections);
      }
      if (!galleryResult.error) {
        setGalleryItems(galleryResult.data ?? []);
      }
      if (!pageContentResult.error) {
        setPageContent(pageContentResult.data ?? []);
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

  const openNewHotDeal = () => {
    setEditingHotDealId(null);
    setHotDealForm({ ...emptyHotDealForm, sort_order: hotDeals.length });
    setHotDealMessage("");
    setHotDealEditorOpen(true);
  };

  const openEditHotDeal = (item: HotDeal) => {
    setEditingHotDealId(item.id);
    setHotDealForm({
      destination: item.destination ?? "",
      title: item.title ?? "",
      price: item.price ?? "",
      duration: item.duration ?? "",
      departure_from: item.departure_from ?? "",
      hotel: item.hotel ?? "",
      room: item.room ?? "",
      validity: item.validity ?? "",
      image_url: item.image_url ?? "",
      spotlight_badge: item.spotlight_badge ?? "HOT RIGHT NOW",
      promo_label: item.promo_label ?? "ALL-INCLUSIVE ESCAPE",
      hero_line: item.hero_line ?? "",
      cta_text: item.cta_text ?? "EXPLORE DEAL",
      flights_included: item.flights_included ?? false,
      breakfast_included: item.breakfast_included ?? false,
      private_transfers: item.private_transfers ?? false,
      highlights: Array.isArray(item.highlights) ? item.highlights.join("\n") : "",
      featured: item.featured ?? true,
      active: item.active ?? true,
      sort_order: item.sort_order ?? 0,
    });
    setHotDealMessage("");
    setHotDealEditorOpen(true);
  };

  const saveHotDeal = async () => {
    if (!hotDealForm.destination.trim() || !hotDealForm.title.trim() || !hotDealForm.price.trim()) {
      setHotDealMessage("Destination, title and starting price are required.");
      return;
    }

    setHotDealSaving(true);
    setHotDealMessage("");

    const payload = {
      destination: hotDealForm.destination.trim(),
      title: hotDealForm.title.trim(),
      price: hotDealForm.price.trim(),
      duration: hotDealForm.duration.trim() || null,
      departure_from: hotDealForm.departure_from.trim() || null,
      hotel: hotDealForm.hotel.trim() || null,
      room: hotDealForm.room.trim() || null,
      validity: hotDealForm.validity.trim() || null,
      image_url: hotDealForm.image_url.trim() || null,
      spotlight_badge: hotDealForm.spotlight_badge.trim() || null,
      promo_label: hotDealForm.promo_label.trim() || null,
      hero_line: hotDealForm.hero_line.trim() || null,
      cta_text: hotDealForm.cta_text.trim() || null,
      flights_included: hotDealForm.flights_included,
      breakfast_included: hotDealForm.breakfast_included,
      private_transfers: hotDealForm.private_transfers,
      highlights: hotDealForm.highlights.split("\n").map((item) => item.trim()).filter(Boolean),
      featured: hotDealForm.featured,
      active: hotDealForm.active,
      sort_order: Number(hotDealForm.sort_order) || 0,
    };

    try {
      if (editingHotDealId) {
        const { data, error } = await supabase.from("hot_deals").update(payload).eq("id", editingHotDealId).select().single();
        if (error) throw error;
        setHotDeals((current) => current.map((item) => item.id === editingHotDealId ? data : item).sort((a,b) => a.sort_order - b.sort_order));
        setHotDealMessage("Hot deal updated.");
      } else {
        const { data, error } = await supabase.from("hot_deals").insert(payload).select().single();
        if (error) throw error;
        setHotDeals((current) => [...current, data].sort((a,b) => a.sort_order - b.sort_order));
        setHotDealMessage("Hot deal added.");
      }
      setHotDealEditorOpen(false);
      setEditingHotDealId(null);
      setHotDealForm(emptyHotDealForm);
    } catch (error: any) {
      console.error(error);
      setHotDealMessage(`Could not save hot deal: ${error?.message || "Unknown error"}`);
    } finally {
      setHotDealSaving(false);
    }
  };

  const deleteHotDeal = async (item: HotDeal) => {
    if (!window.confirm(`Delete ${item.title} permanently?`)) return;
    const { error } = await supabase.from("hot_deals").delete().eq("id", item.id);
    if (error) {
      console.error(error);
      setHotDealMessage(`Could not delete hot deal: ${error.message}`);
      return;
    }
    setHotDeals((current) => current.filter((deal) => deal.id !== item.id));
    setHotDealMessage("Hot deal deleted.");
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

  const updateSection = (
    key: string,
    updater: (current: any) => any
  ) => {
    setSections((current) => ({
      ...current,
      [key]: updater(current[key] ?? {}),
    }));
  };

  const saveHomepageSections = async () => {
    setSectionsSaving(true);
    setSectionsMessage("");

    const rows = Object.entries(sections).map(([section_key, content]) => ({
      section_key,
      content,
      updated_at: new Date().toISOString(),
    }));

    const { error } = await supabase
      .from("homepage_sections")
      .upsert(rows, { onConflict: "section_key" });

    if (error) {
      console.error(error);
      setSectionsMessage(`Could not save: ${error.message}`);
    } else {
      setSectionsMessage("Homepage sections saved.");
    }

    setSectionsSaving(false);
  };

  const addGalleryItem = () => {
    const tempId = -Date.now();
    setGalleryItems((current) => [
      ...current,
      {
        id: tempId,
        image: "",
        destination: "",
        caption: "",
        size: "",
        href: "/",
        published: true,
        sort_order: current.length + 1,
      },
    ]);
  };

  const updateGalleryItem = (
    id: number,
    field: keyof GalleryItem,
    value: string | number | boolean
  ) => {
    setGalleryItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const saveGalleryItem = async (item: GalleryItem) => {
    if (!item.image.trim() || !item.destination.trim() || !item.caption.trim()) {
      setGalleryMessage("Image URL, destination and caption are required.");
      return;
    }

    setGallerySavingId(item.id);
    setGalleryMessage("");

    const payload = {
      image: item.image.trim(),
      destination: item.destination.trim(),
      caption: item.caption.trim(),
      size: item.size ?? "",
      href: item.href?.trim() || "/",
      published: item.published,
      sort_order: Number(item.sort_order) || 0,
    };

    if (item.id < 0) {
      const { data, error } = await supabase
        .from("gallery_items")
        .insert(payload)
        .select()
        .single();

      if (error) {
        setGalleryMessage(`Could not add image: ${error.message}`);
      } else {
        setGalleryItems((current) =>
          current.map((row) => (row.id === item.id ? data : row))
        );
        setGalleryMessage("Gallery image added.");
      }
    } else {
      const { data, error } = await supabase
        .from("gallery_items")
        .update(payload)
        .eq("id", item.id)
        .select()
        .single();

      if (error) {
        setGalleryMessage(`Could not save image: ${error.message}`);
      } else {
        setGalleryItems((current) =>
          current.map((row) => (row.id === item.id ? data : row))
        );
        setGalleryMessage("Gallery image saved.");
      }
    }

    setGallerySavingId(null);
  };

  const deleteGalleryItem = async (item: GalleryItem) => {
    if (!window.confirm(`Remove ${item.destination || "this image"} from the gallery?`)) return;

    if (item.id < 0) {
      setGalleryItems((current) => current.filter((row) => row.id !== item.id));
      return;
    }

    const { error } = await supabase
      .from("gallery_items")
      .delete()
      .eq("id", item.id);

    if (error) {
      setGalleryMessage(`Could not delete image: ${error.message}`);
      return;
    }

    setGalleryItems((current) => current.filter((row) => row.id !== item.id));
    setGalleryMessage("Gallery image removed.");
  };

  const updatePageContent = (
    pageKey: string,
    field: string,
    value: string
  ) => {
    setPageContent((current) =>
      current.map((page) =>
        page.page_key === pageKey
          ? {
              ...page,
              content: {
                ...page.content,
                [field]: value,
              },
            }
          : page
      )
    );
  };

  const savePageContent = async (page: PageContentRow) => {
    setPageSavingKey(page.page_key);
    setPageMessage("");

    const { data, error } = await supabase
      .from("page_content")
      .update({
        content: page.content,
        updated_at: new Date().toISOString(),
      })
      .eq("page_key", page.page_key)
      .select()
      .single();

    if (error) {
      setPageMessage(`Could not save ${page.title}: ${error.message}`);
    } else if (data) {
      setPageContent((current) =>
        current.map((item) =>
          item.page_key === page.page_key ? data : item
        )
      );
      setPageMessage(`${page.title} saved.`);
    }

    setPageSavingKey(null);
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
                    <QuickAction label="Add hot deal" onClick={() => { setActiveTab("hot_deals"); openNewHotDeal(); }} />
                    <QuickAction label="Edit homepage" onClick={() => setActiveTab("homepage")} />
                    <QuickAction label="Add testimonial" onClick={() => { setActiveTab("testimonials"); openNewTestimonial(); }} />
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

          {activeTab === "hot_deals" && (
            <section className="py-8">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">Limited-time offers</p>
                  <h2 className="mt-2 text-3xl font-bold">Hot Deals</h2>
                  <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">Add short-term offers here. Mark a deal Featured to show it on the homepage, or switch Active off when the offer expires.</p>
                </div>
                <button type="button" onClick={openNewHotDeal} className="rounded-full bg-amber-300 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-amber-200">+ Add Hot Deal</button>
              </div>

              {hotDealMessage && <p className="mt-5 rounded-2xl border border-amber-300/20 bg-amber-300/10 px-5 py-4 text-sm font-semibold text-amber-200">{hotDealMessage}</p>}

              <div className="mt-7 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
                {hotDealsLoading ? (
                  <div className="p-10 text-center text-slate-400">Loading hot deals...</div>
                ) : hotDeals.length === 0 ? (
                  <div className="p-10 text-center"><p className="font-bold">No hot deals yet.</p><p className="mt-2 text-sm text-slate-500">Add your first limited-time offer when you get a strong deal.</p></div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[980px] text-left">
                      <thead className="border-b border-white/10 bg-white/[0.04]"><tr className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500"><th className="px-6 py-4">Offer</th><th className="px-6 py-4">Price</th><th className="px-6 py-4">Travel</th><th className="px-6 py-4">Validity</th><th className="px-6 py-4">Homepage</th><th className="px-6 py-4">Status</th><th className="px-6 py-4">Actions</th></tr></thead>
                      <tbody>
                        {hotDeals.map((item) => (
                          <tr key={item.id} className="border-b border-white/[0.06] last:border-b-0">
                            <td className="px-6 py-5"><div className="flex items-center gap-4"><div className="h-14 w-20 overflow-hidden rounded-xl border border-white/10 bg-slate-950">{item.image_url ? <img src={item.image_url} alt={item.destination} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-xs text-slate-600">No image</div>}</div><div><p className="font-bold">{item.title}</p><p className="mt-1 text-xs text-slate-500">{item.destination}{item.departure_from ? ` · Ex ${item.departure_from}` : ""}</p></div></div></td>
                            <td className="px-6 py-5"><p className="font-bold text-amber-300">{item.price}</p><p className="mt-1 text-xs text-slate-500">Starting price</p></td>
                            <td className="px-6 py-5 text-sm text-slate-300"><p>{item.duration || "—"}</p><p className="mt-1 text-xs text-slate-500">{item.flights_included ? "Flights included" : "Flights not included"}</p></td>
                            <td className="px-6 py-5 text-sm text-slate-300">{item.validity || "—"}</td>
                            <td className="px-6 py-5"><span className={`rounded-full border px-3 py-1.5 text-xs font-bold ${item.featured ? "border-amber-400/20 bg-amber-500/10 text-amber-300" : "border-slate-400/20 bg-slate-500/10 text-slate-300"}`}>{item.featured ? "Featured" : "Not featured"}</span></td>
                            <td className="px-6 py-5"><span className={`rounded-full border px-3 py-1.5 text-xs font-bold ${item.active ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-300" : "border-slate-400/20 bg-slate-500/10 text-slate-300"}`}>{item.active ? "Active" : "Inactive"}</span></td>
                            <td className="px-6 py-5"><div className="flex gap-2"><button type="button" onClick={() => openEditHotDeal(item)} className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-bold hover:bg-white/10">Edit</button><button type="button" onClick={() => deleteHotDeal(item)} className="rounded-full border border-rose-400/20 bg-rose-500/10 px-4 py-2 text-xs font-bold text-rose-300 hover:bg-rose-500/20">Delete</button></div></td>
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
                  REAL HOMEPAGE EDITOR
                </p>
                <h2 className="mt-2 text-3xl font-bold">Edit what is actually on your homepage</h2>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
                  Hero → What's My Travel Vibe? → Destination Cards → Why Choose Us → Featured Packages → Travel Styles → Testimonials → Gallery
                </p>
              </div>

              <div className="mt-8 space-y-6">
                <Panel title="1. Hero" eyebrow="components/Hero.tsx">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <TextField label="Top line" value={homepage.hero_eyebrow ?? ""} onChange={(value) => setHomepage((c) => ({ ...c, hero_eyebrow: value }))} />
                    <TextField label="Main title" value={homepage.hero_title ?? ""} onChange={(value) => setHomepage((c) => ({ ...c, hero_title: value }))} />
                    <TextField label="Highlighted title" value={homepage.hero_highlight ?? ""} onChange={(value) => setHomepage((c) => ({ ...c, hero_highlight: value }))} />
                    <TextField label="Explore packages button" value={homepage.hero_primary_cta ?? ""} onChange={(value) => setHomepage((c) => ({ ...c, hero_primary_cta: value }))} />
                  </div>
                  <div className="mt-4">
                    <TextArea label="Hero description" value={homepage.hero_subtitle ?? ""} onChange={(value) => setHomepage((c) => ({ ...c, hero_subtitle: value }))} />
                  </div>
                  <button type="button" disabled={homepageSaving} onClick={saveHomepage}
                    className="mt-5 rounded-full bg-amber-300 px-6 py-3 text-sm font-bold text-slate-950 disabled:opacity-50">
                    {homepageSaving ? "Saving..." : "Save Hero"}
                  </button>
                  {homepageMessage && <Notice tone="success">{homepageMessage}</Notice>}
                </Panel>

                <Panel title="2. What's My Travel Vibe?" eyebrow="components/HomeTripPlanner.tsx">
                  <TextField
                    label="Button text"
                    value={sections.travel_vibe?.buttonText ?? ""}
                    onChange={(value) => updateSection("travel_vibe", (c) => ({ ...c, buttonText: value }))}
                  />

                  <div className="mt-5 space-y-4">
                    {(sections.travel_vibe?.vibes ?? []).map((vibe: any, index: number) => (
                      <div key={index} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                        <div className="grid gap-4 sm:grid-cols-2">
                          <TextField
                            label={`Vibe ${index + 1} name`}
                            value={vibe.title ?? ""}
                            onChange={(value) => updateSection("travel_vibe", (c) => ({
                              ...c,
                              vibes: c.vibes.map((x: any, i: number) => i === index ? { ...x, title: value } : x),
                            }))}
                          />
                          <TextField
                            label="Subtitle"
                            value={vibe.subtitle ?? ""}
                            onChange={(value) => updateSection("travel_vibe", (c) => ({
                              ...c,
                              vibes: c.vibes.map((x: any, i: number) => i === index ? { ...x, subtitle: value } : x),
                            }))}
                          />
                        </div>
                        <div className="mt-3">
                          <TextArea
                            label="Description"
                            value={vibe.description ?? ""}
                            onChange={(value) => updateSection("travel_vibe", (c) => ({
                              ...c,
                              vibes: c.vibes.map((x: any, i: number) => i === index ? { ...x, description: value } : x),
                            }))}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5">
                    <TextField
                      label="Budgets — separate with |"
                      value={(sections.travel_vibe?.budgets ?? []).join(" | ")}
                      onChange={(value) => updateSection("travel_vibe", (c) => ({
                        ...c,
                        budgets: value.split("|").map((x) => x.trim()).filter(Boolean),
                      }))}
                    />
                  </div>

                  <div className="mt-4">
                    <TextArea
                      label="Preferences — separate with |"
                      value={(sections.travel_vibe?.preferences ?? []).join(" | ")}
                      onChange={(value) => updateSection("travel_vibe", (c) => ({
                        ...c,
                        preferences: value.split("|").map((x) => x.trim()).filter(Boolean),
                      }))}
                    />
                  </div>
                </Panel>

                <Panel title="3. Destination Cards" eyebrow="components/DestinationCards.tsx">
                  <p className="text-sm leading-6 text-slate-400">
                    Destination/package content is managed from the Packages tab so the same data stays consistent everywhere.
                  </p>
                  <button type="button" onClick={() => setActiveTab("packages")}
                    className="mt-4 rounded-full border border-white/10 bg-white/[0.05] px-5 py-3 text-sm font-bold">
                    Open Packages →
                  </button>
                </Panel>

                <Panel title="4. Why Choose Us" eyebrow="components/WhyChooseUs.tsx">
                  <TextField
                    label="Section label"
                    value={sections.why_choose_us?.eyebrow ?? ""}
                    onChange={(value) => updateSection("why_choose_us", (c) => ({ ...c, eyebrow: value }))}
                  />

                  <div className="mt-5 space-y-4">
                    {(sections.why_choose_us?.features ?? []).map((feature: any, index: number) => (
                      <div key={index} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                        <TextField
                          label={`Reason ${index + 1}`}
                          value={feature.title ?? ""}
                          onChange={(value) => updateSection("why_choose_us", (c) => ({
                            ...c,
                            features: c.features.map((x: any, i: number) => i === index ? { ...x, title: value } : x),
                          }))}
                        />
                        <div className="mt-3">
                          <TextArea
                            label="Description"
                            value={feature.description ?? ""}
                            onChange={(value) => updateSection("why_choose_us", (c) => ({
                              ...c,
                              features: c.features.map((x: any, i: number) => i === index ? { ...x, description: value } : x),
                            }))}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-amber-300">Statistics</p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {(sections.why_choose_us?.statistics ?? []).map((stat: any, index: number) => (
                      <div key={index} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                        <TextField
                          label="Value"
                          value={stat.value ?? ""}
                          onChange={(value) => updateSection("why_choose_us", (c) => ({
                            ...c,
                            statistics: c.statistics.map((x: any, i: number) => i === index ? { ...x, value } : x),
                          }))}
                        />
                        <div className="mt-3">
                          <TextField
                            label="Label"
                            value={stat.label ?? ""}
                            onChange={(value) => updateSection("why_choose_us", (c) => ({
                              ...c,
                              statistics: c.statistics.map((x: any, i: number) => i === index ? { ...x, label: value } : x),
                            }))}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Panel>

                <Panel title="5. Featured Packages" eyebrow="components/FeaturedPackages.tsx">
                  <p className="text-sm leading-6 text-slate-400">
                    Edit package name, price, image and duration from Packages. Those records already power your package cards.
                  </p>
                  <button type="button" onClick={() => setActiveTab("packages")}
                    className="mt-4 rounded-full border border-white/10 bg-white/[0.05] px-5 py-3 text-sm font-bold">
                    Open Packages →
                  </button>
                </Panel>

                <Panel title="6. Travel Styles" eyebrow="components/TravelStyles.tsx">
                  <div className="space-y-3">
                    {(sections.travel_styles?.items ?? []).map((style: any, index: number) => (
                      <div key={index} className="grid gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:grid-cols-2">
                        <TextField
                          label="Title"
                          value={style.title ?? ""}
                          onChange={(value) => updateSection("travel_styles", (c) => ({
                            ...c,
                            items: c.items.map((x: any, i: number) => i === index ? { ...x, title: value } : x),
                          }))}
                        />
                        <TextField
                          label="Page link"
                          value={style.href ?? ""}
                          onChange={(value) => updateSection("travel_styles", (c) => ({
                            ...c,
                            items: c.items.map((x: any, i: number) => i === index ? { ...x, href: value } : x),
                          }))}
                        />
                      </div>
                    ))}
                  </div>
                </Panel>

                <Panel title="7. Testimonials" eyebrow="components/Testimonials.tsx">
                  <div className="flex justify-end">
                    <button type="button" onClick={openNewTestimonial}
                      className="rounded-full bg-amber-300 px-5 py-2.5 text-xs font-bold text-slate-950">
                      + Add testimonial
                    </button>
                  </div>
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    {testimonials.map((item) => (
                      <button key={item.id} type="button" onClick={() => openEditTestimonial(item)}
                        className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left">
                        <p className="font-bold">{item.name}</p>
                        <p className="mt-2 line-clamp-2 text-sm text-slate-400">{item.quote}</p>
                      </button>
                    ))}
                  </div>
                </Panel>

                <Panel title="8. Gallery" eyebrow="components/Gallery.tsx">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex-1">
                      <TextField
                        label="Gallery heading"
                        value={sections.gallery?.heading ?? ""}
                        onChange={(value) =>
                          updateSection("gallery", (c) => ({ ...c, heading: value }))
                        }
                      />
                    </div>

                    <button
                      type="button"
                      onClick={addGalleryItem}
                      className="rounded-full bg-amber-300 px-5 py-3 text-sm font-bold text-slate-950"
                    >
                      + Add Image
                    </button>
                  </div>

                  <div className="mt-6 grid gap-5 xl:grid-cols-2">
                    {galleryItems.map((item) => (
                      <div
                        key={item.id}
                        className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.04]"
                      >
                        <div className="relative h-48 bg-slate-950">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.destination || "Gallery preview"}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-sm text-slate-500">
                              Add an image URL to preview
                            </div>
                          )}
                        </div>

                        <div className="space-y-4 p-5">
                          <TextField
                            label="Image URL"
                            value={item.image}
                            onChange={(value) =>
                              updateGalleryItem(item.id, "image", value)
                            }
                          />

                          <div className="grid gap-4 sm:grid-cols-2">
                            <TextField
                              label="Destination"
                              value={item.destination}
                              onChange={(value) =>
                                updateGalleryItem(item.id, "destination", value)
                              }
                            />
                            <TextField
                              label="Page link"
                              value={item.href}
                              onChange={(value) =>
                                updateGalleryItem(item.id, "href", value)
                              }
                            />
                          </div>

                          <TextField
                            label="Caption"
                            value={item.caption}
                            onChange={(value) =>
                              updateGalleryItem(item.id, "caption", value)
                            }
                          />

                          <div className="grid gap-4 sm:grid-cols-2">
                            <label className="block">
                              <span className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                                Card size
                              </span>
                              <select
                                value={item.size}
                                onChange={(event) =>
                                  updateGalleryItem(item.id, "size", event.target.value)
                                }
                                className="w-full rounded-2xl border border-white/10 bg-[#0b1730] px-4 py-3 text-sm text-white outline-none"
                              >
                                <option value="">Normal</option>
                                <option value="md:col-span-2">Wide</option>
                                <option value="md:col-span-2 md:row-span-2">Large</option>
                              </select>
                            </label>

                            <TextField
                              label="Order"
                              value={String(item.sort_order)}
                              onChange={(value) =>
                                updateGalleryItem(
                                  item.id,
                                  "sort_order",
                                  Number(value) || 0
                                )
                              }
                            />
                          </div>

                          <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                            <input
                              type="checkbox"
                              checked={item.published}
                              onChange={(event) =>
                                updateGalleryItem(
                                  item.id,
                                  "published",
                                  event.target.checked
                                )
                              }
                            />
                            <span className="font-semibold">Show on website</span>
                          </label>

                          <div className="flex gap-3">
                            <button
                              type="button"
                              disabled={gallerySavingId === item.id}
                              onClick={() => saveGalleryItem(item)}
                              className="flex-1 rounded-full bg-amber-300 px-5 py-3 text-sm font-bold text-slate-950 disabled:opacity-50"
                            >
                              {gallerySavingId === item.id ? "Saving..." : "Save Image"}
                            </button>

                            <button
                              type="button"
                              onClick={() => deleteGalleryItem(item)}
                              className="rounded-full border border-rose-400/20 bg-rose-500/10 px-5 py-3 text-sm font-bold text-rose-300"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {galleryMessage && (
                    <p className="mt-4 text-sm text-amber-200">{galleryMessage}</p>
                  )}
                </Panel>

                <div className="flex flex-wrap items-center gap-3">
                  <button type="button" disabled={sectionsSaving} onClick={saveHomepageSections}
                    className="rounded-full bg-amber-300 px-7 py-3.5 text-sm font-bold text-slate-950 disabled:opacity-50">
                    {sectionsSaving ? "Saving..." : "Save Homepage Sections"}
                  </button>
                  {sectionsMessage && <span className="text-sm text-emerald-300">{sectionsMessage}</span>}
                </div>
              </div>
            </section>
          )}

          {activeTab === "pages" && (
            <section className="py-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                  PAGE EDITORS
                </p>
                <h2 className="mt-2 text-3xl font-bold">
                  Domestic, International & Other Pages
                </h2>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
                  Edit the core visible content for each registered page.
                </p>
              </div>

              <div className="mt-8 space-y-6">
                {pageContent.map((page) => (
                  <Panel key={page.page_key} title={page.title} eyebrow={page.route}>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <TextField
                        label="Hero eyebrow"
                        value={page.content?.hero_eyebrow ?? ""}
                        onChange={(value) => updatePageContent(page.page_key, "hero_eyebrow", value)}
                      />
                      <TextField
                        label="Hero title"
                        value={page.content?.hero_title ?? ""}
                        onChange={(value) => updatePageContent(page.page_key, "hero_title", value)}
                      />
                      <TextField
                        label="Hero highlight"
                        value={page.content?.hero_highlight ?? ""}
                        onChange={(value) => updatePageContent(page.page_key, "hero_highlight", value)}
                      />
                      <TextField
                        label="Hero image URL"
                        value={page.content?.hero_image ?? ""}
                        onChange={(value) => updatePageContent(page.page_key, "hero_image", value)}
                      />
                    </div>

                    <div className="mt-4">
                      <TextArea
                        label="Hero description"
                        value={page.content?.hero_description ?? ""}
                        onChange={(value) => updatePageContent(page.page_key, "hero_description", value)}
                      />
                    </div>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <TextField
                        label="Main section heading"
                        value={page.content?.section_heading ?? ""}
                        onChange={(value) => updatePageContent(page.page_key, "section_heading", value)}
                      />
                      <TextField
                        label="Secondary heading"
                        value={page.content?.secondary_heading ?? ""}
                        onChange={(value) => updatePageContent(page.page_key, "secondary_heading", value)}
                      />
                    </div>

                    <div className="mt-4">
                      <TextArea
                        label="Main section text"
                        value={page.content?.section_text ?? ""}
                        onChange={(value) => updatePageContent(page.page_key, "section_text", value)}
                        rows={5}
                      />
                    </div>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <TextField
                        label="CTA heading"
                        value={page.content?.cta_heading ?? ""}
                        onChange={(value) => updatePageContent(page.page_key, "cta_heading", value)}
                      />
                      <TextField
                        label="CTA button text"
                        value={page.content?.cta_label ?? ""}
                        onChange={(value) => updatePageContent(page.page_key, "cta_label", value)}
                      />
                    </div>

                    <div className="mt-4">
                      <TextArea
                        label="CTA description"
                        value={page.content?.cta_text ?? ""}
                        onChange={(value) => updatePageContent(page.page_key, "cta_text", value)}
                      />
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        disabled={pageSavingKey === page.page_key}
                        onClick={() => savePageContent(page)}
                        className="rounded-full bg-amber-300 px-6 py-3 text-sm font-bold text-slate-950 disabled:opacity-50"
                      >
                        {pageSavingKey === page.page_key ? "Saving..." : `Save ${page.title}`}
                      </button>

                      <a
                        href={page.route}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-bold text-slate-300"
                      >
                        View page ↗
                      </a>
                    </div>
                  </Panel>
                ))}

                {pageMessage && (
                  <Notice tone="success">{pageMessage}</Notice>
                )}
              </div>
            </section>
          )}

          {activeTab === "testimonials" && (
            <section className="py-8">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">Social proof</p>
                  <h2 className="mt-2 text-3xl font-bold">Testimonials</h2>
                  <p className="mt-2 text-sm text-slate-400">Add, edit, reorder and publish customer testimonials.</p>
                </div>
                <button type="button" onClick={openNewTestimonial} className="rounded-full bg-amber-300 px-6 py-3 text-sm font-bold text-slate-950">
                  + Add testimonial
                </button>
              </div>

              <div className="mt-7 grid gap-4 lg:grid-cols-2">
                {testimonials.map((item) => (
                  <div key={item.id} className="rounded-[1.7rem] border border-white/10 bg-white/[0.04] p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-lg font-bold">{item.name}</p>
                        <p className="mt-1 text-xs text-slate-500">{item.location || "No location"}</p>
                      </div>
                      <span className={`rounded-full border px-3 py-1 text-[10px] font-bold ${item.published ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-300" : "border-slate-400/20 bg-slate-500/10 text-slate-300"}`}>
                        {item.published ? "Published" : "Hidden"}
                      </span>
                    </div>
                    <p className="mt-5 leading-7 text-slate-300">“{item.quote}”</p>
                    <p className="mt-4 text-amber-300">{"★".repeat(Math.max(1, Math.min(5, item.rating)))}</p>
                    <div className="mt-5 flex gap-2">
                      <button type="button" onClick={() => openEditTestimonial(item)} className="rounded-full border border-white/10 px-4 py-2 text-xs font-bold">Edit</button>
                      <button type="button" onClick={() => deleteTestimonial(item.id)} className="rounded-full border border-rose-400/20 bg-rose-500/10 px-4 py-2 text-xs font-bold text-rose-300">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeTab === "settings" && (
            <section className="py-8">
              <div className="max-w-5xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">Global information</p>
                <h2 className="mt-2 text-3xl font-bold">Site settings</h2>
                <p className="mt-2 text-sm text-slate-400">Keep your contact details and footer information in one place.</p>

                <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <TextField label="Phone" value={settings.phone ?? ""} onChange={(value) => setSettings((current) => ({ ...current, phone: value }))} />
                    <TextField label="WhatsApp" value={settings.whatsapp ?? ""} onChange={(value) => setSettings((current) => ({ ...current, whatsapp: value }))} />
                    <TextField label="Email" value={settings.email ?? ""} onChange={(value) => setSettings((current) => ({ ...current, email: value }))} />
                    <TextField label="Office address" value={settings.office_address ?? ""} onChange={(value) => setSettings((current) => ({ ...current, office_address: value }))} />
                    <TextField label="Instagram" value={settings.instagram ?? ""} onChange={(value) => setSettings((current) => ({ ...current, instagram: value }))} />
                    <TextField label="Facebook" value={settings.facebook ?? ""} onChange={(value) => setSettings((current) => ({ ...current, facebook: value }))} />
                    <TextField label="YouTube" value={settings.youtube ?? ""} onChange={(value) => setSettings((current) => ({ ...current, youtube: value }))} />
                  </div>
                  <div className="mt-4">
                    <TextArea label="Footer text" value={settings.footer_text ?? ""} onChange={(value) => setSettings((current) => ({ ...current, footer_text: value }))} />
                  </div>
                </div>

                {settingsMessage && <Notice tone="success">{settingsMessage}</Notice>}

                <button
                  type="button"
                  disabled={settingsSaving}
                  onClick={saveSettings}
                  className="mt-6 rounded-full bg-amber-300 px-7 py-3.5 text-sm font-bold text-slate-950 disabled:opacity-50"
                >
                  {settingsSaving ? "Saving..." : "Save site settings"}
                </button>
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

      {hotDealEditorOpen && (
        <div className="fixed inset-0 z-[115] flex items-end justify-center bg-black/75 backdrop-blur-sm sm:items-center sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget && !hotDealSaving) setHotDealEditorOpen(false); }}>
          <div className="max-h-[94vh] w-full max-w-4xl overflow-y-auto rounded-t-[2rem] border border-white/10 bg-[#0b1730] p-6 sm:rounded-[2rem] sm:p-8">
            <div className="flex items-start justify-between gap-5"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">Hot deal editor</p><h3 className="mt-2 text-3xl font-bold">{editingHotDealId ? "Edit hot deal" : "Add hot deal"}</h3><p className="mt-2 text-sm text-slate-400">Use the starting price you are comfortable advertising. Add your own highlights below.</p></div><button type="button" onClick={() => setHotDealEditorOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-xl">×</button></div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <TextField label="Destination *" value={hotDealForm.destination} onChange={(value) => setHotDealForm((f) => ({ ...f, destination: value }))} />
              <TextField label="Offer title *" value={hotDealForm.title} onChange={(value) => setHotDealForm((f) => ({ ...f, title: value }))} />
              <TextField label="Starting price *" value={hotDealForm.price} onChange={(value) => setHotDealForm((f) => ({ ...f, price: value }))} />
              <TextField label="Duration" value={hotDealForm.duration} onChange={(value) => setHotDealForm((f) => ({ ...f, duration: value }))} />
              <TextField label="Departure from" value={hotDealForm.departure_from} onChange={(value) => setHotDealForm((f) => ({ ...f, departure_from: value }))} />
              <TextField label="Validity" value={hotDealForm.validity} onChange={(value) => setHotDealForm((f) => ({ ...f, validity: value }))} />
              <TextField label="Hotel" value={hotDealForm.hotel} onChange={(value) => setHotDealForm((f) => ({ ...f, hotel: value }))} />
              <TextField label="Room / category" value={hotDealForm.room} onChange={(value) => setHotDealForm((f) => ({ ...f, room: value }))} />
              <TextField label="Image URL" value={hotDealForm.image_url} onChange={(value) => setHotDealForm((f) => ({ ...f, image_url: value }))} />
              <TextField label="Sort order" value={String(hotDealForm.sort_order)} onChange={(value) => setHotDealForm((f) => ({ ...f, sort_order: Number(value) || 0 }))} />
              <TextField label="Spotlight badge" value={hotDealForm.spotlight_badge} onChange={(value) => setHotDealForm((f) => ({ ...f, spotlight_badge: value }))} />
              <TextField label="Promo label" value={hotDealForm.promo_label} onChange={(value) => setHotDealForm((f) => ({ ...f, promo_label: value }))} />
              <TextField label="Hero line" value={hotDealForm.hero_line} onChange={(value) => setHotDealForm((f) => ({ ...f, hero_line: value }))} />
              <TextField label="Hero CTA text" value={hotDealForm.cta_text} onChange={(value) => setHotDealForm((f) => ({ ...f, cta_text: value }))} />
            </div>

            {hotDealForm.image_url && <div className="mt-5 overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950"><img src={hotDealForm.image_url} alt="Hot deal preview" className="h-64 w-full object-cover" /></div>}

            <div className="mt-5"><TextArea label="Your highlights — one per line" value={hotDealForm.highlights} onChange={(value) => setHotDealForm((f) => ({ ...f, highlights: value }))} rows={7} /><p className="mt-2 text-xs leading-5 text-slate-500">Example: Uluwatu Temple · ATV ride with lunch · Kintamani full-day tour · Private airport transfers</p></div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <HotDealCheckbox label="Flights included" checked={hotDealForm.flights_included} onChange={(checked) => setHotDealForm((f) => ({ ...f, flights_included: checked }))} />
              <HotDealCheckbox label="Breakfast included" checked={hotDealForm.breakfast_included} onChange={(checked) => setHotDealForm((f) => ({ ...f, breakfast_included: checked }))} />
              <HotDealCheckbox label="Private transfers" checked={hotDealForm.private_transfers} onChange={(checked) => setHotDealForm((f) => ({ ...f, private_transfers: checked }))} />
              <HotDealCheckbox label="Featured on homepage" checked={hotDealForm.featured} onChange={(checked) => setHotDealForm((f) => ({ ...f, featured: checked }))} />
              <HotDealCheckbox label="Active" checked={hotDealForm.active} onChange={(checked) => setHotDealForm((f) => ({ ...f, active: checked }))} />
            </div>

            {hotDealMessage && <p className="mt-5 text-sm font-semibold text-amber-200">{hotDealMessage}</p>}

            <div className="mt-7 flex justify-end gap-3"><button type="button" onClick={() => setHotDealEditorOpen(false)} className="rounded-full border border-white/10 px-5 py-3 text-sm font-bold text-slate-300">Cancel</button><button type="button" disabled={hotDealSaving} onClick={saveHotDeal} className="rounded-full bg-amber-300 px-6 py-3 text-sm font-bold text-slate-950 disabled:opacity-50">{hotDealSaving ? "Saving..." : "Save Hot Deal"}</button></div>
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

function HotDealCheckbox({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="h-5 w-5" />
      <span className="font-semibold">{label}</span>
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