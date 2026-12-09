"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  MapPin,
  CheckCircle2,
  Zap,
  Wrench,
  Paintbrush,
  Wifi,
  Battery,
  Signal,
  ArrowLeft,
  ArrowRight,
  User,
  Lock,
  Eye,
  EyeOff,
  Briefcase,
  Home as HomeIcon,
  Phone,
  Mail,
  X,
  SlidersHorizontal,
} from "lucide-react";
import ClientDashboard from "@/components/ClientDashboard";
import ServicesPage from "@/components/ServicesPage";
import ArtisanDetailPage from "@/components/ArtisanDetailPage";
import ArtisanDashboard from "@/components/ArtisanDashboard";
import MyQuotesPage from "@/components/MyQuotesPage";
import ArtisanWalletPage from "@/components/ArtisanWalletPage";
import ArtisanKycPage from "@/components/ArtisanKycPage";
import FutaDeclutterHub from "@/components/FutaDeclutterHub";
import { api, tokenStorage } from "@/lib/api";

type ScreenState =
  | "artisan-kyc"
  | "artisan-wallet"
  | "artisan-quotes"
  | "artisan-dashboard"
  | "artisan-detail"
  | "services"
  | "client-dashboard"
  | "futa-declutter"
  | "messages"
  | "profile"
  | "welcome"
  | "signin"
  | "role-select"
  | "signup-client"
  | "signup-artisan"
  | "verify-email";

