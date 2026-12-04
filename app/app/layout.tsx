import { requireWorkspaceUser } from "@/lib/supabase/workspace-user";
import { activatePaidBrosSellOnboarding } from "@/lib/supabase/entitlement";
import { after } from 'next/server';
import { dispatchOnboardingSafely } from '@/lib/onboarding/dispatch';
import SalesCaseProvider from './sales-case-provider';
import CaseToolFooter from './case-tool-footer';
import CaseLink from './case-link';
import BrandWordmark from '../brand-wordmark';

export default async function WebOSLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { user, supabase } = await requireWorkspaceUser();

  if (await activatePaidBrosSellOnboarding(supabase)) {
    after(dispatchOnboardingSafely);
  }

  return (
    <SalesCaseProvider key={user.id} userId={user.id} navigation={
      <header className="global-app-header">
        <div className="global-app-header-inner">
          <CaseLink className="global-brand" href="/app" aria-label="BROS SELL Home">
            <BrandWordmark className="global-brand-wordmark" />
            <small>Menjelaskan, bukan Memujuk.</small>
          </CaseLink>
          <nav className="global-app-nav" aria-label="BROS SELL">
            <CaseLink className="nav-link" href="/app">Home</CaseLink>
            <CaseLink className="nav-link" href="/app/operator-dashboard">Cases</CaseLink>
            <CaseLink className="nav-link" href="/app/resources">Library</CaseLink>
            <CaseLink className="nav-link" href="/app/hub">Hub</CaseLink>
          </nav>
        </div>
      </header>}>
      <div className="app-shell-content">{children}</div>
      <CaseToolFooter />
    </SalesCaseProvider>
  );
}


