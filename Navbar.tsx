import Link from 'next/link';
import { brand } from '@/lib/config';

type Props = {
  loggedIn?: boolean;
};

export function Navbar({ loggedIn = false }: Props) {
  return (
    <header className="glass nav-shell">
      <div className="container nav-row">
        <Link href="/" className="brand-mark">
          <span className="brand-orb" />
          <div>
            <div className="brand-name">{brand.name}</div>
            <div className="brand-sub">dashboard + bot</div>
          </div>
        </Link>

        <nav className="nav-links">
          <a href="#features">features</a>
          <a href="#why">why it hits</a>
          <a href="#cta">launch</a>
        </nav>

        <div className="nav-actions">
          <a className="button button-ghost" href={brand.supportUrl} target="_blank" rel="noreferrer">
            support
          </a>
          <Link className="button button-primary" href={loggedIn ? '/dashboard' : '/login'}>
            {loggedIn ? 'dashboard' : 'login with discord'}
          </Link>
        </div>
      </div>
    </header>
  );
}