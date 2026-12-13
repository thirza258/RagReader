import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Menu, X, LogOut, FolderOpen, ExternalLink } from "lucide-react";
import { chattyDeskURL } from "../constant";
import { Button } from "../components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import service from "../services/service";
import { clearSession, getToken } from "../features/auth/lib/session";
import { LanguageSelector, LocalizedLink, localizedPath, useI18n } from "../i18n";

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, locale } = useI18n();
  const sections = [
    { id: "how-it-works", label: t("howItWorks") },
    { id: "metrics", label: t("metrics") },
    { id: "benchmark", label: t("example") },
  ];
  const path = localizedPath(location.pathname, "en");
  const isPublicRoute =
    path === "/" ||
    path === "/docs" ||
    path === "/courses" ||
    path.startsWith("/courses/") ||
    path === "/privacy" ||
    path === "/terms";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Read once, during the first render: an effect would paint a signed-out
  // navbar first and then correct it.
  const [username, setUsername] = useState<string | null>(
    () => typeof window === "undefined" ? null : window.localStorage.getItem("username")
  );
  const [email] = useState<string | null>(
    () => typeof window === "undefined" ? null : window.localStorage.getItem("email")
  );

  const handleLogout = async () => {
    // Revoke the token on the server first (the request carries it), then
    // forget the session even if that call failed.
    if (getToken()) {
      try {
        await service.signOut();
      } catch {
        // Best effort: the token still expires on its own.
      }
    }
    clearSession();
    setUsername(null);
    navigate("/login");
  };

  const getInitials = (name: string) => name.substring(0, 2).toUpperCase();

  const scrollToSection = (sectionId: string) => {
    setIsMenuOpen(false);
    if (path !== "/") {
      navigate(`${localizedPath("/", locale)}#${sectionId}`);
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLink = (isActive: boolean) =>
    `transition-colors hover:text-foreground ${
      isActive ? "text-foreground" : "text-muted-foreground"
    }`;

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-border bg-background">
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Wordmark */}
        <LocalizedLink
          to="/"
          className="font-serif text-lg font-semibold tracking-tight focus:outline-none focus-visible:underline"
        >
          RAGReader
        </LocalizedLink>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-5 text-sm lg:flex">
          <LocalizedLink to="/" className={navLink(path === "/")}>
            {t("home")}
          </LocalizedLink>
          <LocalizedLink to="/courses" aria-current={path.startsWith("/courses") ? "page" : undefined} className={navLink(path.startsWith("/courses"))}>
            {t("courses")}
          </LocalizedLink>
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className="text-muted-foreground transition-colors hover:text-foreground focus:outline-none focus-visible:underline"
            >
              {section.label}
            </button>
          ))}
          <LocalizedLink to="/docs" className={navLink(path === "/docs")}>
            {t("walkthrough")}
          </LocalizedLink>
          <a
            href="https://github.com/thirza258/RagReader"
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            {t("github")}
          </a>
          <a
            href={chattyDeskURL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-accent/40 px-3 py-1 text-xs font-medium text-foreground transition-all hover:bg-accent hover:border-foreground/30 shadow-xs"
            title="ChattyDesk: Foundation Model Benchmarking Lab & Playground"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>ChattyDesk (Model Lab)</span>
            <ExternalLink className="h-3 w-3 text-muted-foreground" />
          </a>
        </div>

        {/* Desktop account actions */}
        <div className="hidden items-center gap-2 lg:flex">
          {isPublicRoute && <LanguageSelector />}
          {username ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-9 w-9 overflow-hidden rounded-full border border-border p-0"
                >
                  <Avatar className="h-9 w-9">
                    <AvatarImage
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`}
                      alt={username}
                    />
                    <AvatarFallback className="bg-muted text-xs font-medium">
                      {getInitials(username)}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{username}</p>
                    <p className="truncate text-xs leading-none text-muted-foreground">
                      {email || "User"}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer" onClick={() => navigate("/workspace")}>
                  <FolderOpen className="mr-2 h-4 w-4" />
                  <span>Workspace</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="cursor-pointer text-destructive focus:text-destructive"
                  onClick={handleLogout}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button
                variant="ghost"
                onClick={() => navigate("/login")}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                {t("signIn")}
              </Button>
              <Button onClick={() => navigate("/login")} className="text-sm">
                {t("getStarted")}
              </Button>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="rounded-sm p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground lg:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="flex max-h-[calc(100dvh-4rem)] flex-col gap-4 overflow-y-auto border-t border-border bg-background px-6 py-5 text-sm lg:hidden">
          <LocalizedLink to="/" onClick={() => setIsMenuOpen(false)} className="hover:text-primary">
            {t("home")}
          </LocalizedLink>
          <LocalizedLink to="/courses" onClick={() => setIsMenuOpen(false)} aria-current={path.startsWith("/courses") ? "page" : undefined} className={navLink(path.startsWith("/courses"))}>
            {t("courses")}
          </LocalizedLink>
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className="text-left text-muted-foreground hover:text-foreground"
            >
              {section.label}
            </button>
          ))}
          <LocalizedLink
            to="/docs"
            onClick={() => setIsMenuOpen(false)}
            className="text-muted-foreground hover:text-foreground"
          >
            {t("walkthrough")}
          </LocalizedLink>
          <a
            href="https://github.com/thirza258/RagReader"
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground hover:text-foreground"
          >
            {t("github")}
          </a>
          <a
            href={chattyDeskURL}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between text-muted-foreground hover:text-foreground py-1 text-sm"
          >
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              ChattyDesk (Model Lab &amp; Benchmarks)
            </span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <div className="h-px bg-border" />

          {isPublicRoute && <LanguageSelector />}

          {username ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Avatar className="h-9 w-9 border border-border">
                  <AvatarImage
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`}
                  />
                  <AvatarFallback className="bg-muted text-xs font-medium">
                    {getInitials(username)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="font-medium">{username}</span>
                  <span className="text-xs text-muted-foreground">{email}</span>
                </div>
              </div>
              <Button
                onClick={() => {
                  setIsMenuOpen(false);
                  navigate("/workspace");
                }}
                className="w-full"
              >
                <FolderOpen className="h-4 w-4" /> Workspace
              </Button>
              <Button variant="outline" onClick={handleLogout} className="w-full">
                <LogOut className="h-4 w-4" /> Log out
              </Button>
            </div>
          ) : (
            <Button
              onClick={() => {
                setIsMenuOpen(false);
                navigate("/login");
              }}
              className="w-full"
            >
              {t("signIn")}
            </Button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
