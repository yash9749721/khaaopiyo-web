import { Link } from 'react-router-dom';
import { ExternalLink, LogOut, Plus } from 'lucide-react';
import { ADMIN_FILTER_TABS } from '../../constants/catalog';
import { BrandLogo } from '../../components/ui';

export default function AdminHeader({
  activeTab,
  onSelectTab,
  onAddNew,
  onSignOut,
}) {
  return (
    <header className="sticky top-0 z-30 bg-pure-white border-b border-warm-oat-border">
      <div className="max-w-[1440px] w-full mx-auto px-md sm:px-lg py-sm sm:py-md flex flex-wrap items-center justify-between gap-sm sm:gap-md">
        <div className="flex items-center gap-md shrink-0">
          <BrandLogo label="KHAAOPIYO Admin" size="sm" />
          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1 font-body text-label-sm text-cocoa-gray hover:text-espresso-brown"
          >
            <span>View Storefront</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <nav role="tablist" aria-label="Inventory filter" className="order-3 lg:order-2 w-full lg:w-auto flex items-center gap-xs overflow-x-auto pb-1 lg:pb-0">
          {ADMIN_FILTER_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectTab(tab.id)}
                className={`rounded-full px-md py-xs font-body text-label-lg transition-colors duration-state-change ${
                  active
                    ? 'bg-terracotta-orange text-on-primary'
                    : 'bg-ivory-cream border border-warm-oat-border text-espresso-brown hover:border-espresso-brown'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        <div className="order-2 lg:order-3 flex items-center gap-xs sm:gap-sm shrink-0">
          <button
            type="button"
            onClick={onAddNew}
            className="inline-flex items-center justify-center gap-xs rounded-full bg-terracotta-orange hover:bg-terracotta-hover text-on-primary px-lg py-sm font-body text-label-lg transition-colors duration-state-change"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add New Item</span>
          </button>

          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center justify-center gap-xs rounded-full bg-pure-white border border-warm-oat-border hover:border-espresso-brown text-espresso-brown px-md py-sm font-body text-label-lg transition-colors duration-state-change"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  );
}
