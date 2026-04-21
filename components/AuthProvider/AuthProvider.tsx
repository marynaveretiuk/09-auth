"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Loader from "@/components/Loader/Loader";
import { checkSession, getMe } from "@/lib/api/clientApi";
import { useAuthStore } from "@/lib/store/authStore";

const PRIVATE_ROUTE_PREFIXES = ["/profile", "/notes"];

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const setUser = useAuthStore((state) => state.setUser);
  const clearIsAuthenticated = useAuthStore(
    (state) => state.clearIsAuthenticated,
  );

  const [isChecking, setIsChecking] = useState(true);
  const [canRenderContent, setCanRenderContent] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function verifyAuth() {
      setIsChecking(true);

      const isPrivateRoute = PRIVATE_ROUTE_PREFIXES.some(
        (route) => pathname === route || pathname.startsWith(`${route}/`),
      );

      try {
        const hasSession = await checkSession();

        if (!isMounted) return;

        if (!hasSession) {
          clearIsAuthenticated();

          if (isPrivateRoute) {
            setCanRenderContent(false);
            router.replace("/sign-in");
            return;
          }

          setCanRenderContent(true);
          return;
        }

        const user = await getMe();

        if (!isMounted) return;

        setUser(user);
        setCanRenderContent(true);
      } catch {
        clearIsAuthenticated();

        if (isPrivateRoute) {
          setCanRenderContent(false);
          router.replace("/sign-in");
          return;
        }

        setCanRenderContent(true);
      } finally {
        if (isMounted) {
          setIsChecking(false);
        }
      }
    }

    void verifyAuth();

    return () => {
      isMounted = false;
    };
  }, [pathname, router, setUser, clearIsAuthenticated]);

  if (isChecking || !canRenderContent) {
    return <Loader />;
  }

  return <>{children}</>;
}
