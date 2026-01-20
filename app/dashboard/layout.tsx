/**
 * Dashboard Layout (all /dashboard/* routes)
 *
 * Amaç: Ana sayfadaki premium/modern hissi dashboard'a da taşımak.
 * Tek bir yerden arka plan, container ve spacing standartlaşır.
 */

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dashboardTheme min-h-screen relative overflow-hidden">
      {/* Decorative layer (premium but subtle) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(17,17,17,0.06) 1px, transparent 0)',
          backgroundSize: '26px 26px',
        }}
      />
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </div>
    </div>
  );
}

