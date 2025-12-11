"use client";

import React, { useState } from "react";

type Mode = "customer" | "merchant";

// TODO: replace this with your real Apps Script Web App URL
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycby3dXMg2OlZAxYUfBEMKvN1N1Pic11rdhCKSrYNL8yfrqtXo_UF6iv9hd3C3Tsmi9kC/exec";

export default function Home() {
  const [mode, setMode] = useState<Mode>("customer");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const year = new Date().getFullYear();

  const heroSubtitle =
    mode === "customer"
      ? "Nadarh AI lets you try-on health & wellness products on your own image so you can see how they match your skin before you decide to buy."
      : "Nadarh AI brings a virtual try-on experience to your health & wellness products so shoppers can explore them on themselves and move to checkout with clear expectations.";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || submitting) return;

    try {
      setSubmitting(true);

      const res = await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), mode }),
      });

      if (!res.ok) {
        throw new Error("Network error");
      }

      const data = await res.json();
      if (!data.success) {
        throw new Error(data.error || "Unknown error");
      }

      setSubmitted(true);
    } catch (err) {
      console.error(err);
      alert("Something went wrong while saving your email. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-neutral-100">
      <div className="mx-auto max-w-7xl px-6 pb-20 pt-10">
        {/* HEADER */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl 
              bg-emerald-500 text-black font-bold text-lg tracking-wide 
              shadow-[0_0_40px_#00ffb2]"
            >
              N
            </div>

            <div>
              <h2 className="font-semibold text-md">Nadarh AI</h2>
              <p className="text-xs tracking-wide text-neutral-400">
                Health and Wellness Try Experience
              </p>
            </div>
          </div>

          <nav className="hidden md:flex gap-8 text-xs text-neutral-400">
            <a href="#product" className="hover:text-white transition">
              Product
            </a>
            <a href="#persona" className="hover:text-white transition">
              Journey
            </a>
            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </nav>
        </header>

        {/* HERO */}
        <section
          id="product"
          className="grid md:grid-cols-2 gap-12 mt-20 items-center"
        >
          {/* LEFT */}
          <div>
            <span
              className="text-xs px-3 py-1 rounded-full 
              bg-neutral-900 border border-neutral-700 text-neutral-300"
            >
              Live Preview for Health and Wellness
            </span>

            <h1 className="mt-5 text-4xl md:text-5xl leading-tight font-semibold">
              Try-on health and wellness products on your skin and buy with
              confidence.
            </h1>

            <p className="mt-4 text-base text-neutral-300 leading-relaxed">
              {heroSubtitle}
            </p>

            {/* TOGGLE */}
            <div className="flex mt-8 bg-neutral-900 border border-neutral-700 rounded-full p-1">
              <button
                onClick={() => setMode("customer")}
                className={`w-1/2 py-2 rounded-full text-xs font-medium transition ${
                  mode === "customer"
                    ? "bg-white text-black shadow-[0_0_30px_#ffffff80]"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                Customer view
              </button>

              <button
                onClick={() => setMode("merchant")}
                className={`w-1/2 py-2 rounded-full text-xs font-medium transition ${
                  mode === "merchant"
                    ? "bg-white text-black shadow-[0_0_30px_#ffffff80]"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                Merchant view
              </button>
            </div>

            {/* SHORT VALUE BLURB */}
            <div className="mt-5 text-sm bg-neutral-900 border border-neutral-700 rounded-xl p-4">
              {mode === "customer" ? (
                <p className="text-neutral-300">
                  You are choosing products for your face, skin, hair and
                  overall wellness. Nadarh lets you see how items may sit on
                  you so every order feels more calm and informed.
                </p>
              ) : (
                <p className="text-neutral-300">
                  You are a merchant or brand that offers health and wellness
                  products. Nadarh adds a try experience to your catalog so
                  visitors explore products on themselves and move to checkout
                  with clear expectations.
                </p>
              )}
            </div>
          </div>

          {/* RIGHT HERO IMAGE */}
          <div className="rounded-3xl overflow-hidden border border-neutral-800 shadow-[0_0_60px_#00ffc340] relative">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/15 to-fuchsia-500/15 mix-blend-screen" />
            <img
              src="/img/nadarh-face.jpg"
              className="w-full object-cover"
              alt="Nadarh AI health and wellness preview"
            />
          </div>
        </section>

        {/* PERSONA CONTENT */}
        <section id="persona" className="mt-28">
          {mode === "customer" ? <CustomerView /> : <MerchantView />}
        </section>

        {/* CONTACT WITH EMAIL FORM */}
        <section id="contact" className="mt-28 text-center">
          <h2 className="text-xl font-semibold">
            Be part of the first Nadarh pilots.
          </h2>
          <p className="text-neutral-400 text-sm mt-2">
            Share your email and we will reach out when we open early access for
            health and wellness partners and testers.
          </p>

          <div className="mt-6 max-w-md mx-auto">
            {submitted ? (
              <div className="rounded-2xl border border-emerald-500/60 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
                Thank you. Your email is saved for early access updates.
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 items-center justify-center"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full sm:flex-1 rounded-full border border-neutral-700 bg-neutral-900 px-4 py-2 text-sm text-neutral-100 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-full px-6 py-2 text-sm font-medium bg-emerald-400 text-black hover:bg-emerald-300 transition shadow-[0_0_25px_#00ffb2] disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Request early access"}
                </button>
              </form>
            )}

            <p className="text-xs text-neutral-500 mt-3">
              No spam. We will only use this to contact you about Nadarh.
            </p>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-24 text-center text-xs text-neutral-500">
          <p>© {year} Nadarh AI.</p>
        </footer>
      </div>
    </main>
  );
}

/* =========================
   CUSTOMER VIEW
   ========================= */

function CustomerView() {
  const steps = [
    {
      icon: "📸",
      title: "Capture",
      desc:
        "Upload a selfie or open the camera and let Nadarh read your face and base tone in a simple way.",
    },
    {
      icon: "🧴",
      title: "Explore",
      desc:
        "Browse skin care, beauty and other wellness products and see how they may look on you or fit into your day.",
    },
    {
      icon: "✅",
      title: "Choose",
      desc:
        "Save the options that feel right then complete your purchase in store or online with more clarity.",
    },
  ];

  const benefits = [
    "You see how products may look and feel on you before you spend.",
    "You avoid using many shared samples in store and still get a clear view.",
    "You reduce surprise when the order arrives at home.",
  ];

  const perfectFor = [
    "Skin care and face care products.",
    "Beauty and cosmetic items such as tints and balms.",
    "Hair care and color care products.",
    "Oral care and smile related products.",
    "Any health and wellness item where the result and look matters.",
  ];

  return (
    <>
      {/* HOW IT WORKS */}
      <div>
        <h2 className="text-2xl font-semibold text-center">
          For customers Nadarh is a digital try space for health and wellness.
        </h2>
        <p className="mt-3 text-base text-neutral-300 text-center">
          Use one place to see how products can show on your face and in your
          lifestyle before you bring them home.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {steps.map((step) => (
            <div
              key={step.title}
              className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl 
              shadow-[0_0_40px_#ffffff10]"
            >
              <div className="text-2xl mb-2">{step.icon}</div>
              <h3 className="text-sm font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm text-neutral-300">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* BENEFITS + PREVIEW */}
      <div className="mt-16 grid md:grid-cols-2 gap-10 items-start">
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-white">
            What Nadarh solves for you
          </h3>
          <ul className="text-sm text-neutral-300 space-y-2">
            {benefits.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>

          <h3 className="mt-6 text-sm font-semibold text-white">
            Nadarh is ideal when you shop for
          </h3>
          <ul className="text-sm text-neutral-300 space-y-2">
            {perfectFor.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>

        <div
          className="rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800
            shadow-[0_0_60px_#ffffff12] flex flex-col"
        >
          <img
            src="/img/nadarh-makeup-flatlay.jpg"
            className="h-56 w-full object-cover"
            alt="Health and wellness products layout"
          />
          <p className="text-sm p-4 text-neutral-300">
            Imagine opening Nadarh and seeing a simple view of creams, balms,
            serums and other wellness items and then watching how they can sit
            on your own face and day.
          </p>
        </div>
      </div>
    </>
  );
}

/* =========================
   MERCHANT VIEW
   ========================= */

function MerchantView() {
  const valueCards = [
    {
      icon: "📈",
      title: "More confident baskets",
      desc:
        "Shoppers explore products on their own image so they move to payment with more trust in the outcome.",
    },
    {
      icon: "🔁",
      title: "Fewer surprise returns",
      desc:
        "Clear visual expectations reduce support tickets that mention not what I expected or does not suit me.",
    },
    {
      icon: "🏪",
      title: "Stronger in store and online journeys",
      desc:
        "Offer a digital try space in store and on your site so staff and visitors use the same clear experience.",
    },
  ];

  const stackPoints = [
    "Connect your health and wellness catalog so Nadarh understands your products and variations.",
    "Add the Nadarh try button or widget to your product detail pages or in store devices.",
    "Visitors open Nadarh see products on themselves then continue to add to cart or pay.",
  ];

  const teamPoints = [
    "Works with your existing commerce front end and tools.",
    "Fits marketplaces, direct to consumer brands and clinics.",
    "Handles many product lines in beauty, personal care and wellness in one engine.",
  ];

  return (
    <>
      {/* VALUE */}
      <div>
        <h2 className="text-2xl font-semibold text-center">
          For merchants Nadarh turns health and wellness into an interactive shelf.
        </h2>
        <p className="mt-3 text-base text-neutral-300 text-center">
          Add a try layer on top of your products so people feel closer to the
          result before they place an order.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {valueCards.map((card) => (
            <div
              key={card.title}
              className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl 
              shadow-[0_0_40px_#00ffa010]"
            >
              <div className="text-2xl mb-2">{card.icon}</div>
              <h3 className="text-sm font-semibold text-white">{card.title}</h3>
              <p className="mt-2 text-sm text-neutral-300">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* INTEGRATION + PREVIEW */}
      <div className="mt-16 grid md:grid-cols-2 gap-10 items-start">
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-white">
            How Nadarh fits into your stack
          </h3>
          <ol className="text-sm text-neutral-300 space-y-2 list-decimal list-inside">
            {stackPoints.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>

          <h3 className="mt-6 text-sm font-semibold text-white">
            Designed for product and growth teams
          </h3>
          <ul className="text-sm text-neutral-300 space-y-2">
            {teamPoints.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>

        <div
          className="rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800
            shadow-[0_0_60px_#00ffa040] flex flex-col"
        >
          <img
            src="/img/nadarh-products-flatlay.jpg"
            className="h-56 w-full object-cover"
            alt="Health and wellness catalog"
          />
          <p className="text-sm p-4 text-neutral-300">
            Picture your catalog where one clear call to action opens Nadarh and
            shows creams, serums, oral care items and more on the same digital
            experience for every visitor.
          </p>
        </div>
      </div>

      {/* EXTRA PREVIEW */}
      <div className="mt-10">
        <div
          className="rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800
            shadow-[0_0_60px_#ffffff12] max-w-xl mx-auto"
        >
          <img
            src="/img/nadarh-skincare-bottles.jpg"
            className="h-56 w-full object-cover"
            alt="Wellness routine mockup"
          />
          <p className="text-sm p-4 text-neutral-300 text-center">
            Nadarh also supports full routines. Show how face care, hair care
            and other wellness steps can appear together so customers feel they
            are choosing a complete story and not a single product in isolation.
          </p>
        </div>
      </div>
    </>
  );
}
