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

  const isPrivateRoute = PRIVATE_ROUTE_PREFIXES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  const [isChecking, setIsChecking] = useState(isPrivateRoute);

  useEffect(() => {
    let isMounted = true;

    async function verifyAuth() {
      if (!isPrivateRoute) {
        setIsChecking(false);
        return;
      }

      setIsChecking(true);

      try {
        const hasSession = await checkSession();

        if (!isMounted) return;

        if (!hasSession) {
          clearIsAuthenticated();
          router.replace("/sign-in");
          return;
        }

        const user = await getMe();

        if (!isMounted) return;

        setUser(user);
      } catch {
        if (!isMounted) return;

        clearIsAuthenticated();
        router.replace("/sign-in");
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
  }, [isPrivateRoute, router, setUser, clearIsAuthenticated]);

  if (isPrivateRoute && isChecking) {
    return <Loader />;
  }

  return <>{children}</>;
}