export default function Home() {
  // Screen state starts at 'artisan-kyc' to immediately display the requested reference screen
  const [currentScreen, setCurrentScreen] = useState<ScreenState>("artisan-kyc");
  const [selectedServiceCategory, setSelectedServiceCategory] = useState<{
    id: string | number;
    name: string;
    slug?: string;
  } | null>(null);
  const [clientDashboardTab, setClientDashboardTab] = useState<"home" | "services" | "bookings" | "messages" | "profile">("home");
  const [qrMode, setQrMode] = useState<"expo" | "browser">("expo");
  const [isMobileControlsOpen, setIsMobileControlsOpen] = useState(false);

  const handleNavigate = (screen: ScreenState, payload?: any) => {
    if (payload?.category) {
      setSelectedServiceCategory(payload.category);
    } else if (screen !== "artisan-detail") {
      setSelectedServiceCategory(null);
    }

    if (payload?.tab) {
      setClientDashboardTab(payload.tab);
      setCurrentScreen("client-dashboard");
      return;
    }

    if (screen === "messages") {
      setClientDashboardTab("messages");
      setCurrentScreen("client-dashboard");
      return;
    }

    if (screen === "profile") {
      setClientDashboardTab("profile");
      setCurrentScreen("client-dashboard");
      return;
    }

    if (screen === "client-dashboard") {
      setClientDashboardTab("home");
    }

    setCurrentScreen(screen);
  };

  // Form states
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<"client" | "artisan">("client");

  // Sign in fields
  const [loginIdentifier, setLoginIdentifier] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Sign up fields
  const [clientForm, setClientForm] = useState({
    name: "",
    phone: "",
    email: "",
    area: "",
    password: "",
  });

  const [artisanForm, setArtisanForm] = useState({
    name: "",
    phone: "",
    email: "",
    trade: "Plumbing",
    experience: "3-5 years",
    area: "",
    password: "",
  });

  // Akure Districts / Areas for registration dropdowns
  const [akureAreas, setAkureAreas] = useState<{ id: string; name: string; slug: string }[]>([
    { id: "alagbaka", name: "Alagbaka", slug: "alagbaka" },
    { id: "ijapo", name: "Ijapo Estate", slug: "ijapo" },
    { id: "oba-ile", name: "Oba-Ile", slug: "oba-ile" },
    { id: "futa-south-gate", name: "FUTA South Gate", slug: "futa-south-gate" },
    { id: "futa-north-gate", name: "FUTA North Gate", slug: "futa-north-gate" },
    { id: "aule", name: "Aule Road", slug: "aule" },
    { id: "nepa", name: "NEPA", slug: "nepa" },
    { id: "oke-aro", name: "Oke-Aro", slug: "oke-aro" },
    { id: "fanibi", name: "Fanibi", slug: "fanibi" },
    { id: "isinkan", name: "Isinkan", slug: "isinkan" },
    { id: "roadblock", name: "Roadblock", slug: "roadblock" },
  ]);

  useEffect(() => {
    api.catalog.getDistricts().then((res) => {
      if (res.data && Array.isArray(res.data) && res.data.length > 0) {
        setAkureAreas(
          res.data.map((d) => ({
            id: String(d.id),
            name: d.name,
            slug: d.slug,
          }))
        );
      }
    });
  }, []);

  // Email OTP verification fields
  const [pendingVerificationEmail, setPendingVerificationEmail] = useState("");
  const [pendingVerificationRole, setPendingVerificationRole] = useState<"client" | "artisan">("client");
  const [verificationOtp, setVerificationOtp] = useState("");
  const [verificationInfo, setVerificationInfo] = useState<string | null>(null);

  const handleSignIn = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!loginIdentifier.trim() || !loginPassword.trim()) {
      setAuthError("Please enter your email or phone number and password.");
      return;
    }
    setAuthLoading(true);
    setAuthError(null);
    const res = await api.auth.login(loginIdentifier.trim(), loginPassword.trim());
    setAuthLoading(false);
    if (res.error) {
      if (res.errorData?.code === "EMAIL_NOT_VERIFIED" && res.errorData?.email) {
        setPendingVerificationEmail(res.errorData.email);
        setVerificationInfo(res.errorData.detail || "Please enter the 6-digit verification code sent to your email.");
        setVerificationOtp("");
        setAuthError(null);
        setCurrentScreen("verify-email");
        return;
      }
      setAuthError(res.error);
    } else {
      const user = tokenStorage.getUser();
      if (user?.role === "artisan") {
        setCurrentScreen("artisan-dashboard");
      } else {
        setCurrentScreen("client-dashboard");
      }
    }
  };

  const handleRegisterClient = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const parts = clientForm.name.trim().split(" ");
    const firstName = parts[0] || "Client";
    const lastName = parts.slice(1).join(" ") || "User";
    const email = clientForm.email.trim();

    if (!email || !clientForm.phone.trim() || clientForm.password.length < 6) {
      setAuthError("Please enter a valid email, phone number, and password (min 6 characters).");
      return;
    }
    setAuthLoading(true);
    setAuthError(null);
    const res = await api.auth.registerClient({
      first_name: firstName,
      last_name: lastName,
      phone_number: clientForm.phone.trim(),
      email,
      password: clientForm.password,
      default_area: clientForm.area.trim(),
    });
    setAuthLoading(false);
    if (res.error) {
      setAuthError(res.error);
    } else if (res.data) {
      if (typeof window !== "undefined") {
        localStorage.setItem(`akure_email_${clientForm.phone.trim()}`, email);
      }
      setPendingVerificationEmail(res.data.user?.email || email);
      setPendingVerificationRole("client");
      setVerificationInfo(res.data.detail);
      setVerificationOtp("");
      setCurrentScreen("verify-email");
    }
  };

  const handleRegisterArtisan = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const parts = artisanForm.name.trim().split(" ");
    const firstName = parts[0] || "Artisan";
    const lastName = parts.slice(1).join(" ") || "Pro";
    const email = artisanForm.email.trim();

    if (!email || !artisanForm.phone.trim() || artisanForm.password.length < 6) {
      setAuthError("Please enter a valid email, phone number, and password (min 6 characters).");
      return;
    }
    setAuthLoading(true);
    setAuthError(null);
    const selectedDistrict = akureAreas.find((a) => a.name === artisanForm.area);
    const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    const res = await api.auth.registerArtisan({
      first_name: firstName,
      last_name: lastName,
      phone_number: artisanForm.phone.trim(),
      email,
      password: artisanForm.password,
      business_name: artisanForm.name.trim(),
      district: selectedDistrict && uuidPattern.test(selectedDistrict.id) ? selectedDistrict.id : undefined,
      bio: `Skilled in ${artisanForm.trade} with ${artisanForm.experience} in ${artisanForm.area || "Akure"}.`,
    });
    setAuthLoading(false);
    if (res.error) {
      setAuthError(res.error);
    } else if (res.data) {
      if (typeof window !== "undefined") {
        localStorage.setItem(`akure_email_${artisanForm.phone.trim()}`, email);
      }
      setPendingVerificationEmail(res.data.user?.email || email);
      setPendingVerificationRole("artisan");
      setVerificationInfo(res.data.detail);
      setVerificationOtp("");
      setCurrentScreen("verify-email");
    }
  };

  const handleVerifyEmail = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!/^\d{6}$/.test(verificationOtp.trim())) {
      setAuthError("Please enter the 6-digit verification code.");
      return;
    }
    setAuthLoading(true);
    setAuthError(null);
    const res = await api.auth.verifyEmail(pendingVerificationEmail, verificationOtp.trim());
    setAuthLoading(false);
    if (res.error) {
      setAuthError(res.error);
    } else {
      const user = res.data?.user || tokenStorage.getUser();
      if (user?.role === "artisan" || pendingVerificationRole === "artisan") {
        setCurrentScreen("artisan-dashboard");
      } else {
        setCurrentScreen("client-dashboard");
      }
    }
  };

  const handleResendVerification = async () => {
    if (!pendingVerificationEmail) return;
    setAuthLoading(true);
    setAuthError(null);
    const res = await api.auth.resendVerification(pendingVerificationEmail);
    setAuthLoading(false);
    if (res.error) {
      setAuthError(res.error);
    } else {
      setVerificationInfo(res.data?.detail || "A new 6-digit code has been sent to your email.");
    }
  };

  const mobileScreenOptions: {
    category: string;
    screens: { id: ScreenState; label: string; desc: string; icon: string }[];
  }[] = [
    {
      category: "Artisan Pro Flow",
      screens: [
        {
          id: "artisan-kyc",
          label: "KYC & Verification",
          desc: "NIN, Trade License & Guarantor",
          icon: "🛡️",
        },
        {
          id: "artisan-wallet",
          label: "Wallet & Payouts",
          desc: "₦185,000 balance & withdrawals",
          icon: "💳",
        },
        {
          id: "artisan-quotes",
          label: "My Quotes Tracker",
          desc: "Accepted, pending & completed bids",
          icon: "📋",
        },
        {
          id: "artisan-dashboard",
          label: "Artisan Pro Dashboard",
          desc: "Job feed, online switch & metrics",
          icon: "💼",
        },
        {
          id: "artisan-detail",
          label: "Artisan Detail Directory",
          desc: "Plumber profile, dispatch & call",
          icon: "🔧",
        },
      ],
    },
    {
      category: "Customer & Client Flow",
      screens: [
        {
          id: "client-dashboard",
          label: "Client Home Dashboard",
          desc: "Customer search, urgent banners & map",
          icon: "🏡",
        },
        {
          id: "services",
          label: "Browse Categories",
          desc: "Plumbing, electrical, AC & painting",
          icon: "🔍",
        },
        {
          id: "futa-declutter",
          label: "FUTA Declutter Hub",
          desc: "Student buy & sell, artisan testing & haulage",
          icon: "🎒",
        },
        {
          id: "messages",
          label: "Direct Messages",
          desc: "Live chat with quoted craftspeople",
          icon: "💬",
        },
        {
          id: "profile",
          label: "Client Profile & Settings",
          desc: "Personal details, address & preferences",
          icon: "👤",
        },
      ],
    },
    {
      category: "Onboarding & Authentication",
      screens: [
        {
          id: "signin",
          label: "Sign In Screen",
          desc: "Email/Phone login form",
          icon: "🔑",
        },
        {
          id: "role-select",
          label: "Choose Account Type",
          desc: "Client vs Artisan picker",
          icon: "👥",
        },
        {
          id: "signup-client",
          label: "Client Registration",
          desc: "Customer account creation",
          icon: "📝",
        },
        {
          id: "signup-artisan",
          label: "Artisan Registration",
          desc: "Trade qualification onboarding",
          icon: "🛠️",
        },
        {
          id: "welcome",
          label: "Welcome Screen",
          desc: "Intro splash screen",
          icon: "✨",
        },
      ],
    },
  ];


  return (
    <div className="min-h-screen w-full bg-[#F7F8FC] lg:bg-[#0b0f14] flex flex-col lg:flex-row items-center justify-center lg:justify-start lg:pl-16 xl:pl-24 p-0 lg:p-8 font-sans antialiased select-none lg:gap-6">
      {/* =========================================================================
          Mobile Phone Mockup Shell (Desktop) / Native Edge-to-Edge (Mobile)
          - On mobile screens (and Expo Go), fills the entire device edge-to-edge
          - On desktop screens, renders realistic phone mockup shell with controls
          ========================================================================= */}
      <div className="relative w-full h-full min-h-screen lg:min-h-0 lg:max-w-[368px] lg:h-[775px] bg-[#F7F8FC] lg:bg-[#22272e] rounded-none lg:rounded-[52px] p-0 lg:p-[10px] shadow-none lg:shadow-[0_25px_70px_rgba(0,0,0,0.85),0_0_0_2px_rgba(255,255,255,0.12)] border-none lg:border lg:border-[#3b434f]/60 flex flex-col shrink-0">
        {/* Subtle Phone Frame Buttons (Desktop Only) */}
        <div className="hidden lg:block absolute -left-[13px] top-[110px] w-[3px] h-[32px] bg-[#3b434f] rounded-l-sm" />
        <div className="hidden lg:block absolute -left-[13px] top-[152px] w-[3px] h-[48px] bg-[#3b434f] rounded-l-sm" />
        <div className="hidden lg:block absolute -left-[13px] top-[210px] w-[3px] h-[48px] bg-[#3b434f] rounded-l-sm" />
        <div className="hidden lg:block absolute -right-[13px] top-[160px] w-[3px] h-[64px] bg-[#3b434f] rounded-r-sm" />

        {/* Screen Display Area */}
        <div className="relative w-full h-full min-h-screen lg:min-h-0 bg-[#F7F8FC] rounded-none lg:rounded-[42px] overflow-hidden flex flex-col justify-between border-none lg:border lg:border-black/5">
          {/* Top Status Bar (Desktop Mockup Only) */}
          <div className="hidden lg:flex w-full items-center justify-between px-6 pt-3 pb-1 shrink-0 z-30">
            <span className="text-[13px] font-bold text-[#111827] tracking-tight">
              9:41
            </span>
            <div className="flex items-center gap-1.5 text-[#111827]">
              <Signal className="w-3.5 h-3.5 stroke-[2.2]" />
              <Wifi className="w-3.5 h-3.5 stroke-[2.2]" />
              <Battery className="w-4 h-4 stroke-[2.2]" />
            </div>
          </div>

          {/* =====================================================================
              SCREEN: ARTISAN KYC & VERIFICATION PAGE
              ===================================================================== */}
          {currentScreen === "artisan-kyc" && (
            <ArtisanKycPage
              onBack={() => setCurrentScreen("artisan-dashboard")}
              onNavigate={(screen) => setCurrentScreen(screen as ScreenState)}
            />
          )}

          {/* =====================================================================
              SCREEN: ARTISAN WALLET PAGE (Earnings & Payouts)
              ===================================================================== */}
          {currentScreen === "artisan-wallet" && (
            <ArtisanWalletPage
              onBack={() => setCurrentScreen("artisan-dashboard")}
              onNavigate={(screen) => setCurrentScreen(screen as ScreenState)}
            />
          )}

          {/* =====================================================================
              SCREEN: MY QUOTES PAGE (Artisan Bid Tracker)
              ===================================================================== */}
          {currentScreen === "artisan-quotes" && (
            <MyQuotesPage
              onBack={() => setCurrentScreen("artisan-dashboard")}
              onNavigate={(screen) => setCurrentScreen(screen as ScreenState)}
            />
          )}

          {/* =====================================================================
              SCREEN: ARTISAN PRO DASHBOARD (Approved Template)
              ===================================================================== */}
          {currentScreen === "artisan-dashboard" && (
            <ArtisanDashboard
              onNavigate={(screen) => setCurrentScreen(screen as ScreenState)}
            />
          )}

          {/* =====================================================================
              SCREEN: ARTISAN DETAIL PAGE (Visual Reference Screenshot)
              ===================================================================== */}
          {currentScreen === "artisan-detail" && (
            <ArtisanDetailPage
              onBack={() => setCurrentScreen("client-dashboard")}
              onNavigate={(screen, payload) => handleNavigate(screen as ScreenState, payload)}
              selectedCategory={selectedServiceCategory}
            />
          )}

          {/* =====================================================================
              SCREEN: SERVICES PAGE (Visual Reference Screenshot)
              ===================================================================== */}
          {currentScreen === "services" && (
            <ServicesPage
              onNavigate={(screen, payload) => handleNavigate(screen as ScreenState, payload)}
            />
          )}

          {/* =====================================================================
              SCREEN: CLIENT / CUSTOMER HOME DASHBOARD (Visual Reference Screen)
              ===================================================================== */}
          {currentScreen === "client-dashboard" && (
            <ClientDashboard
              initialTab={clientDashboardTab}
              onNavigate={(screen, payload) => handleNavigate(screen as ScreenState, payload)}
            />
          )}

          {/* =====================================================================
              SCREEN: FUTA CAMPUS DECLUTTER HUB (Buy & Sell with Artisan Testing)
              ===================================================================== */}
          {currentScreen === "futa-declutter" && (
            <FutaDeclutterHub
              onBack={() => setCurrentScreen("client-dashboard")}
              onNavigate={(screen, payload) => handleNavigate(screen as ScreenState, payload)}
            />
          )}

          {/* =====================================================================
              SCREEN 1: SIGN IN (Matches Reference Screenshot Pixel-for-Pixel)
              ===================================================================== */}
          {currentScreen === "signin" && (
            <div className="flex-1 flex flex-col justify-between px-5 pt-1 pb-3 overflow-y-auto no-scrollbar">
              {/* Header with Back Arrow and centered 'Sign In' */}
              <div className="relative flex items-center justify-center py-1">
                <button
                  type="button"
                  onClick={() => setCurrentScreen("welcome")}
                  className="absolute left-0 p-1.5 rounded-full hover:bg-black/5 text-[#06203D] transition-colors"
                  aria-label="Back to welcome screen"
                >
                  <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                </button>
                <h2 className="text-[15px] font-bold text-[#06203D]">Sign In</h2>
              </div>

              {/* Brand Logo */}
              <div className="flex flex-col items-center justify-center text-center mt-1">
                <div className="relative w-36 h-24 mb-0.5">
                  <Image
                    src="/images/logo.png"
                    alt="HandiConnect Akure Logo"
                    fill
                    sizes="144px"
                    className="object-contain"
                    priority
                  />
                </div>
              </div>

              {/* Welcome Back Heading & Subtitle */}
              <div className="text-center mt-3">
                <h3 className="text-[21px] font-extrabold text-[#06203D] tracking-tight">
                  Welcome back!
                </h3>
                <p className="text-[12px] text-[#6B7280] mt-0.5">
                  Sign in to book artisans & manage tasks
                </p>
              </div>

              {/* Form Inputs */}
              <div className="w-full flex flex-col gap-3 mt-3">
                {/* Email or Phone Number */}
                <div className="flex flex-col gap-1">
                  <label className="text-[12px] font-semibold text-[#374151]">
                    Email or Phone Number
                  </label>
                  <div className="w-full h-[46px] bg-white rounded-xl border border-[#E5E7EB] flex items-center px-3.5 gap-2.5 shadow-sm focus-within:border-[#FF8617] focus-within:ring-1 focus-within:ring-[#FF8617] transition-all">
                    <User className="w-4 h-4 text-[#9CA3AF] shrink-0" />
                    <input
                      type="text"
                      value={loginIdentifier}
                      onChange={(e) => setLoginIdentifier(e.target.value)}
                      placeholder="08012345678 or name@example.com"
                      className="w-full bg-transparent text-[13px] text-[#111827] placeholder-[#9CA3AF] outline-none"
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="flex flex-col gap-1">
                  <label className="text-[12px] font-semibold text-[#374151]">
                    Password
                  </label>
                  <div className="w-full h-[46px] bg-white rounded-xl border border-[#E5E7EB] flex items-center px-3.5 gap-2.5 shadow-sm focus-within:border-[#FF8617] focus-within:ring-1 focus-within:ring-[#FF8617] transition-all">
                    <Lock className="w-4 h-4 text-[#9CA3AF] shrink-0" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full bg-transparent text-[13px] text-[#111827] placeholder-[#9CA3AF] outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-[#9CA3AF] hover:text-[#4B5563] p-1"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {/* Forgot Password */}
                  <div className="flex justify-end mt-0.5">
                    <button
                      type="button"
                      className="text-[11.5px] font-semibold text-[#C2410C] hover:underline"
                    >
                      Forgot Password?
                    </button>
                  </div>
                </div>
              </div>

              {/* Error Alert Banner */}
              {authError && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-3 py-2 rounded-xl text-[11.5px] font-medium text-center">
                  {authError}
                </div>
              )}

              {/* Sign In Button */}
              <button
                type="button"
                disabled={authLoading}
                onClick={handleSignIn}
                className="w-full h-[46px] bg-[#FF8617] hover:bg-[#E06D05] disabled:opacity-50 active:scale-[0.99] transition-all text-white font-bold text-[15px] rounded-[14px] flex items-center justify-center gap-2 shadow-md shadow-[#FF8617]/25 mt-3 cursor-pointer"
              >
                <span>{authLoading ? "Signing In..." : "Sign In"}</span>
                <span className="text-[16px] font-bold">→</span>
              </button>

              {/* 'or' Divider */}
              <div className="relative flex items-center justify-center my-2.5">
                <div className="w-full border-t border-[#E5E7EB]" />
                <span className="bg-[#F7F8FC] px-3 text-[11px] text-[#9CA3AF] font-medium absolute">
                  or
                </span>
              </div>

              {/* Social Login Buttons */}
              <div className="flex flex-col gap-2">
                {/* Google */}
                <button
                  type="button"
                  className="w-full h-[42px] bg-white hover:bg-gray-50 active:scale-[0.99] border border-[#E5E7EB] rounded-xl flex items-center justify-center gap-2 text-[12.5px] font-semibold text-[#1F2937] shadow-sm transition-all cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </button>

                {/* Apple */}
                <button
                  type="button"
                  className="w-full h-[42px] bg-white hover:bg-gray-50 active:scale-[0.99] border border-[#E5E7EB] rounded-xl flex items-center justify-center gap-2 text-[12.5px] font-semibold text-[#1F2937] shadow-sm transition-all cursor-pointer"
                >
                  <svg className="w-4 h-4 fill-current text-black" viewBox="0 0 24 24">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.87c.66-.82 1.11-1.96.99-3.11-1 .04-2.18.67-2.88 1.49-.6.69-1.13 1.83-1 2.96 1.12.09 2.24-.52 2.89-1.34z" />
                  </svg>
                  <span>Continue with Apple</span>
                </button>
              </div>

              {/* Ondo State Verification Pill */}
              <div className="w-full flex justify-center mt-3">
                <div className="inline-flex items-center gap-1.5 bg-[#E8F8F1] border border-[#1FA774]/25 px-3 py-1 rounded-full text-[10.5px] font-semibold text-[#06203D]">
                  <CheckCircle2 className="w-3 h-3 text-[#1FA774]" />
                  <span>Over 1,200 Verified Artisans in Ondo State</span>
                </div>
              </div>

              {/* Bottom Sign Up Link */}
              <div className="text-center text-[12.5px] text-[#6B7280] mt-3">
                Don’t have an account?{" "}
                <button
                  type="button"
                  onClick={() => setCurrentScreen("role-select")}
                  className="font-bold text-[#FF8617] hover:underline cursor-pointer"
                >
                  Sign Up
                </button>
              </div>
            </div>
          )}

          {/* =====================================================================
              SCREEN 2: ROLE SELECTION (Client vs Artisan)
              ===================================================================== */}
          {currentScreen === "role-select" && (
            <div className="flex-1 flex flex-col justify-between px-5 pt-1 pb-3 overflow-y-auto no-scrollbar">
              {/* Top Header */}
              <div className="relative flex items-center justify-center py-1">
                <button
                  type="button"
                  onClick={() => setCurrentScreen("signin")}
                  className="absolute left-0 p-1.5 rounded-full hover:bg-black/5 text-[#06203D] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                </button>
                <h2 className="text-[15px] font-bold text-[#06203D]">Create Account</h2>
              </div>

              {/* Heading */}
              <div className="text-center mt-2">
                <h3 className="text-[21px] font-extrabold text-[#06203D] tracking-tight">
                  Join HandiConnect
                </h3>
                <p className="text-[12px] text-[#6B7280] mt-0.5">
                  Choose how you want to use the platform in Akure
                </p>
              </div>

              {/* Role Selection Cards */}
              <div className="flex flex-col gap-3.5 my-auto py-2">
                {/* Client Option */}
                <div
                  onClick={() => setSelectedRole("client")}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                    selectedRole === "client"
                      ? "border-[#FF8617] bg-white shadow-md shadow-[#FF8617]/10"
                      : "border-[#E5E7EB] bg-white/70 hover:bg-white"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        selectedRole === "client"
                          ? "bg-[#FFF4E8] text-[#FF8617]"
                          : "bg-gray-100 text-[#4B5563]"
                      }`}
                    >
                      <HomeIcon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-[15px] font-bold text-[#06203D]">
                          I am a Client
                        </h4>
                        <div
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                            selectedRole === "client"
                              ? "border-[#FF8617]"
                              : "border-[#D1D5DB]"
                          }`}
                        >
                          {selectedRole === "client" && (
                            <div className="w-2 h-2 rounded-full bg-[#FF8617]" />
                          )}
                        </div>
                      </div>
                      <p className="text-[11.5px] text-[#6B7280] leading-relaxed mt-1">
                        Looking to hire vetted artisans for repairs, plumbing, electrical, and home services.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Artisan Option */}
                <div
                  onClick={() => setSelectedRole("artisan")}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                    selectedRole === "artisan"
                      ? "border-[#FF8617] bg-white shadow-md shadow-[#FF8617]/10"
                      : "border-[#E5E7EB] bg-white/70 hover:bg-white"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        selectedRole === "artisan"
                          ? "bg-[#FFF4E8] text-[#FF8617]"
                          : "bg-gray-100 text-[#4B5563]"
                      }`}
                    >
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-[15px] font-bold text-[#06203D]">
                          I am an Artisan
                        </h4>
                        <div
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                            selectedRole === "artisan"
                              ? "border-[#FF8617]"
                              : "border-[#D1D5DB]"
                          }`}
                        >
                          {selectedRole === "artisan" && (
                            <div className="w-2 h-2 rounded-full bg-[#FF8617]" />
                          )}
                        </div>
                      </div>
                      <p className="text-[11.5px] text-[#6B7280] leading-relaxed mt-1">
                        Skilled specialist looking to get hired for jobs in Akure, get verified, and earn more.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="w-full flex flex-col items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setCurrentScreen(
                      selectedRole === "client" ? "signup-client" : "signup-artisan"
                    )
                  }
                  className="w-full h-[46px] bg-[#FF8617] hover:bg-[#E06D05] active:scale-[0.99] transition-all text-white font-bold text-[15px] rounded-[14px] flex items-center justify-center gap-2 shadow-md shadow-[#FF8617]/25 cursor-pointer"
                >
                  <span>Continue</span>
                  <span className="text-[16px] font-bold">→</span>
                </button>

                <div className="text-center text-[12.5px] text-[#6B7280]">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setCurrentScreen("signin")}
                    className="font-bold text-[#06203D] hover:underline cursor-pointer"
                  >
                    Sign In
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* =====================================================================
              SCREEN 3: CLIENT REGISTRATION FORM
              ===================================================================== */}
          {currentScreen === "signup-client" && (
            <div className="flex-1 flex flex-col justify-between px-5 pt-1 pb-3 overflow-y-auto no-scrollbar">
              {/* Header */}
              <div className="relative flex items-center justify-center py-1">
                <button
                  type="button"
                  onClick={() => setCurrentScreen("role-select")}
                  className="absolute left-0 p-1.5 rounded-full hover:bg-black/5 text-[#06203D] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                </button>
                <h2 className="text-[15px] font-bold text-[#06203D]">Client Sign Up</h2>
              </div>

              {/* Title */}
              <div className="text-center mt-1">
                <h3 className="text-[20px] font-extrabold text-[#06203D] tracking-tight">
                  Create Client Account
                </h3>
                <p className="text-[11.5px] text-[#6B7280] mt-0.5">
                  Book vetted artisans across Akure, Ondo State
                </p>
              </div>

              {/* Inputs */}
              <div className="w-full flex flex-col gap-2.5 mt-2.5">
                {/* Full Name */}
                <div className="flex flex-col gap-0.5">
                  <label className="text-[11.5px] font-semibold text-[#374151]">Full Name</label>
                  <div className="w-full h-[42px] bg-white rounded-xl border border-[#E5E7EB] flex items-center px-3 gap-2 shadow-sm">
                    <User className="w-4 h-4 text-[#9CA3AF] shrink-0" />
                    <input
                      type="text"
                      placeholder="e.g. Tunde Balogun"
                      value={clientForm.name}
                      onChange={(e) => setClientForm({ ...clientForm, name: e.target.value })}
                      className="w-full bg-transparent text-[12.5px] text-[#111827] outline-none"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-0.5">
                  <label className="text-[11.5px] font-semibold text-[#374151]">Phone Number</label>
                  <div className="w-full h-[42px] bg-white rounded-xl border border-[#E5E7EB] flex items-center px-3 gap-2 shadow-sm">
                    <Phone className="w-4 h-4 text-[#9CA3AF] shrink-0" />
                    <input
                      type="tel"
                      placeholder="080 1234 5678"
                      value={clientForm.phone}
                      onChange={(e) => setClientForm({ ...clientForm, phone: e.target.value })}
                      className="w-full bg-transparent text-[12.5px] text-[#111827] outline-none"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-0.5">
                  <label className="text-[11.5px] font-semibold text-[#374151]">Email Address</label>
                  <div className="w-full h-[42px] bg-white rounded-xl border border-[#E5E7EB] flex items-center px-3 gap-2 shadow-sm">
                    <Mail className="w-4 h-4 text-[#9CA3AF] shrink-0" />
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={clientForm.email}
                      onChange={(e) => setClientForm({ ...clientForm, email: e.target.value })}
                      className="w-full bg-transparent text-[12.5px] text-[#111827] outline-none"
                    />
                  </div>
                </div>

                {/* Area in Akure */}
                <div className="flex flex-col gap-0.5">
                  <label className="text-[11.5px] font-semibold text-[#374151]">Area in Akure</label>
                  <div className="w-full h-[42px] bg-white rounded-xl border border-[#E5E7EB] flex items-center px-3 gap-2 shadow-sm">
                    <MapPin className="w-4 h-4 text-[#9CA3AF] shrink-0" />
                    <select
                      value={clientForm.area}
                      onChange={(e) => setClientForm({ ...clientForm, area: e.target.value })}
                      className={`w-full bg-transparent text-[12.5px] outline-none cursor-pointer ${
                        clientForm.area ? "text-[#111827]" : "text-[#9CA3AF]"
                      }`}
                    >
                      <option value="">Select your area in Akure</option>
                      {akureAreas.map((area) => (
                        <option key={area.id} value={area.name} className="text-[#111827]">
                          {area.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Password */}
                <div className="flex flex-col gap-0.5">
                  <label className="text-[11.5px] font-semibold text-[#374151]">Create Password</label>
                  <div className="w-full h-[42px] bg-white rounded-xl border border-[#E5E7EB] flex items-center px-3 gap-2 shadow-sm">
                    <Lock className="w-4 h-4 text-[#9CA3AF] shrink-0" />
                    <input
                      type="password"
                      placeholder="At least 6 characters"
                      value={clientForm.password}
                      onChange={(e) => setClientForm({ ...clientForm, password: e.target.value })}
                      className="w-full bg-transparent text-[12.5px] text-[#111827] outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Error Alert Banner */}
              {authError && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-3 py-2 rounded-xl text-[11.5px] font-medium text-center">
                  {authError}
                </div>
              )}

              {/* Action Button & Sign In Link */}
              <div className="w-full flex flex-col items-center mt-3 gap-2">
                <button
                  type="button"
                  disabled={authLoading}
                  onClick={handleRegisterClient}
                  className="w-full h-[46px] bg-[#FF8617] hover:bg-[#E06D05] disabled:opacity-50 active:scale-[0.99] transition-all text-white font-bold text-[14.5px] rounded-[14px] flex items-center justify-center gap-2 shadow-md shadow-[#FF8617]/25 cursor-pointer"
                >
                  <span>{authLoading ? "Creating Account..." : "Complete Client Registration"}</span>
                  <span className="text-[16px] font-bold">→</span>
                </button>

                <div className="text-center text-[12px] text-[#6B7280]">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setCurrentScreen("signin")}
                    className="font-bold text-[#06203D] hover:underline cursor-pointer"
                  >
                    Sign In
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* =====================================================================
              SCREEN 4: ARTISAN REGISTRATION FORM
              ===================================================================== */}
          {currentScreen === "signup-artisan" && (
            <div className="flex-1 flex flex-col justify-between px-5 pt-1 pb-3 overflow-y-auto no-scrollbar">
              {/* Header */}
              <div className="relative flex items-center justify-center py-1">
                <button
                  type="button"
                  onClick={() => setCurrentScreen("role-select")}
                  className="absolute left-0 p-1.5 rounded-full hover:bg-black/5 text-[#06203D] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                </button>
                <h2 className="text-[15px] font-bold text-[#06203D]">Artisan Sign Up</h2>
              </div>

              {/* Title */}
              <div className="text-center mt-1">
                <h3 className="text-[20px] font-extrabold text-[#06203D] tracking-tight">
                  Join as an Artisan
                </h3>
                <p className="text-[11.5px] text-[#6B7280] mt-0.5">
                  Get verified and connect with clients across Akure
                </p>
              </div>

              {/* Inputs */}
              <div className="w-full flex flex-col gap-2.5 mt-2">
                {/* Full Name */}
                <div className="flex flex-col gap-0.5">
                  <label className="text-[11.5px] font-semibold text-[#374151]">Full / Business Name</label>
                  <div className="w-full h-[42px] bg-white rounded-xl border border-[#E5E7EB] flex items-center px-3 gap-2 shadow-sm">
                    <User className="w-4 h-4 text-[#9CA3AF] shrink-0" />
                    <input
                      type="text"
                      placeholder="e.g. Kayode Adeleke Electricals"
                      value={artisanForm.name}
                      onChange={(e) => setArtisanForm({ ...artisanForm, name: e.target.value })}
                      className="w-full bg-transparent text-[12.5px] text-[#111827] outline-none"
                    />
                  </div>
                </div>

                {/* Primary Trade Selection */}
                <div className="flex flex-col gap-0.5">
                  <label className="text-[11.5px] font-semibold text-[#374151]">Primary Trade</label>
                  <div className="w-full h-[42px] bg-white rounded-xl border border-[#E5E7EB] flex items-center px-3 gap-2 shadow-sm">
                    <Briefcase className="w-4 h-4 text-[#9CA3AF] shrink-0" />
                    <select
                      value={artisanForm.trade}
                      onChange={(e) => setArtisanForm({ ...artisanForm, trade: e.target.value })}
                      className="w-full bg-transparent text-[12.5px] text-[#111827] outline-none cursor-pointer"
                    >
                      <option value="Plumbing">Plumbing & Water Systems</option>
                      <option value="Electrical">Electrical & Inverters</option>
                      <option value="Painting">Wall Painting & POP</option>
                      <option value="Carpentry">Carpentry & Furniture</option>
                      <option value="AC Repair">AC & Refrigeration</option>
                      <option value="Generator">Generator Repair</option>
                      <option value="Tiling">Masonry & Tiling</option>
                    </select>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-0.5">
                  <label className="text-[11.5px] font-semibold text-[#374151]">Phone Number</label>
                  <div className="w-full h-[42px] bg-white rounded-xl border border-[#E5E7EB] flex items-center px-3 gap-2 shadow-sm">
                    <Phone className="w-4 h-4 text-[#9CA3AF] shrink-0" />
                    <input
                      type="tel"
                      placeholder="080 1234 5678"
                      value={artisanForm.phone}
                      onChange={(e) => setArtisanForm({ ...artisanForm, phone: e.target.value })}
                      className="w-full bg-transparent text-[12.5px] text-[#111827] outline-none"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-0.5">
                  <label className="text-[11.5px] font-semibold text-[#374151]">Email Address</label>
                  <div className="w-full h-[42px] bg-white rounded-xl border border-[#E5E7EB] flex items-center px-3 gap-2 shadow-sm">
                    <Mail className="w-4 h-4 text-[#9CA3AF] shrink-0" />
                    <input
                      type="email"
                      placeholder="artisan@example.com"
                      value={artisanForm.email}
                      onChange={(e) => setArtisanForm({ ...artisanForm, email: e.target.value })}
                      className="w-full bg-transparent text-[12.5px] text-[#111827] outline-none"
                    />
                  </div>
                </div>

                {/* Workshop / Base Area in Akure */}
                <div className="flex flex-col gap-0.5">
                  <label className="text-[11.5px] font-semibold text-[#374151]">Workshop / Base Area</label>
                  <div className="w-full h-[42px] bg-white rounded-xl border border-[#E5E7EB] flex items-center px-3 gap-2 shadow-sm">
                    <MapPin className="w-4 h-4 text-[#9CA3AF] shrink-0" />
                    <select
                      value={artisanForm.area}
                      onChange={(e) => setArtisanForm({ ...artisanForm, area: e.target.value })}
                      className={`w-full bg-transparent text-[12.5px] outline-none cursor-pointer ${
                        artisanForm.area ? "text-[#111827]" : "text-[#9CA3AF]"
                      }`}
                    >
                      <option value="">Select workshop / base area</option>
                      {akureAreas.map((area) => (
                        <option key={area.id} value={area.name} className="text-[#111827]">
                          {area.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Password */}
                <div className="flex flex-col gap-0.5">
                  <label className="text-[11.5px] font-semibold text-[#374151]">Create Password</label>
                  <div className="w-full h-[42px] bg-white rounded-xl border border-[#E5E7EB] flex items-center px-3 gap-2 shadow-sm">
                    <Lock className="w-4 h-4 text-[#9CA3AF] shrink-0" />
                    <input
                      type="password"
                      placeholder="At least 6 characters"
                      value={artisanForm.password}
                      onChange={(e) => setArtisanForm({ ...artisanForm, password: e.target.value })}
                      className="w-full bg-transparent text-[12.5px] text-[#111827] outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Error Alert Banner */}
              {authError && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-3 py-2 rounded-xl text-[11.5px] font-medium text-center">
                  {authError}
                </div>
              )}

              {/* Action Button & Sign In Link */}
              <div className="w-full flex flex-col items-center mt-3 gap-2">
                <button
                  type="button"
                  disabled={authLoading}
                  onClick={handleRegisterArtisan}
                  className="w-full h-[46px] bg-[#FF8617] hover:bg-[#E06D05] disabled:opacity-50 active:scale-[0.99] transition-all text-white font-bold text-[14.5px] rounded-[14px] flex items-center justify-center gap-2 shadow-md shadow-[#FF8617]/25 cursor-pointer"
                >
                  <span>{authLoading ? "Registering Pro..." : "Register as Artisan"}</span>
                  <span className="text-[16px] font-bold">→</span>
                </button>

                <div className="text-center text-[12px] text-[#6B7280]">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setCurrentScreen("signin")}
                    className="font-bold text-[#06203D] hover:underline cursor-pointer"
                  >
                    Sign In
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* =====================================================================
              SCREEN 5: EMAIL OTP VERIFICATION (Unified Auth /verify-email/)
              ===================================================================== */}
          {currentScreen === "verify-email" && (
            <div className="flex-1 flex flex-col justify-between px-5 pt-1 pb-3 overflow-y-auto no-scrollbar">
              {/* Header */}
              <div className="relative flex items-center justify-center py-1">
                <button
                  type="button"
                  onClick={() => setCurrentScreen("signin")}
                  className="absolute left-0 p-1.5 rounded-full hover:bg-black/5 text-[#06203D] transition-colors"
                  aria-label="Back to Sign In"
                >
                  <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                </button>
                <h2 className="text-[15px] font-bold text-[#06203D]">Verify Email</h2>
              </div>

              <div className="flex flex-col items-center text-center mt-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FFF4E8] text-[#FF8617] flex items-center justify-center mb-3 shadow-sm">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="text-[20px] font-extrabold text-[#06203D] tracking-tight">
                  Check Your Email
                </h3>
                <p className="text-[11.5px] text-[#6B7280] mt-1 max-w-[260px]">
                  Enter the 6-digit verification code sent to{" "}
                  <span className="font-bold text-[#06203D]">{pendingVerificationEmail}</span>
                </p>
              </div>

              <div className="w-full flex flex-col gap-3 mt-4">
                {verificationInfo && (
                  <div className="bg-[#E6F9F0] border border-[#10B981]/25 text-[#065F46] px-3 py-2 rounded-xl text-[11px] font-medium text-center">
                    {verificationInfo}
                  </div>
                )}

                <div className="flex flex-col gap-1">
                  <label className="text-[11.5px] font-semibold text-[#374151]">
                    6-Digit OTP Code
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="123456"
                    value={verificationOtp}
                    onChange={(e) => setVerificationOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    className="w-full h-[48px] bg-white rounded-xl border border-[#E5E7EB] text-center text-[20px] font-extrabold tracking-[0.35em] text-[#06203D] outline-none focus:border-[#FF8617] shadow-sm"
                  />
                </div>

                {authError && (
                  <div className="bg-red-50 border border-red-200 text-red-600 px-3 py-2 rounded-xl text-[11.5px] font-medium text-center">
                    {authError}
                  </div>
                )}

                <button
                  type="button"
                  disabled={authLoading}
                  onClick={handleVerifyEmail}
                  className="w-full h-[46px] bg-[#FF8617] hover:bg-[#E06D05] disabled:opacity-50 active:scale-[0.99] transition-all text-white font-bold text-[14.5px] rounded-[14px] flex items-center justify-center gap-2 shadow-md shadow-[#FF8617]/25 cursor-pointer"
                >
                  <span>{authLoading ? "Verifying..." : "Verify & Continue"}</span>
                  <span className="text-[16px] font-bold">→</span>
                </button>
              </div>

              <div className="text-center text-[12px] text-[#6B7280] mt-4">
                Didn&apos;t receive a code?{" "}
                <button
                  type="button"
                  disabled={authLoading}
                  onClick={handleResendVerification}
                  className="font-bold text-[#FF8617] hover:underline cursor-pointer disabled:opacity-50"
                >
                  Resend Code
                </button>
              </div>
            </div>
          )}

          {/* =====================================================================
              SCREEN 0: WELCOME SCREEN (Accessible via back arrow from Sign In)
              ===================================================================== */}
          {currentScreen === "welcome" && (
            <div className="flex-1 flex flex-col justify-between px-4 pt-1 pb-3 overflow-y-auto no-scrollbar">
              {/* Top Branding Section */}
              <div className="flex flex-col items-center justify-center text-center mt-1">
                <div className="relative w-40 h-24 mb-0.5">
                  <Image
                    src="/images/logo.png"
                    alt="HandiConnect Akure Logo"
                    fill
                    sizes="160px"
                    className="object-contain"
                    priority
                  />
                </div>
                <p className="text-[11px] font-medium text-[#6B7280] tracking-tight">
                  Find. Connect. Get It Done.
                </p>
              </div>

              {/* Hero Card */}
              <div className="relative w-full h-[375px] rounded-[24px] overflow-hidden bg-[#06203D] shadow-lg shadow-[#06203D]/15 my-2 flex flex-col justify-between p-3.5">
                <Image
                  src="/images/artisan-hero.jpg"
                  alt="Artisan in Akure"
                  fill
                  priority
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#06203D]/15 via-[#06203D]/40 via-45% to-[#06203D] to-90% pointer-events-none" />

                {/* Top Badges */}
                <div className="relative z-10 flex items-center justify-between w-full">
                  <div className="inline-flex items-center gap-1 bg-[#132B4C]/85 backdrop-blur-md border border-white/20 px-2.5 py-1 rounded-full text-white text-[10.5px] font-semibold shadow-sm">
                    <MapPin className="w-3 h-3 text-[#FF8617] fill-[#FF8617]" />
                    <span>Ondo State</span>
                  </div>
                  <div className="inline-flex items-center gap-1 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full text-[#1F2937] text-[10px] font-extrabold shadow-sm tracking-wider">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1FA774] fill-[#1FA774] text-white" />
                    <span>AKURE VERIFIED</span>
                  </div>
                </div>

                {/* Lower Card Text */}
                <div className="relative z-10 flex flex-col items-center text-center pb-1">
                  <h2 className="text-white text-[21px] font-extrabold leading-[1.2] tracking-tight">
                    Your Local Service<br />Marketplace in Akure
                  </h2>
                  <p className="text-white/90 text-[11.5px] font-normal leading-relaxed mt-1.5 px-3">
                    Connect with trusted, vetted artisans for all<br />your home and business needs.
                  </p>
                  <div className="flex items-center justify-center gap-2.5 mt-3 text-white text-[11px] font-semibold">
                    <div className="flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1FA774]" />
                      <span>100% Vetted</span>
                    </div>
                    <span className="w-1 h-1 rounded-full bg-white/40" />
                    <div className="flex items-center gap-1">
                      <Zap className="w-3 h-3 text-[#FF8617] fill-[#FF8617]" />
                      <span>Fast Connect</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button & Login */}
              <div className="w-full flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => setCurrentScreen("role-select")}
                  className="w-full h-[48px] bg-[#FF8617] hover:bg-[#E06D05] active:scale-[0.99] transition-all text-white font-bold text-[15px] rounded-[14px] flex items-center justify-center gap-2 shadow-md shadow-[#FF8617]/30 cursor-pointer"
                >
                  <span>Get Started</span>
                  <span className="text-[17px] font-bold">→</span>
                </button>
                <div className="mt-2 text-[12.5px] text-[#6B7280]">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setCurrentScreen("signin")}
                    className="font-bold text-[#06203D] hover:underline cursor-pointer"
                  >
                    Login ›
                  </button>
                </div>
              </div>

              {/* Service Labels */}
              <div className="flex items-center justify-center gap-2 pt-1 pb-1">
                <div className="inline-flex items-center gap-1.5 bg-[#EBF0F5] px-2.5 py-1 rounded-full text-[11px] font-semibold text-[#4B5563]">
                  <Wrench className="w-3 h-3 text-[#2563EB]" />
                  <span>Plumbing</span>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-[#EBF0F5] px-2.5 py-1 rounded-full text-[11px] font-semibold text-[#4B5563]">
                  <Zap className="w-3 h-3 text-[#F59E0B] fill-[#F59E0B]" />
                  <span>Electrical</span>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-[#EBF0F5] px-2.5 py-1 rounded-full text-[11px] font-semibold text-[#4B5563]">
                  <Paintbrush className="w-3 h-3 text-[#4F46E5]" />
                  <span>Painting</span>
                </div>
              </div>
            </div>
          )}

          {/* Bottom Home Indicator Bar (Desktop Mockup Only) */}
          <div className="hidden lg:block w-28 h-1 bg-black/25 rounded-full mx-auto my-1.5 shrink-0" />
        </div>
      </div>

      {/* =========================================================================
          Quick Screen Preview Controls on the Canvas (Desktop Only)
          Allows immediate testing and demonstration of each screen flow
          ========================================================================= */}
      <div className="hidden lg:flex flex-col gap-2.5 text-white/80 text-xs">
        <span className="text-[11px] uppercase tracking-wider text-white/50 font-semibold">
          Active Mockup Screen:
        </span>
        <div className="flex flex-wrap lg:flex-col gap-2">
          <button
            type="button"
            onClick={() => setCurrentScreen("artisan-kyc")}
            className={`px-3 py-1.5 rounded-lg border text-left transition-all cursor-pointer ${
              currentScreen === "artisan-kyc"
                ? "bg-[#FF8617] text-white border-[#FF8617] font-bold"
                : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10"
            }`}
          >
            ★ Artisan KYC & Verification
          </button>
          <button
            type="button"
            onClick={() => setCurrentScreen("artisan-wallet")}
            className={`px-3 py-1.5 rounded-lg border text-left transition-all cursor-pointer ${
              currentScreen === "artisan-wallet"
                ? "bg-[#FF8617] text-white border-[#FF8617] font-bold"
                : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10"
            }`}
          >
            ★ Artisan Wallet (Payouts)
          </button>
          <button
            type="button"
            onClick={() => setCurrentScreen("artisan-quotes")}
            className={`px-3 py-1.5 rounded-lg border text-left transition-all cursor-pointer ${
              currentScreen === "artisan-quotes"
                ? "bg-[#FF8617] text-white border-[#FF8617] font-bold"
                : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10"
            }`}
          >
            ★ My Quotes (Artisan Bids)
          </button>
          <button
            type="button"
            onClick={() => setCurrentScreen("artisan-dashboard")}
            className={`px-3 py-1.5 rounded-lg border text-left transition-all cursor-pointer ${
              currentScreen === "artisan-dashboard"
                ? "bg-[#FF8617] text-white border-[#FF8617] font-bold"
                : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10"
            }`}
          >
            ★ Artisan Pro Dashboard
          </button>
          <button
            type="button"
            onClick={() => setCurrentScreen("artisan-detail")}
            className={`px-3 py-1.5 rounded-lg border text-left transition-all cursor-pointer ${
              currentScreen === "artisan-detail"
                ? "bg-[#FF8617] text-white border-[#FF8617] font-bold"
                : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10"
            }`}
          >
            ★ Artisan Detail
          </button>
          <button
            type="button"
            onClick={() => setCurrentScreen("services")}
            className={`px-3 py-1.5 rounded-lg border text-left transition-all cursor-pointer ${
              currentScreen === "services"
                ? "bg-[#FF8617] text-white border-[#FF8617] font-bold"
                : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10"
            }`}
          >
            ★ Services Page
          </button>
          <button
            type="button"
            onClick={() => setCurrentScreen("client-dashboard")}
            className={`px-3 py-1.5 rounded-lg border text-left transition-all cursor-pointer ${
              currentScreen === "client-dashboard"
                ? "bg-[#FF8617] text-white border-[#FF8617] font-bold"
                : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10"
            }`}
          >
            ★ Client Home Dashboard
          </button>
          <button
            type="button"
            onClick={() => setCurrentScreen("signin")}
            className={`px-3 py-1.5 rounded-lg border text-left transition-all cursor-pointer ${
              currentScreen === "signin"
                ? "bg-[#FF8617] text-white border-[#FF8617] font-bold"
                : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10"
            }`}
          >
            1. Sign In (Screenshot Reference)
          </button>
          <button
            type="button"
            onClick={() => setCurrentScreen("role-select")}
            className={`px-3 py-1.5 rounded-lg border text-left transition-all cursor-pointer ${
              currentScreen === "role-select"
                ? "bg-[#FF8617] text-white border-[#FF8617] font-bold"
                : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10"
            }`}
          >
            2. Choose Account Type (Role Selection)
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedRole("client");
              setCurrentScreen("signup-client");
            }}
            className={`px-3 py-1.5 rounded-lg border text-left transition-all cursor-pointer ${
              currentScreen === "signup-client"
                ? "bg-[#FF8617] text-white border-[#FF8617] font-bold"
                : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10"
            }`}
          >
            3. Client Registration Form
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedRole("artisan");
              setCurrentScreen("signup-artisan");
            }}
            className={`px-3 py-1.5 rounded-lg border text-left transition-all cursor-pointer ${
              currentScreen === "signup-artisan"
                ? "bg-[#FF8617] text-white border-[#FF8617] font-bold"
                : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10"
            }`}
          >
            4. Artisan Registration Form
          </button>
          <button
            type="button"
            onClick={() => setCurrentScreen("welcome")}
            className={`px-3 py-1.5 rounded-lg border text-left transition-all cursor-pointer ${
              currentScreen === "welcome"
                ? "bg-[#FF8617] text-white border-[#FF8617] font-bold"
                : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10"
            }`}
          >
            0. Welcome Screen
          </button>
        </div>

        {/* Mobile Test QR Code Card with Expo Go / Browser Toggle */}
        <div className="mt-3 p-3.5 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center text-center gap-2 max-w-[220px]">
          <div className="flex items-center gap-1.5 text-white text-[11px] font-bold">
            <span>📱 Test on Mobile</span>
          </div>

          <div className="flex bg-white/10 p-0.5 rounded-lg w-full text-[10.5px]">
            <button
              type="button"
              onClick={() => setQrMode("expo")}
              className={`flex-1 py-1 rounded-md font-bold transition-all cursor-pointer ${
                qrMode === "expo"
                  ? "bg-[#FF8617] text-white shadow-xs"
                  : "text-white/60 hover:text-white"
              }`}
            >
              Expo Go
            </button>
            <button
              type="button"
              onClick={() => setQrMode("browser")}
              className={`flex-1 py-1 rounded-md font-bold transition-all cursor-pointer ${
                qrMode === "browser"
                  ? "bg-[#FF8617] text-white shadow-xs"
                  : "text-white/60 hover:text-white"
              }`}
            >
              Browser
            </button>
          </div>

          <div className="w-[140px] h-[140px] bg-white rounded-xl p-1.5 shadow-md flex items-center justify-center">
            <Image
              src={qrMode === "expo" ? "/images/expo-qr-code.png" : "/images/qr-code.png"}
              alt="Scan QR Code to open on mobile"
              width={128}
              height={128}
              className="rounded-lg"
            />
          </div>

          <div className="flex flex-col text-[10px] text-white/60 leading-tight">
            <span>{qrMode === "expo" ? "Scan inside Expo Go app" : "Scan with phone camera"}</span>
            <span className="text-[#FF8617] font-semibold mt-0.5">
              {qrMode === "expo" ? "exp://192.168.1.163:8081" : "192.168.1.163:3000"}
            </span>
          </div>
        </div>
      </div>

      {/* =========================================================================
          Mobile Screen Controller: Floating Trigger + Bottom Sheet (Mobile Only)
          Enables full control over all screens and flows directly on mobile phones
          ========================================================================= */}
      <div className="fixed bottom-20 right-3.5 z-50 lg:hidden">
        <button
          type="button"
          onClick={() => setIsMobileControlsOpen(true)}
          className="flex items-center gap-1.5 bg-[#06203D] hover:bg-[#0A192F] active:scale-95 text-white pl-3.5 pr-2.5 py-2 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-[#FF8617]/60 transition-all cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#FF8617]" />
          <span className="text-[11.5px] font-extrabold tracking-tight">Controls</span>
          <span className="bg-[#FF8617] text-white text-[9px] font-black px-1.5 py-0.5 rounded-full">
            12
          </span>
        </button>
      </div>

      {/* Mobile Screen Controller Bottom Sheet */}
      {isMobileControlsOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end bg-black/60 backdrop-blur-xs animate-fade-in">
          {/* Backdrop Dismiss Area */}
          <div
            className="flex-1 w-full"
            onClick={() => setIsMobileControlsOpen(false)}
          />

          {/* Drawer Content */}
          <div className="w-full bg-[#06203D] text-white rounded-t-[28px] border-t border-white/15 max-h-[82vh] flex flex-col shadow-2xl overflow-hidden animate-slide-up">
            {/* Drawer Header */}
            <div className="px-5 pt-4 pb-3 border-b border-white/10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-[#FF8617] uppercase tracking-wider block">
                  Interactive Mobile Controller
                </span>
                <h3 className="text-[16px] font-extrabold text-white">
                  Switch Active Screen
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileControlsOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Screen Categories List */}
            <div className="overflow-y-auto p-4 flex flex-col gap-4 no-scrollbar">
              {mobileScreenOptions.map((group, groupIdx) => (
                <div key={groupIdx} className="flex flex-col gap-1.5">
                  <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider px-1">
                    {group.category}
                  </span>
                  <div className="grid grid-cols-1 gap-1.5">
                    {group.screens.map((item) => {
                      const isActive = currentScreen === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            if (item.id === "signup-client") setSelectedRole("client");
                            if (item.id === "signup-artisan") setSelectedRole("artisan");
                            setCurrentScreen(item.id);
                            setIsMobileControlsOpen(false);
                          }}
                          className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all cursor-pointer ${
                            isActive
                              ? "bg-[#EA580C] text-white font-bold shadow-md"
                              : "bg-white/5 hover:bg-white/10 text-white/90 border border-white/5"
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="text-base shrink-0">{item.icon}</span>
                            <div className="flex flex-col min-w-0">
                              <span className="text-[12.5px] font-bold truncate">
                                {item.label}
                              </span>
                              <span
                                className={`text-[9.5px] truncate ${
                                  isActive ? "text-white/80" : "text-white/50"
                                }`}
                              >
                                {item.desc}
                              </span>
                            </div>
                          </div>
                          {isActive && (
                            <span className="bg-white/20 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full shrink-0">
                              Active
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Drawer Footer */}
            <div className="p-3 bg-black/20 border-t border-white/10 flex items-center justify-between text-[10px] text-white/50">
              <span>Akure HandiConnect Pro Preview</span>
              <button
                type="button"
                onClick={() => setIsMobileControlsOpen(false)}
                className="text-[#FF8617] font-bold hover:underline"
              >
                Close Controls
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
