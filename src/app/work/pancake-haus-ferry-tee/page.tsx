import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ArrowLeft, ArrowUpRight, MapPin, Shirt, Sparkles, ClipboardList } from "lucide-react";

export const metadata: Metadata = {
    title: "Pancake Haus Ferry Poster Tee | Case Study | Chaz Hachtel",
    description:
        "How Chaz Hachtel turned an Edmonds ferry scene into a $35 graphic tee for Pancake Haus, planned its presentation beside a $25 wordmark tee, and nearly sold through the first run.",
};

export default function FerryTeeCaseStudyPage() {
    return (
        <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
            <Navigation />

            {/* Hero */}
            <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <Link
                    href="/work"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:text-primary transition-colors mb-8"
                >
                    <ArrowLeft size={16} />
                    Back to all work
                </Link>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="order-2 md:order-1">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/30 rounded-full text-primary font-medium text-sm mb-6">
                            <MapPin size={16} />
                            Edmonds, WA · 2026
                        </div>
                        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-primary mb-6">
                            Pancake Haus Ferry Poster Tee
                        </h1>
                        <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                            I turned a familiar Edmonds ferry scene into a graphic tee for my family&apos;s diner and planned how to present it beside a simpler shirt. The first small run nearly sold through.
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm font-medium text-foreground/80">
                            <div className="flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-lg">
                                <Sparkles className="text-accent" size={18} />
                                Creative direction
                            </div>
                            <div className="flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-lg">
                                <Shirt className="text-accent" size={18} />
                                Product launch
                            </div>
                            <div className="flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-lg">
                                <ClipboardList className="text-accent" size={18} />
                                In-store merchandising
                            </div>
                        </div>
                    </div>
                    <div className="order-1 md:order-2 relative">
                        <div className="rounded-2xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-all duration-500 border-4 border-white max-w-md mx-auto bg-white">
                            <Image
                                src="/pancake_haus_ferry_tee_back.jpg"
                                width={2048}
                                height={2048}
                                priority
                                sizes="(min-width: 768px) 448px, 90vw"
                                alt="Back of the Pancake Haus Ferry Poster Tee: a blue poster-style print of a ferry, a gull, and mountains with the line “It's a Pancake Haus kind of morning!”"
                                className="w-full h-auto object-cover"
                            />
                        </div>
                        <div className="absolute -z-10 top-10 right-10 w-full h-full bg-accent/20 rounded-full blur-3xl"></div>
                    </div>
                </div>
            </section>

            {/* The Brief */}
            <section className="py-20 bg-secondary/10">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-card p-8 rounded-2xl shadow-sm border border-border">
                        <span className="text-secondary text-sm font-semibold tracking-widest uppercase">The Brief</span>
                        <p className="text-muted-foreground leading-relaxed mt-4">
                            I wanted Pancake Haus merchandise to feel specific to Edmonds. The ferry gave me a recognizable local subject, and a large, colorful back print made the shirt feel like a souvenir without losing the diner&apos;s personality.
                        </p>
                    </div>
                </div>
            </section>

            {/* The Pricing Decision (centerpiece) */}
            <section className="py-20 bg-primary text-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <span className="text-accent text-sm font-semibold tracking-widest uppercase">The Pricing Decision</span>
                        <h2 className="font-display text-3xl md:text-4xl font-bold mt-3">
                            What does the extra $10 buy?
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-6 items-stretch">
                        <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-sm border-2 border-accent text-center flex flex-col">
                            <span className="text-xs font-bold uppercase tracking-wide text-accent">Ferry Poster Tee</span>
                            <p className="font-display text-6xl font-bold mt-4">$35</p>
                            <p className="text-gray-200 mt-4 leading-relaxed">
                                A full-color, poster-style back print of the Edmonds ferry.
                            </p>
                        </div>

                        <div className="flex items-center justify-center">
                            <span className="font-display text-2xl font-bold text-mint px-4 py-2 rounded-full bg-white/5 border border-white/10">
                                +$10
                            </span>
                        </div>

                        <div className="bg-white/5 p-8 rounded-2xl border border-white/15 text-center flex flex-col">
                            <span className="text-xs font-bold uppercase tracking-wide text-gray-300">Wordmark Tee</span>
                            <p className="font-display text-6xl font-bold mt-4 text-gray-200">$25</p>
                            <p className="text-gray-300 mt-4 leading-relaxed">
                                A single Pancake Haus wordmark.
                            </p>
                        </div>
                    </div>

                    <p className="text-lg text-gray-200 leading-relaxed mt-12 max-w-3xl mx-auto">
                        I priced the ferry tee at $35 and planned to display it next to $25 wordmark tees. I wanted people to be able to turn both shirts around and see what the extra $10 bought: a full-color, poster-style print instead of a single wordmark. Putting the two options together was a simple way to explain the difference without asking staff to give a sales pitch.
                    </p>
                </div>
            </section>

            {/* Story sections */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto space-y-12">
                    <div className="bg-card p-8 rounded-2xl shadow-sm border border-border">
                        <h2 className="font-display text-2xl font-bold text-primary mb-4">From Artwork to the Rack</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            I directed the ferry artwork and product presentation, including the &ldquo;It&apos;s a Pancake Haus kind of morning!&rdquo; line. I also directed a promotional flyer with a QR code so customers had an option to browse the tee online. AI tools assisted with visual development; I directed the design and made the decisions about the artwork, pricing, and presentation.
                        </p>
                    </div>

                    <div className="bg-card p-8 rounded-2xl shadow-sm border border-border">
                        <h2 className="font-display text-2xl font-bold text-primary mb-4">What Happened</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Customers bought nearly the entire first batch. The small run let me test demand before committing to more inventory.
                        </p>
                    </div>

                    <div className="bg-card p-8 rounded-2xl shadow-sm border border-border">
                        <h2 className="font-display text-2xl font-bold text-primary mb-4">From One Tee to a Merch Line</h2>
                        <p className="text-muted-foreground leading-relaxed mb-4">
                            Before the ferry tee, Pancake Haus merch was a single script-logo shirt. The ferry design became the starting point for a full merch line and an online store that now carries more than 20 products.
                        </p>
                        <p className="text-muted-foreground leading-relaxed mb-6">
                            The ferry poster grew into original, fall, winter, and Christmas versions across tees and hoodies. Classic shield-logo pieces and everyday items sit alongside it, so there&apos;s something at every price point, from a $2.99 sticker to a $50 hoodie.
                        </p>
                        <div className="flex flex-wrap gap-2 mb-6">
                            {["Ferry poster tees", "Seasonal hoodies", "Crewnecks", "Logo tees", "Trucker hats", "Beanie", "Mugs", "Stickers"].map((item) => (
                                <span
                                    key={item}
                                    className="px-2 py-1 bg-background border border-border text-xs text-foreground/70 rounded-md"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                        <a
                            href="https://pancake-haus.printify.me/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm font-semibold text-secondary hover:text-primary transition-colors"
                        >
                            Visit the Pancake Haus store
                            <ArrowUpRight size={16} />
                            <span className="sr-only">(opens in a new tab)</span>
                        </a>
                    </div>

                    <div className="p-8 bg-primary/5 rounded-2xl border border-primary/10">
                        <h2 className="font-display text-2xl font-bold text-primary mb-4">Ongoing</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            The merch line is ongoing. I log the size, color, and sales channel of every sale in a spreadsheet, so I can see which sizes and colors move and where buyers are coming from before I decide what to order next.
                        </p>
                    </div>

                    <div className="text-center pt-4">
                        <Link
                            href="/work"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full font-semibold hover:bg-secondary transition-colors"
                        >
                            <ArrowLeft size={18} />
                            Back to all work
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
