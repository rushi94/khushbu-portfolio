import { createContext, useContext, useEffect, useMemo, useState, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react';

interface RouterContextValue {
  location: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function currentLocation() {
  return `${window.location.pathname}${window.location.search}${window.location.hash}`;
}

export function AppRouter({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState(currentLocation);

  useEffect(() => {
    const handlePopState = () => setLocation(currentLocation());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const value = useMemo<RouterContextValue>(() => ({
    location,
    navigate(to) {
      const target = new URL(to, window.location.href);
      if (target.origin !== window.location.origin) {
        window.location.assign(target.href);
        return;
      }
      const nextLocation = `${target.pathname}${target.search}${target.hash}`;
      if (nextLocation === currentLocation()) return;
      window.history.pushState({}, '', nextLocation);
      setLocation(nextLocation);
    },
  }), [location]);

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function StaticAppRouter({ children, initialLocation }: { children: ReactNode; initialLocation: string }) {
  const value: RouterContextValue = { location: initialLocation, navigate: () => undefined };
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useAppRouter() {
  const router = useContext(RouterContext);
  if (!router) throw new Error('App router links must be rendered inside AppRouter.');
  return router;
}

interface AppLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function AppLink({ to, onClick, ...props }: AppLinkProps) {
  const { navigate } = useAppRouter();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      props.target === '_blank'
    ) return;

    const target = new URL(to, window.location.href);
    if (target.origin !== window.location.origin) return;
    event.preventDefault();
    navigate(`${target.pathname}${target.search}${target.hash}`);
  };

  return <a {...props} href={to} onClick={handleClick} />;
}
