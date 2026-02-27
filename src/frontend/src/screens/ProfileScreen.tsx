import { useQueryClient } from "@tanstack/react-query";
import { MessageCircle, Phone, Mail, ChevronRight, User, LogOut, LogIn } from "lucide-react";
import { SiFacebook, SiInstagram, SiTiktok } from "react-icons/si";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import AppHeader from "../components/AppHeader";
import type { Screen } from "../App";

interface ProfileScreenProps {
  navigate: (screen: Screen) => void;
}

export default function ProfileScreen({ navigate: _navigate }: ProfileScreenProps) {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const queryClient = useQueryClient();

  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  const principalShort = identity
    ? `${identity.getPrincipal().toString().slice(0, 10)}...`
    : null;

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      queryClient.clear();
    } else {
      try {
        await login();
      } catch (error: unknown) {
        const err = error as { message?: string };
        if (err.message === "User is already authenticated") {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  return (
    <div className="animate-fade-in">
      <AppHeader title="My Profile" variant="primary" />

      <div className="p-4 space-y-4">
        {/* User Avatar Section */}
        <div className="bg-card rounded-2xl p-5 shadow-xs border border-border text-center">
          <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-3">
            <User size={36} className="text-primary/60" />
          </div>
          {isAuthenticated ? (
            <>
              <p className="text-base font-bold font-display text-foreground">Welcome back!</p>
              <p className="text-xs text-muted-foreground mt-1 font-mono">{principalShort}</p>
              <div className="mt-1 inline-flex items-center gap-1 bg-primary/10 text-primary text-xs font-semibold px-2.5 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                Logged in
              </div>
            </>
          ) : (
            <>
              <p className="text-base font-bold font-display text-foreground">Guest User</p>
              <p className="text-xs text-muted-foreground mt-1">Login to access your orders and cart</p>
            </>
          )}

          {/* Login / Logout button */}
          <button
            type="button"
            onClick={handleAuth}
            disabled={isLoggingIn}
            className={`mt-4 w-full h-10 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors ${
              isAuthenticated
                ? "bg-secondary text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
            } disabled:opacity-50`}
          >
            {isLoggingIn ? (
              <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            ) : isAuthenticated ? (
              <LogOut size={16} />
            ) : (
              <LogIn size={16} />
            )}
            {isLoggingIn ? "Logging in..." : isAuthenticated ? "Logout" : "Login with Internet Identity"}
          </button>
        </div>

        {/* Social Media Section */}
        <div className="bg-card rounded-2xl p-4 shadow-xs border border-border">
          <h2 className="text-sm font-bold font-display text-foreground mb-3">Follow Us</h2>
          <div className="grid grid-cols-3 gap-3">
            {/* Facebook */}
            <a
              href="https://facebook.com/FreshVegMarket"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 p-3 rounded-xl bg-[#1877F2]/8 hover:bg-[#1877F2]/15 transition-colors active:scale-95"
              aria-label="Follow us on Facebook"
            >
              <div className="w-11 h-11 rounded-full bg-[#1877F2] flex items-center justify-center shadow-sm">
                <SiFacebook size={20} className="text-white" />
              </div>
              <span className="text-xs font-semibold text-foreground">Facebook</span>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com/FreshVegMarket"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 p-3 rounded-xl bg-pink-50 hover:bg-pink-100 transition-colors active:scale-95"
              aria-label="Follow us on Instagram"
            >
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center shadow-sm"
                style={{
                  background:
                    "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
                }}
              >
                <SiInstagram size={20} className="text-white" />
              </div>
              <span className="text-xs font-semibold text-foreground">Instagram</span>
            </a>

            {/* TikTok */}
            <a
              href="https://tiktok.com/@FreshVegMarket"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 p-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors active:scale-95"
              aria-label="Follow us on TikTok"
            >
              <div className="w-11 h-11 rounded-full bg-black flex items-center justify-center shadow-sm">
                <SiTiktok size={18} className="text-white" />
              </div>
              <span className="text-xs font-semibold text-foreground">TikTok</span>
            </a>
          </div>
        </div>

        {/* Contact Support Section */}
        <div className="bg-card rounded-2xl p-4 shadow-xs border border-border">
          <h2 className="text-sm font-bold font-display text-foreground mb-3">Contact Support</h2>
          <div className="space-y-2">
            <a
              href="https://wa.me/923068656573"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl bg-[#25D366]/8 hover:bg-[#25D366]/15 transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center shrink-0">
                <MessageCircle size={16} className="text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">WhatsApp Support</p>
                <p className="text-xs text-muted-foreground">+92 306 8656573</p>
              </div>
              <ChevronRight size={16} className="text-muted-foreground" />
            </a>

            <a
              href="tel:+923068656573"
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-secondary transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center shrink-0">
                <Phone size={16} className="text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">Call Us</p>
                <p className="text-xs text-muted-foreground">+92 306 8656573</p>
              </div>
              <ChevronRight size={16} className="text-muted-foreground" />
            </a>

            <a
              href="mailto:support@freshveg.pk"
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-secondary transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center shrink-0">
                <Mail size={16} className="text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">Email Support</p>
                <p className="text-xs text-muted-foreground">support@freshveg.pk</p>
              </div>
              <ChevronRight size={16} className="text-muted-foreground" />
            </a>
          </div>
        </div>

        {/* App info / Footer */}
        <div className="text-center py-3">
          <p className="text-xs text-muted-foreground">
            FreshVeg Market v1.0
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            © {new Date().getFullYear()}.{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary"
            >
              Built with love using caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
