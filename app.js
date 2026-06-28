/* ==========================================================================
   BizInsight - Application Logic (React.js)
   ========================================================================== */

const { useState, useEffect, useRef, useMemo } = React;

// ==========================================================================
// 1. Icon Library (Custom SVG Elements)
// ==========================================================================
const Icons = {
    Home: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    Sales: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
    Customers: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    Products: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m21 16-2 3H5l-2-3V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M3 10h18"/><path d="M15 3v7"/><path d="M9 3v7"/></svg>,
    Marketing: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>,
    Reports: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
    Settings: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
    Forecast: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-1.98-2.42 2.5 2.5 0 0 1-1.98-2.42 2.5 2.5 0 0 1-1.98-2.42A2.5 2.5 0 0 1 3.5 10a2.5 2.5 0 0 1 2-2V4.5A2.5 2.5 0 0 1 8 2h1.5z"/><path d="M12 12h10"/><path d="m19 9 3 3-3 3"/><circle cx="18" cy="12" r="1"/></svg>,
    Bell: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
    Search: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    Sun: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>,
    Moon: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>,
    Download: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
    User: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    Shield: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    Check: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="20 6 9 17 4 12"/></svg>,
    Alert: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
    Cross: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    ChevronDown: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="6 9 12 15 18 9"/></svg>,
    TrendingUp: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
    TrendingDown: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>,
    Refresh: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>,
    Filter: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
};

// ==========================================================================
// 2. ChartJS Component wrapper
// ==========================================================================
const AnalyticsChart = ({ id, type, data, options, height = 280 }) => {
    const chartRef = useRef(null);

    useEffect(() => {
        const ctx = document.getElementById(id);
        if (!ctx) return;

        // Destroy existing chart with the same canvas context to prevent drawing conflicts
        const existingChart = Chart.getChart(ctx);
        if (existingChart) {
            existingChart.destroy();
        }

        chartRef.current = new Chart(ctx, {
            type,
            data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            font: { family: 'Inter', size: 12 }
                        }
                    }
                },
                ...options
            }
        });

        return () => {
            if (chartRef.current) {
                chartRef.current.destroy();
                chartRef.current = null;
            }
        };
    }, [id, type, data, options]);

    return (
        <div style={{ height: `${height}px`, position: 'relative', width: '100%' }}>
            <canvas id={id}></canvas>
        </div>
    );
};

// ==========================================================================
// 3. Mock Data Core Setup
// ==========================================================================
const mockKPIs = {
    revenue: { val: 1245800, growth: 14.2, up: true },
    sales: { val: 24850, growth: 8.4, up: true },
    customers: { val: 14230, growth: 12.8, up: true },
    profit: { val: 382400, growth: -2.3, up: false }
};

const initialActivities = [
    { id: 1, text: "Enterprise License purchased by Vertex Corp", amount: 45000, type: "revenue", time: "5 mins ago", tag: "success" },
    { id: 2, text: "Database backup completed successfully", amount: null, type: "system", time: "1 hr ago", tag: "info" },
    { id: 3, text: "Facebook Campaign Q2 conversion rate reached 4.8%", amount: null, type: "marketing", time: "3 hrs ago", tag: "success" },
    { id: 4, text: "Inventory alert: Standard SaaS Router (Low Stock)", amount: null, type: "inventory", time: "5 hrs ago", tag: "warning" },
    { id: 5, text: "Customer Churn Alert: BetaSystems subscription paused", amount: 1200, type: "churn", time: "1 day ago", tag: "danger" }
];

const mockProducts = [
    { id: "P-101", name: "BizInsight Enterprise SaaS Suite", category: "SaaS License", sales: 1240, revenue: 620000, stock: "Unlimited", status: "In Stock" },
    { id: "P-102", name: "Custom Business Analytics Setup", category: "Custom Consulting", sales: 142, revenue: 284000, stock: "Services", status: "In Stock" },
    { id: "P-103", name: "REST API Developer Hub Credits", category: "API Calls", sales: 850, revenue: 170000, stock: "Unlimited", status: "In Stock" },
    { id: "P-104", name: "Premium SLA Support Maintenance", category: "Maintenance Contracts", sales: 410, revenue: 123000, stock: "Unlimited", status: "In Stock" },
    { id: "P-105", name: "On-Premises Database Connector", category: "Add-on Module", sales: 98, revenue: 49000, stock: 12, status: "Low Stock" },
    { id: "P-106", name: "Offline Data Mirroring Gateway", category: "Hardware Module", sales: 15, revenue: 7500, stock: 2, status: "Critical Stock" }
];

const mockMarketingCampaigns = [
    { name: "Google Search Ads Q2", leads: 4800, conversions: 520, cost: 8500, revenue: 31200 },
    { name: "Facebook Retargeting Drive", leads: 6200, conversions: 440, cost: 7200, revenue: 26400 },
    { name: "SaaS Analytics E-book Mailer", leads: 2200, conversions: 180, cost: 1200, revenue: 10800 },
    { name: "Organic SEO Expansion Hub", leads: 15400, conversions: 1100, cost: 4500, revenue: 66000 },
    { name: "Tech Podcast Sponsorship", leads: 1100, conversions: 45, cost: 5000, revenue: 2700 }
];

// Helper to Format Large Currency Fields
const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
const formatNumber = (val) => new Intl.NumberFormat('en-US').format(val);

// ==========================================================================
// 4. Main App Root Wrapper
// ==========================================================================
function BizInsightApp() {
    const [theme, setTheme] = useState("dark");
    const [currentPage, setCurrentPage] = useState("home");
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [role, setRole] = useState("admin"); // admin, manager, analyst
    const [liveUpdates, setLiveUpdates] = useState(true);
    const [notifications, setNotifications] = useState([
        { id: 1, title: "Large Purchase", desc: "Vertex Corp purchased enterprise pack ($45k)", time: "5m ago", type: "success", unread: true },
        { id: 2, title: "Stock Warning", desc: "Gateway mirror stock is critically low (2 units)", time: "5h ago", type: "warning", unread: true },
        { id: 3, title: "Churn Notice", desc: "BetaSystems suspended subscription", time: "1d ago", type: "danger", unread: false }
    ]);
    const [showNotifications, setShowNotifications] = useState(false);
    const [toasts, setToasts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [kpiData, setKpiData] = useState(mockKPIs);
    const [activities, setActivities] = useState(initialActivities);

    // Initial Loading Animation Simulation
    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 100);
        return () => clearTimeout(timer);
    }, []);

    // Set Theme DOM Attribute
    useEffect(() => {
        document.body.setAttribute('data-theme', theme);
    }, [theme]);

    // Live Data Updates Simulation
    useEffect(() => {
        if (!liveUpdates) return;

        const interval = setInterval(() => {
            // Randomly update KPI parameters
            setKpiData(prev => {
                const rChange = (Math.random() - 0.45) * 5000;
                const sChange = Math.random() > 0.6 ? 1 : 0;
                const cChange = Math.random() > 0.8 ? 1 : 0;
                
                return {
                    revenue: { ...prev.revenue, val: Math.round(prev.revenue.val + rChange) },
                    sales: { ...prev.sales, val: prev.sales.val + sChange },
                    customers: { ...prev.customers, val: prev.customers.val + cChange },
                    profit: { ...prev.profit, val: Math.round(prev.profit.val + (rChange * 0.35)) }
                };
            });

            // Randomly generate activity events
            if (Math.random() > 0.85) {
                const clients = ["ApexData", "CloudNet", "MatrixGroup", "CoreCorp", "Synapse"];
                const selectClient = clients[Math.floor(Math.random() * clients.length)];
                const val = Math.floor(Math.random() * 8000) + 1000;
                const newAct = {
                    id: Date.now(),
                    text: `API License purchased by ${selectClient}`,
                    amount: val,
                    type: "revenue",
                    time: "Just now",
                    tag: "success"
                };

                setActivities(prev => [newAct, ...prev.slice(0, 4)]);
                
                // Trigger Toast Alert
                addToast(`New sale completed: ${selectClient} - ${formatCurrency(val)}`, "success");
                
                // Add to Notification Queue
                setNotifications(prev => [
                    { id: Date.now(), title: "Live Sale", desc: `${selectClient} completed checkout of ${formatCurrency(val)}`, time: "Just now", type: "success", unread: true },
                    ...prev
                ]);
            }
        }, 4000);

        return () => clearInterval(interval);
    }, [liveUpdates]);

    // Toast Manager Helpers
    const addToast = (message, type = "info") => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, 4000);
    };

    // Mark all notifications read
    const markAllNotificationsRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
        addToast("All notifications marked as read", "info");
    };

    // Toggle theme handler
    const toggleTheme = () => {
        setTheme(prev => prev === "dark" ? "light" : "dark");
        addToast(`Switched to ${theme === "dark" ? "Light" : "Dark"} Mode`, "info");
    };

    // Theme Config hook mapping to colors
    const chartThemeConfig = useMemo(() => {
        const isDark = theme === 'dark';
        return {
            textColor: isDark ? '#94a3b8' : '#64748b',
            gridColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(15, 23, 42, 0.05)',
            borderColor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.08)',
            accentColor: isDark ? '#38bdf8' : '#2563eb',
            accentGlow: isDark ? 'rgba(56, 189, 248, 0.2)' : 'rgba(37, 99, 235, 0.2)'
        };
    }, [theme]);

    return (
        <React.Fragment>
            {loading && (
                <div className="loader-wrapper">
                    <div className="loader-spinner"></div>
                    <div className="loader-logo">BizInsight</div>
                </div>
            )}
            
            <div className="app-container">
                {/* Responsive Sidebar */}
                <Sidebar 
                    collapsed={sidebarCollapsed} 
                    setCollapsed={setSidebarCollapsed}
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    mobileOpen={mobileMenuOpen}
                    setMobileOpen={setMobileMenuOpen}
                    role={role}
                />

                {/* Main Dashboard Window */}
                <div className={`main-content ${sidebarCollapsed ? 'collapsed' : ''}`}>
                    <Navbar 
                        theme={theme}
                        toggleTheme={toggleTheme}
                        setSidebarCollapsed={setSidebarCollapsed}
                        sidebarCollapsed={sidebarCollapsed}
                        mobileOpen={mobileMenuOpen}
                        setMobileOpen={setMobileMenuOpen}
                        currentPage={currentPage}
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                        role={role}
                        setRole={setRole}
                        liveUpdates={liveUpdates}
                        setLiveUpdates={setLiveUpdates}
                        notifications={notifications}
                        showNotifications={showNotifications}
                        setShowNotifications={setShowNotifications}
                        markAllRead={markAllNotificationsRead}
                        addToast={addToast}
                    />

                    {/* View Switching Router Router */}
                    <main className="page-container">
                        <Breadcrumbs currentPage={currentPage} />
                        
                        {currentPage === "home" && (
                            <DashboardHome 
                                kpis={kpiData}
                                activities={activities}
                                chartConfig={chartThemeConfig}
                            />
                        )}
                        
                        {currentPage === "sales" && (
                            <SalesAnalytics 
                                kpis={kpiData}
                                chartConfig={chartThemeConfig}
                                role={role}
                                addToast={addToast}
                            />
                        )}

                        {currentPage === "customers" && (
                            <CustomerAnalytics 
                                chartConfig={chartThemeConfig}
                            />
                        )}

                        {currentPage === "products" && (
                            <ProductAnalytics 
                                initialProducts={mockProducts}
                                chartConfig={chartThemeConfig}
                                role={role}
                                addToast={addToast}
                            />
                        )}

                        {currentPage === "marketing" && (
                            <MarketingAnalytics 
                                campaigns={mockMarketingCampaigns}
                                chartConfig={chartThemeConfig}
                            />
                        )}

                        {currentPage === "reports" && (
                            <ReportsCenter 
                                products={mockProducts}
                                kpis={kpiData}
                                role={role}
                                addToast={addToast}
                            />
                        )}

                        {currentPage === "settings" && (
                            <Settings 
                                theme={theme}
                                toggleTheme={toggleTheme}
                                liveUpdates={liveUpdates}
                                setLiveUpdates={setLiveUpdates}
                                role={role}
                                setRole={setRole}
                                addToast={addToast}
                            />
                        )}
                    </main>
                </div>
            </div>

            {/* Global Dynamic Toast System */}
            <div className="toast-container">
                {toasts.map(t => (
                    <div key={t.id} className={`toast glass-panel ${t.type}`}>
                        <div className="toast-icon">
                            {t.type === 'success' && <Icons.Check style={{ color: 'var(--success)' }} />}
                            {t.type === 'warning' && <Icons.Alert style={{ color: 'var(--warning)' }} />}
                            {t.type === 'danger' && <Icons.Alert style={{ color: 'var(--danger)' }} />}
                            {t.type === 'info' && <Icons.Search style={{ color: 'var(--info)' }} />}
                        </div>
                        <div className="toast-content">{t.message}</div>
                        <button className="toast-close" onClick={() => setToasts(prev => prev.filter(x => x.id !== t.id))}>&times;</button>
                    </div>
                ))}
            </div>
        </React.Fragment>
    );
}

// ==========================================================================
// 5. Navigation Components (Sidebar & Navbar)
// ==========================================================================
function Sidebar({ collapsed, setCollapsed, currentPage, setCurrentPage, mobileOpen, setMobileOpen, role }) {
    const links = [
        { id: "home", label: "Dashboard Home", icon: <Icons.Home /> },
        { id: "sales", label: "Sales Analytics", icon: <Icons.Sales /> },
        { id: "customers", label: "Customer Analytics", icon: <Icons.Customers /> },
        { id: "products", label: "Product Analytics", icon: <Icons.Products /> },
        { id: "marketing", label: "Marketing Analytics", icon: <Icons.Marketing /> },
        { id: "reports", label: "Reports Center", icon: <Icons.Reports /> },
        { id: "settings", label: "Settings Portal", icon: <Icons.Settings /> }
    ];

    const handleNavClick = (id) => {
        setCurrentPage(id);
        setMobileOpen(false);
    };

    return (
        <aside className={`sidebar glass-panel ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
            <div className="sidebar-brand">
                <div className="sidebar-brand-logo">BI</div>
                <div className="sidebar-brand-name">BizInsight</div>
            </div>
            
            <nav className="sidebar-nav">
                {links.map(l => (
                    <div 
                        key={l.id} 
                        className={`sidebar-link ${currentPage === l.id ? 'active' : ''}`}
                        onClick={() => handleNavClick(l.id)}
                    >
                        {l.icon}
                        <span>{l.label}</span>
                    </div>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="sidebar-footer-avatar">U</div>
                <div className="sidebar-footer-info">
                    <div className="sidebar-footer-name">Alexander Wright</div>
                    <div className="sidebar-footer-role" style={{ textTransform: 'capitalize' }}>
                        {role} Mode
                    </div>
                </div>
            </div>
        </aside>
    );
}

function Navbar({ 
    theme, toggleTheme, setSidebarCollapsed, sidebarCollapsed, mobileOpen, setMobileOpen,
    currentPage, searchQuery, setSearchQuery, role, setRole, liveUpdates, setLiveUpdates,
    notifications, showNotifications, setShowNotifications, markAllRead, addToast 
}) {
    const unreadCount = notifications.filter(n => n.unread).length;
    const notificationRef = useRef(null);

    // Close notifications click-outside listener
    useEffect(() => {
        function handleClickOutside(event) {
            if (notificationRef.current && !notificationRef.current.contains(event.target)) {
                setShowNotifications(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const pageTitles = {
        home: "Dashboard Overview",
        sales: "Sales Analytics Platform",
        customers: "Customer Dynamics",
        products: "Product & Inventory",
        marketing: "Marketing Campaign ROI",
        reports: "Reporting Operations",
        settings: "Global Preferences"
    };

    return (
        <header className="navbar glass-panel">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {/* Desktop Toggle Button */}
                <button className="sidebar-toggle-btn" onClick={() => setSidebarCollapsed(!sidebarCollapsed)}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="9" y1="3" x2="9" y2="21"/></svg>
                </button>
                
                {/* Mobile Menu Hamburger */}
                <button 
                    className="sidebar-toggle-btn" 
                    style={{ display: 'none' }}
                    onClick={() => setMobileOpen(!mobileOpen)}
                    id="mobile-nav-toggle"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
                </button>

                <h2 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)' }}>
                    {pageTitles[currentPage] || "BI Suite"}
                </h2>
            </div>

            {/* Global Actions Panel */}
            <div className="user-actions">
                {/* Live Data Connection Dot */}
                <div className="realtime-indicator">
                    <span className={`realtime-dot ${liveUpdates ? 'active' : 'inactive'}`}></span>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{liveUpdates ? 'LIVE DATA' : 'PAUSED'}</span>
                </div>

                {/* Role Switcher */}
                <select 
                    value={role} 
                    onChange={(e) => {
                        setRole(e.target.value);
                        addToast(`Switched authorization to ${e.target.value.toUpperCase()}`, "info");
                    }} 
                    className="role-badge-selector"
                    title="Simulate enterprise user privilege levels"
                >
                    <option value="admin">Role: Admin</option>
                    <option value="manager">Role: Manager</option>
                    <option value="analyst">Role: Analyst</option>
                </select>

                {/* Theme Toggle Button */}
                <div className="theme-toggle" onClick={toggleTheme}>
                    {theme === "dark" ? <Icons.Sun /> : <Icons.Moon />}
                    <span className="theme-toggle-label">{theme === "dark" ? "Light" : "Dark"}</span>
                </div>

                {/* Notifications Center */}
                <div className="notification-bell-container" ref={notificationRef}>
                    <button className="btn-icon" onClick={() => setShowNotifications(!showNotifications)}>
                        <Icons.Bell />
                        {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
                    </button>

                    {showNotifications && (
                        <div className="notification-dropdown glass-panel">
                            <div className="notification-header">
                                <h4 style={{ fontSize: '0.9rem' }}>Business Alerts</h4>
                                <button 
                                    style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }}
                                    onClick={markAllRead}
                                >
                                    Clear Unread
                                </button>
                            </div>
                            <div className="notification-list scrollable">
                                {notifications.length === 0 ? (
                                    <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                        No recent alerts
                                    </div>
                                ) : (
                                    notifications.map(n => (
                                        <div key={n.id} className={`notification-item ${n.unread ? 'unread' : ''}`}>
                                            <div className="notification-item-icon" style={{
                                                background: n.type === 'success' ? 'var(--success)' : 
                                                            n.type === 'warning' ? 'var(--warning)' : 'var(--danger)'
                                            }}>
                                                {n.type === 'success' ? '✓' : n.type === 'warning' ? '!' : '⚠'}
                                            </div>
                                            <div className="notification-item-content">
                                                <div className="notification-item-title">{n.title}</div>
                                                <div className="notification-item-desc">{n.desc}</div>
                                                <div className="notification-item-time">{n.time}</div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            
            {/* CSS helper to trigger mobile hamburger responsive layouts */}
            <style dangerouslySetInnerHTML={{__html: `
                @media (max-width: 992px) {
                    #mobile-nav-toggle { display: flex !important; }
                }
            `}} />
        </header>
    );
}

function Breadcrumbs({ currentPage }) {
    const paths = {
        home: ["BizInsight", "Home", "Overview"],
        sales: ["BizInsight", "Core Sales", "Performance Analysis"],
        customers: ["BizInsight", "CRM Suite", "Retention Metrics"],
        products: ["BizInsight", "Supply Chain", "Product Inventory"],
        marketing: ["BizInsight", "Growth Desk", "Campaign Performance"],
        reports: ["BizInsight", "Document Center", "Report Exports"],
        settings: ["BizInsight", "System Admin", "Settings Panel"]
    };

    const currentPath = paths[currentPage] || ["BizInsight", "Dashboard"];

    return (
        <div className="breadcrumbs">
            {currentPath.map((p, idx) => (
                <div key={p} className="breadcrumbs-item">
                    {idx > 0 && <span style={{ opacity: 0.5 }}>/</span>}
                    <span className={idx === currentPath.length - 1 ? 'active' : ''}>{p}</span>
                </div>
            ))}
        </div>
    );
}

// ==========================================================================
// 6. Page 1: Dashboard Home View
// ==========================================================================
function DashboardHome({ kpis, activities, chartConfig }) {
    
    // Core Chart Setup - Line Chart
    const lineChartData = {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [
            {
                label: "Revenue Growth ($)",
                data: [72000, 85000, 94000, 110000, 125000, 142000],
                borderColor: chartConfig.accentColor,
                backgroundColor: chartConfig.accentGlow,
                borderWidth: 3,
                fill: true,
                tension: 0.4
            },
            {
                label: "Operational Spend ($)",
                data: [42000, 48000, 52000, 56000, 61000, 68000],
                borderColor: '#e11d48',
                backgroundColor: 'rgba(225, 29, 72, 0.05)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }
        ]
    };

    const lineChartOptions = {
        scales: {
            y: {
                grid: { color: chartConfig.gridColor },
                ticks: { color: chartConfig.textColor }
            },
            x: {
                grid: { display: false },
                ticks: { color: chartConfig.textColor }
            }
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* KPI Cards Header */}
            <div className="kpi-grid">
                <div className="glass-panel glass-panel-hover kpi-card">
                    <div className="kpi-card-header">
                        <span className="kpi-card-title">Gross Revenue</span>
                        <div className="kpi-card-icon" style={{ background: 'var(--accent-light)', color: 'var(--accent)' }}>
                            <Icons.Sales />
                        </div>
                    </div>
                    <div className="kpi-card-value">{formatCurrency(kpis.revenue.val)}</div>
                    <div className="kpi-card-trend up">
                        <Icons.TrendingUp className="kpi-card-trend-icon" />
                        <span>+{kpis.revenue.growth}%</span>
                        <span className="kpi-card-label">vs last month</span>
                    </div>
                </div>

                <div className="glass-panel glass-panel-hover kpi-card">
                    <div className="kpi-card-header">
                        <span className="kpi-card-title">Sales Count</span>
                        <div className="kpi-card-icon" style={{ background: 'var(--success-light)', color: 'var(--success)' }}>
                            <Icons.Products />
                        </div>
                    </div>
                    <div className="kpi-card-value">{formatNumber(kpis.sales.val)}</div>
                    <div className="kpi-card-trend up">
                        <Icons.TrendingUp className="kpi-card-trend-icon" />
                        <span>+{kpis.sales.growth}%</span>
                        <span className="kpi-card-label">vs last month</span>
                    </div>
                </div>

                <div className="glass-panel glass-panel-hover kpi-card">
                    <div className="kpi-card-header">
                        <span className="kpi-card-title">Total Customers</span>
                        <div className="kpi-card-icon" style={{ background: 'var(--info-light)', color: 'var(--info)' }}>
                            <Icons.Customers />
                        </div>
                    </div>
                    <div className="kpi-card-value">{formatNumber(kpis.customers.val)}</div>
                    <div className="kpi-card-trend up">
                        <Icons.TrendingUp className="kpi-card-trend-icon" />
                        <span>+{kpis.customers.growth}%</span>
                        <span className="kpi-card-label">vs last month</span>
                    </div>
                </div>

                <div className="glass-panel glass-panel-hover kpi-card">
                    <div className="kpi-card-header">
                        <span className="kpi-card-title">Net Profit</span>
                        <div className="kpi-card-icon" style={{ background: 'var(--warning-light)', color: 'var(--warning)' }}>
                            <Icons.Home />
                        </div>
                    </div>
                    <div className="kpi-card-value">{formatCurrency(kpis.profit.val)}</div>
                    <div className="kpi-card-trend down">
                        <Icons.TrendingDown className="kpi-card-trend-icon" />
                        <span>{kpis.profit.growth}%</span>
                        <span className="kpi-card-label">vs last month</span>
                    </div>
                </div>
            </div>

            {/* Graphs Grid */}
            <div className="chart-grid">
                <div className="glass-panel chart-card">
                    <div className="chart-card-header">
                        <h3 className="chart-card-title">Revenue Dynamics & Spend Ratio</h3>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Financial Year 2026</span>
                    </div>
                    <div className="chart-canvas-container">
                        <AnalyticsChart id="revenueDynamicsChart" type="line" data={lineChartData} options={lineChartOptions} />
                    </div>
                </div>

                <div className="glass-panel chart-card" style={{ display: 'flex', flexDirection: 'column' }}>
                    <div className="chart-card-header">
                        <h3 className="chart-card-title">Performance Summary</h3>
                        <span className="badge badge-success">Target Achieved</span>
                    </div>
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.25rem', justifyContent: 'center' }}>
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.5rem', fontWeight: 600 }}>
                                <span>Sales Goal Progress</span>
                                <span>78%</span>
                            </div>
                            <div className="progress-container">
                                <div className="progress-bar" style={{ width: '78%', background: 'var(--accent)' }}></div>
                            </div>
                        </div>

                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.5rem', fontWeight: 600 }}>
                                <span>Customer Retention Rate</span>
                                <span>92.4%</span>
                            </div>
                            <div className="progress-container">
                                <div className="progress-bar" style={{ width: '92.4%', background: 'var(--success)' }}></div>
                            </div>
                        </div>

                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.5rem', fontWeight: 600 }}>
                                <span>Marketing Conversion Target</span>
                                <span>65%</span>
                            </div>
                            <div className="progress-container">
                                <div className="progress-bar" style={{ width: '65%', background: 'var(--warning)' }}></div>
                            </div>
                        </div>

                        <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'var(--accent-light)', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                            <Icons.Alert style={{ color: 'var(--accent)', minWidth: '20px' }} />
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                Business is currently pacing <strong>12% ahead</strong> of the Q2 target. High conversion in organic channels driving growth.
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Activities Section */}
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Live Activity Stream</h3>
                <div className="table-container">
                    <table className="custom-table">
                        <thead>
                            <tr>
                                <th>Activity Type</th>
                                <th>Details</th>
                                <th>Value Impact</th>
                                <th>Timestamp</th>
                                <th>Alert Tag</th>
                            </tr>
                        </thead>
                        <tbody>
                            {activities.map(act => (
                                <tr key={act.id}>
                                    <td style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textTransform: 'capitalize', fontWeight: 600 }}>
                                        {act.type === 'revenue' && <Icons.Sales style={{ width: 16, height: 16, color: 'var(--success)' }} />}
                                        {act.type === 'system' && <Icons.Home style={{ width: 16, height: 16, color: 'var(--info)' }} />}
                                        {act.type === 'marketing' && <Icons.Marketing style={{ width: 16, height: 16, color: 'var(--accent)' }} />}
                                        {act.type === 'inventory' && <Icons.Products style={{ width: 16, height: 16, color: 'var(--warning)' }} />}
                                        {act.type === 'churn' && <Icons.Cross style={{ width: 16, height: 16, color: 'var(--danger)' }} />}
                                        {act.type}
                                    </td>
                                    <td>{act.text}</td>
                                    <td style={{ fontWeight: 600, color: act.amount ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                                        {act.amount ? formatCurrency(act.amount) : 'N/A'}
                                    </td>
                                    <td>{act.time}</td>
                                    <td>
                                        <span className={`badge badge-${act.tag}`}>{act.tag}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

// ==========================================================================
// 7. Page 2: Sales Analytics View (with AI Forecasting Integration)
// ==========================================================================
function SalesAnalytics({ kpis, chartConfig, role, addToast }) {
    const [salesInterval, setSalesInterval] = useState("monthly"); // daily, weekly, monthly, yearly
    
    // AI Forecast Variables State
    const [marketingSpendFactor, setMarketingSpendFactor] = useState(1.0);
    const [customerAcquisitionRate, setCustomerAcquisitionRate] = useState(0.15);
    const [economicIndex, setEconomicIndex] = useState(1.0);

    // Sales Interval Charts Configuration
    const intervalsData = {
        daily: {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            revenue: [4500, 5200, 4800, 6100, 7500, 8900, 8100],
            target: [5000, 5000, 5000, 5000, 6000, 7000, 7000]
        },
        weekly: {
            labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
            revenue: [32000, 38000, 41000, 48000],
            target: [35000, 35000, 35000, 40000]
        },
        monthly: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
            revenue: [142000, 154000, 168000, 189000, 204000, 218000],
            target: [140000, 150000, 160000, 180000, 195000, 210000]
        },
        yearly: {
            labels: ["2022", "2023", "2024", "2025"],
            revenue: [820000, 1140000, 1480000, 1940000],
            target: [800000, 1000000, 1300000, 1700000]
        }
    };

    const activeDataset = intervalsData[salesInterval] || intervalsData.monthly;

    const salesChartData = {
        labels: activeDataset.labels,
        datasets: [
            {
                type: 'line',
                label: 'Realized Revenue',
                data: activeDataset.revenue,
                borderColor: chartConfig.accentColor,
                backgroundColor: chartConfig.accentGlow,
                borderWidth: 3,
                fill: true,
                tension: 0.3
            },
            {
                type: 'bar',
                label: 'Target Limit',
                data: activeDataset.target,
                backgroundColor: 'rgba(148, 163, 184, 0.12)',
                borderColor: 'transparent',
                borderWidth: 1
            }
        ]
    };

    const salesChartOptions = {
        scales: {
            y: { grid: { color: chartConfig.gridColor }, ticks: { color: chartConfig.textColor } },
            x: { grid: { display: false }, ticks: { color: chartConfig.textColor } }
        }
    };

    // AI Prediction Model Logic
    const forecastCalculation = useMemo(() => {
        const baseHistoricalRevenue = 218000; // June baseline
        // Forecast math model: Base * Spend factor effect * Acq factor * Economic shift
        const predictedRevenue = baseHistoricalRevenue * Math.pow(marketingSpendFactor, 0.45) * (1 + (customerAcquisitionRate - 0.15)) * economicIndex;
        const netDifference = predictedRevenue - baseHistoricalRevenue;
        const pctDiff = (netDifference / baseHistoricalRevenue) * 100;
        
        return {
            predicted: Math.round(predictedRevenue),
            pct: pctDiff.toFixed(1),
            up: netDifference >= 0
        };
    }, [marketingSpendFactor, customerAcquisitionRate, economicIndex]);

    // AI Prediction chart mapping
    const aiPredictionChartData = {
        labels: ["Mar", "Apr", "May", "Jun", "Jul (Forecast)"],
        datasets: [
            {
                label: "Historical Realized ($)",
                data: [168000, 189000, 204000, 218000, null],
                borderColor: 'rgba(148, 163, 184, 0.5)',
                borderWidth: 2,
                fill: false,
                tension: 0.3
            },
            {
                label: "AI Forecasting Trend ($)",
                data: [null, null, null, 218000, forecastCalculation.predicted],
                borderColor: '#a855f7',
                borderDash: [6, 6],
                backgroundColor: 'rgba(168, 85, 247, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.3
            }
        ]
    };

    const exportCSVData = () => {
        if (role === 'analyst') {
            addToast("Export blocked. Upgrade privilege level to Manager or Admin.", "danger");
            return;
        }

        let csvContent = "data:text/csv;charset=utf-8,";
        csvContent += "Interval,Realized Revenue,Target Limit\n";
        activeDataset.labels.forEach((lbl, idx) => {
            csvContent += `${lbl},${activeDataset.revenue[idx]},${activeDataset.target[idx]}\n`;
        });

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `sales_performance_${salesInterval}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        addToast(`Successfully downloaded Sales Report (${salesInterval.toUpperCase()})`, "success");
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Sales Operations Header Widget */}
            <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div className="theme-toggle" style={{ background: 'var(--accent-light)' }}>
                        <Icons.Sales style={{ color: 'var(--accent)' }} />
                    </div>
                    <div>
                        <h3 style={{ fontSize: '1.1rem' }}>Historical Sales Overview</h3>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Aggregate volume performance indices</span>
                    </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ display: 'flex', gap: '0.35rem', background: 'rgba(15,23,42,0.04)', padding: '0.25rem', borderRadius: 'var(--radius-md)' }}>
                        {["daily", "weekly", "monthly", "yearly"].map(i => (
                            <button 
                                key={i} 
                                className={`btn ${salesInterval === i ? 'btn-primary' : 'btn-secondary'}`}
                                style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                                onClick={() => setSalesInterval(i)}
                            >
                                {i.toUpperCase()}
                            </button>
                        ))}
                    </div>

                    <button className="btn btn-primary" onClick={exportCSVData}>
                        <Icons.Download style={{ width: 16, height: 16 }} />
                        <span>Export CSV</span>
                    </button>
                </div>
            </div>

            {/* Sales Chart */}
            <div className="glass-panel chart-card">
                <div className="chart-card-header">
                    <h3 className="chart-card-title">Realized vs. Target Revenue Tracker</h3>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Comparison graph</span>
                </div>
                <div className="chart-canvas-container">
                    <AnalyticsChart id="mainSalesPerformanceChart" type="line" data={salesChartData} options={salesChartOptions} />
                </div>
            </div>

            {/* AI Projections & Forecaster Section */}
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <div className="ai-forecast-header">
                    <div>
                        <div className="ai-forecast-badge">
                            <Icons.Forecast style={{ width: 14, height: 14 }} />
                            <span>AI FORCASTING ENGINE</span>
                        </div>
                        <h2 style={{ fontSize: '1.4rem', marginTop: '0.5rem', fontFamily: 'var(--font-heading)' }}>
                            Next Month Revenue Forecast
                        </h2>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                            Adjust inputs to recalculate expected revenue based on our gradient predictive model.
                        </p>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Projected Value</div>
                        <div style={{ fontSize: '2.2rem', fontWeight: 800, fontFamily: 'var(--font-heading)', color: '#a855f7' }}>
                            {formatCurrency(forecastCalculation.predicted)}
                        </div>
                        <div style={{ color: forecastCalculation.up ? 'var(--success)' : 'var(--danger)', fontWeight: 600, fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.25rem' }}>
                            {forecastCalculation.up ? <Icons.TrendingUp style={{ width: 16, height: 16 }} /> : <Icons.TrendingDown style={{ width: 16, height: 16 }} />}
                            <span>{forecastCalculation.up ? '+' : ''}{forecastCalculation.pct}%</span>
                            <span style={{ color: 'var(--text-muted)', fontWeight: 400, fontSize: '0.8rem' }}>vs last month</span>
                        </div>
                    </div>
                </div>

                <div className="triple-grid">
                    {/* Interactive Projections Configuration */}
                    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <h4 style={{ fontSize: '1rem', borderBottom: '1px solid var(--border-panel)', paddingBottom: '0.5rem' }}>Regression Parameters</h4>
                        
                        <div className="form-group">
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                                <span className="form-label">Marketing Spend Modifier</span>
                                <span style={{ fontWeight: 700, color: 'var(--accent)' }}>{marketingSpendFactor}x</span>
                            </div>
                            <input 
                                type="range" 
                                min="0.5" 
                                max="3.0" 
                                step="0.1" 
                                value={marketingSpendFactor}
                                onChange={(e) => setMarketingSpendFactor(parseFloat(e.target.value))}
                                style={{ accentColor: 'var(--accent)', cursor: 'pointer' }}
                            />
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Alters advertising output and lead volumes.</span>
                        </div>

                        <div className="form-group">
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                                <span className="form-label">Target Customer Acquisition Rate</span>
                                <span style={{ fontWeight: 700, color: 'var(--success)' }}>{(customerAcquisitionRate * 100).toFixed(0)}%</span>
                            </div>
                            <input 
                                type="range" 
                                min="0.05" 
                                max="0.5" 
                                step="0.01" 
                                value={customerAcquisitionRate}
                                onChange={(e) => setCustomerAcquisitionRate(parseFloat(e.target.value))}
                                style={{ accentColor: 'var(--success)', cursor: 'pointer' }}
                            />
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Proportion of visitors converting to paying subscribers.</span>
                        </div>

                        <div className="form-group">
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                                <span className="form-label">Economic Shift Index</span>
                                <span style={{ fontWeight: 700, color: 'var(--warning)' }}>{economicIndex}x</span>
                            </div>
                            <input 
                                type="range" 
                                min="0.8" 
                                max="1.2" 
                                step="0.05" 
                                value={economicIndex}
                                onChange={(e) => setEconomicIndex(parseFloat(e.target.value))}
                                style={{ accentColor: 'var(--warning)', cursor: 'pointer' }}
                            />
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>External market conditions indicator.</span>
                        </div>
                    </div>

                    {/* Projections Visual Graphic */}
                    <div className="glass-panel" style={{ padding: '1.25rem' }}>
                        <h4 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Regression Projections Trend</h4>
                        <div className="chart-canvas-container" style={{ minHeight: '220px' }}>
                            <AnalyticsChart 
                                id="aiPredictionModelChart" 
                                type="line" 
                                data={aiPredictionChartData} 
                                options={{
                                    scales: {
                                        y: { grid: { color: chartConfig.gridColor }, ticks: { color: chartConfig.textColor } },
                                        x: { grid: { display: false }, ticks: { color: chartConfig.textColor } }
                                    }
                                }} 
                                height={220}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ==========================================================================
// 8. Page 3: Customer Analytics View
// ==========================================================================
function CustomerAnalytics({ chartConfig }) {
    
    const customerGrowthData = {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [{
            label: "Net Active Customers",
            data: [9200, 10100, 11400, 12200, 13100, 14230],
            borderColor: 'rgba(34, 211, 238, 1)',
            backgroundColor: 'rgba(34, 211, 238, 0.05)',
            borderWidth: 3,
            fill: true,
            tension: 0.35
        }]
    };

    const newVsReturningData = {
        labels: ["New Accounts", "Returning Subscriptions"],
        datasets: [{
            data: [35, 65],
            backgroundColor: ['#2563eb', '#10b981'],
            borderWidth: 0
        }]
    };

    const segmentRetentionData = [
        { cohort: "Enterprise Users", rate: 98.2, trend: "Stable" },
        { cohort: "Mid-Market Subscribers", rate: 94.5, trend: "Rising" },
        { cohort: "Pro Tier Individuals", rate: 89.1, trend: "Slight Drop" },
        { cohort: "Free Trial Conversions", rate: 42.6, trend: "Rising" }
    ];

    const customerDistributions = [
        { country: "United States", customers: 6850, ratio: 48, revenue: 620000 },
        { country: "United Kingdom", customers: 2420, ratio: 17, revenue: 198000 },
        { country: "Germany", customers: 1560, ratio: 11, revenue: 122000 },
        { country: "Canada", customers: 1280, ratio: 9, revenue: 95000 },
        { country: "Australia", customers: 1140, ratio: 8, revenue: 84000 },
        { country: "Others", customers: 980, ratio: 7, revenue: 72000 }
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Top Stats Overview */}
            <div className="kpi-grid">
                <div className="glass-panel kpi-card">
                    <div className="kpi-card-header">
                        <span className="kpi-card-title">Acquisition Cost (CAC)</span>
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--success)' }}>Good Performance</span>
                    </div>
                    <div className="kpi-card-value">$85.40</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Pacing 8% lower than budget allocation.</div>
                </div>

                <div className="glass-panel kpi-card">
                    <div className="kpi-card-header">
                        <span className="kpi-card-title">Lifetime Value (LTV)</span>
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent)' }}>Ratio LTV:CAC = 4.2x</span>
                    </div>
                    <div className="kpi-card-value">$358.00</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Estimated retention multiplier: 24 months.</div>
                </div>

                <div className="glass-panel kpi-card">
                    <div className="kpi-card-header">
                        <span className="kpi-card-title">Net Promoter Score (NPS)</span>
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--success)' }}>+2.4 pts YoY</span>
                    </div>
                    <div className="kpi-card-value">74 / 100</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Surveyed active platform clients.</div>
                </div>

                <div className="glass-panel kpi-card">
                    <div className="kpi-card-header">
                        <span className="kpi-card-title">Average Active Session</span>
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent)' }}>High Retention</span>
                    </div>
                    <div className="kpi-card-value">42m 18s</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Daily web app interactions.</div>
                </div>
            </div>

            {/* Growth Dynamics & Composition */}
            <div className="chart-grid">
                <div className="glass-panel chart-card">
                    <div className="chart-card-header">
                        <h3 className="chart-card-title">Customer Growth Index</h3>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Monthly active accounts</span>
                    </div>
                    <div className="chart-canvas-container">
                        <AnalyticsChart 
                            id="customerGrowthChart" 
                            type="line" 
                            data={customerGrowthData} 
                            options={{
                                scales: {
                                    y: { grid: { color: chartConfig.gridColor }, ticks: { color: chartConfig.textColor } },
                                    x: { grid: { display: false }, ticks: { color: chartConfig.textColor } }
                                }
                            }}
                        />
                    </div>
                </div>

                <div className="glass-panel chart-card" style={{ display: 'flex', flexDirection: 'column' }}>
                    <div className="chart-card-header">
                        <h3 className="chart-card-title">Subscription Type Composition</h3>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Share ratio</span>
                    </div>
                    <div style={{ display: 'flex', flex: 1, alignItems: 'center', gap: '2rem' }}>
                        <div style={{ width: '180px', height: '180px', position: 'relative' }}>
                            <canvas id="newVsReturningChart"></canvas>
                            {/* Simple inline rendering hack for ChartJS Doughnut */}
                            <AnalyticsChart 
                                id="newVsReturningChart" 
                                type="doughnut" 
                                data={newVsReturningData} 
                                options={{ cutout: '70%', plugins: { legend: { display: false } } }} 
                                height={180}
                            />
                        </div>
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#2563eb' }}></span>
                                    <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>New Customer Accounts</span>
                                </div>
                                <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>35%</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#10b981' }}></span>
                                    <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Returning Subscribers</span>
                                </div>
                                <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>65%</span>
                            </div>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-panel)', paddingTop: '0.5rem', marginTop: '0.5rem' }}>
                                Returning users constitute 65% of customer traffic, sustaining recurring subscription revenues.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Geographical Distribution & Segment Cohorts */}
            <div className="triple-grid">
                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Global Market Sales Distribution</h3>
                    <div className="table-container">
                        <table className="custom-table">
                            <thead>
                                <tr>
                                    <th>Region / Country</th>
                                    <th>Active Clients</th>
                                    <th>% Revenue Share</th>
                                    <th>Total Yield</th>
                                </tr>
                            </thead>
                            <tbody>
                                {customerDistributions.map(dist => (
                                    <tr key={dist.country}>
                                        <td style={{ fontWeight: 600 }}>{dist.country}</td>
                                        <td>{formatNumber(dist.customers)}</td>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                <div className="progress-container" style={{ width: '80px', height: '6px' }}>
                                                    <div className="progress-bar" style={{ width: `${dist.ratio}%`, background: 'var(--accent)' }}></div>
                                                </div>
                                                <span>{dist.ratio}%</span>
                                            </div>
                                        </td>
                                        <td style={{ fontWeight: 600 }}>{formatCurrency(dist.revenue)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <h3 style={{ fontSize: '1.1rem' }}>Retention Performance</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {segmentRetentionData.map(seg => (
                            <div key={seg.cohort} style={{ borderBottom: '1px solid var(--border-panel)', paddingBottom: '0.75rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.25rem', fontWeight: 600 }}>
                                    <span>{seg.cohort}</span>
                                    <span style={{ color: 'var(--accent)' }}>{seg.rate}%</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                    <span>Cohorts index score</span>
                                    <span className={`badge badge-${seg.trend === 'Rising' ? 'success' : seg.trend === 'Stable' ? 'info' : 'danger'}`}>
                                        {seg.trend}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

// ==========================================================================
// 9. Page 4: Product Analytics View
// ==========================================================================
function ProductAnalytics({ initialProducts, chartConfig, role, addToast }) {
    const [productsList, setProductsList] = useState(initialProducts);
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [stockFilter, setStockFilter] = useState("all");
    const [productSort, setProductSort] = useState("sales-desc");

    // Dynamic product categories distribution
    const categoryTotals = useMemo(() => {
        const counts = {};
        initialProducts.forEach(p => {
            counts[p.category] = (counts[p.category] || 0) + p.revenue;
        });
        return {
            labels: Object.keys(counts),
            datasets: [{
                data: Object.values(counts),
                backgroundColor: ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe', '#dbeafe'],
                borderWidth: 0
            }]
        };
    }, [initialProducts]);

    // Sorting and Filtering Actions
    const processedProducts = useMemo(() => {
        let result = [...productsList];
        
        if (categoryFilter !== 'all') {
            result = result.filter(p => p.category === categoryFilter);
        }
        if (stockFilter !== 'all') {
            result = result.filter(p => p.status.toLowerCase().replace(" ", "") === stockFilter);
        }

        const [field, direction] = productSort.split("-");
        result.sort((a, b) => {
            let valA = a[field];
            let valB = b[field];
            if (field === 'stock') {
                valA = typeof a.stock === 'number' ? a.stock : 999999;
                valB = typeof b.stock === 'number' ? b.stock : 999999;
            }
            if (valA < valB) return direction === 'asc' ? -1 : 1;
            if (valA > valB) return direction === 'asc' ? 1 : -1;
            return 0;
        });

        return result;
    }, [productsList, categoryFilter, stockFilter, productSort]);

    // Restock Simulator Action
    const simulateRestock = (id) => {
        if (role !== 'admin') {
            addToast("Restock action denied. Admin access level required.", "danger");
            return;
        }

        setProductsList(prev => prev.map(p => {
            if (p.id === id) {
                addToast(`Restocked ${p.name} (+50 units)`, "success");
                return { ...p, stock: (typeof p.stock === 'number' ? p.stock + 50 : p.stock), status: "In Stock" };
            }
            return p;
        }));
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Filter and Configuration Section */}
            <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                    <div className="form-group" style={{ minWidth: '160px' }}>
                        <label className="form-label" style={{ fontSize: '0.75rem' }}>Core Category</label>
                        <select className="form-select" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                            <option value="all">All Categories</option>
                            <option value="SaaS License">SaaS License</option>
                            <option value="Custom Consulting">Custom Consulting</option>
                            <option value="API Calls">API Calls</option>
                            <option value="Maintenance Contracts">Maintenance Contracts</option>
                        </select>
                    </div>

                    <div className="form-group" style={{ minWidth: '160px' }}>
                        <label className="form-label" style={{ fontSize: '0.75rem' }}>Inventory Status</label>
                        <select className="form-select" value={stockFilter} onChange={(e) => setStockFilter(e.target.value)}>
                            <option value="all">All Statuses</option>
                            <option value="instock">In Stock</option>
                            <option value="lowstock">Low Stock</option>
                            <option value="criticalstock">Critical Stock</option>
                        </select>
                    </div>

                    <div className="form-group" style={{ minWidth: '160px' }}>
                        <label className="form-label" style={{ fontSize: '0.75rem' }}>Sort Ordering</label>
                        <select className="form-select" value={productSort} onChange={(e) => setProductSort(e.target.value)}>
                            <option value="sales-desc">Sales: High to Low</option>
                            <option value="revenue-desc">Revenue: High to Low</option>
                            <option value="revenue-asc">Revenue: Low to High</option>
                        </select>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', alignSelf: 'flex-end' }}>
                    <button className="btn btn-secondary" onClick={() => { setCategoryFilter('all'); setStockFilter('all'); setProductSort('sales-desc'); }}>
                        Reset Filters
                    </button>
                </div>
            </div>

            {/* Inventory table */}
            <div className="triple-grid">
                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Global Stock Catalog</h3>
                    <div className="table-container" style={{ flex: 1 }}>
                        <table className="custom-table">
                            <thead>
                                <tr>
                                    <th>Product ID</th>
                                    <th>Name</th>
                                    <th>Category</th>
                                    <th>Quantity Sold</th>
                                    <th>Revenue Yield</th>
                                    <th>Stock Level</th>
                                    <th>Operational Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {processedProducts.map(p => (
                                    <tr key={p.id}>
                                        <td style={{ fontFamily: 'monospace', fontWeight: 600 }}>{p.id}</td>
                                        <td style={{ fontWeight: 600 }}>{p.name}</td>
                                        <td>{p.category}</td>
                                        <td>{formatNumber(p.sales)}</td>
                                        <td style={{ fontWeight: 600 }}>{formatCurrency(p.revenue)}</td>
                                        <td>
                                            <span className={`badge ${
                                                p.status === 'In Stock' ? 'badge-success' : 
                                                p.status === 'Low Stock' ? 'badge-warning' : 'badge-danger'
                                            }`}>
                                                {p.stock} ({p.status})
                                            </span>
                                        </td>
                                        <td>
                                            {typeof p.stock === 'number' && (p.status === 'Low Stock' || p.status === 'Critical Stock') ? (
                                                <button 
                                                    className="btn btn-primary" 
                                                    style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem' }}
                                                    onClick={() => simulateRestock(p.id)}
                                                >
                                                    Restock Pack
                                                </button>
                                            ) : (
                                                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>Ok</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Pie Chart composition */}
                <div className="glass-panel chart-card" style={{ display: 'flex', flexDirection: 'column' }}>
                    <div className="chart-card-header">
                        <h3 className="chart-card-title">Revenue Share by Category</h3>
                    </div>
                    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                        <div style={{ width: '220px', height: '220px' }}>
                            <canvas id="productCategoryChart"></canvas>
                            <AnalyticsChart 
                                id="productCategoryChart" 
                                type="pie" 
                                data={categoryTotals} 
                                options={{
                                    plugins: { legend: { display: false } }
                                }} 
                                height={220}
                            />
                        </div>
                    </div>
                    <div style={{ borderTop: '1px solid var(--border-panel)', paddingTop: '0.75rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        {categoryTotals.labels.map((lbl, idx) => (
                            <div key={lbl} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                <span style={{ width: 8, height: 8, borderRadius: '50%', background: categoryTotals.datasets[0].backgroundColor[idx] }}></span>
                                <span>{lbl}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

// ==========================================================================
// 10. Page 5: Marketing Analytics View
// ==========================================================================
function MarketingAnalytics({ campaigns, chartConfig }) {
    
    const marketingStats = useMemo(() => {
        let totalCost = 0;
        let totalRevenue = 0;
        let totalConversions = 0;
        let totalLeads = 0;

        campaigns.forEach(c => {
            totalCost += c.cost;
            totalRevenue += c.revenue;
            totalConversions += c.conversions;
            totalLeads += c.leads;
        });

        const netRoi = ((totalRevenue - totalCost) / totalCost) * 100;
        const avgConversionRate = (totalConversions / totalLeads) * 100;

        return {
            cost: totalCost,
            revenue: totalRevenue,
            roi: netRoi.toFixed(1),
            conversionRate: avgConversionRate.toFixed(2),
            leads: totalLeads
        };
    }, [campaigns]);

    const campaignChartData = {
        labels: campaigns.map(c => c.name),
        datasets: [
            {
                label: 'Campaign Budget Spend ($)',
                data: campaigns.map(c => c.cost),
                backgroundColor: 'rgba(239, 68, 68, 0.65)'
            },
            {
                label: 'Generated Yield ($)',
                data: campaigns.map(c => c.revenue),
                backgroundColor: 'rgba(37, 99, 235, 0.85)'
            }
        ]
    };

    const campaignChartOptions = {
        scales: {
            y: { grid: { color: chartConfig.gridColor }, ticks: { color: chartConfig.textColor } },
            x: { grid: { display: false }, ticks: { color: chartConfig.textColor } }
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Aggregate ROI metrics header */}
            <div className="kpi-grid">
                <div className="glass-panel kpi-card">
                    <div className="kpi-card-header">
                        <span className="kpi-card-title">Total Ad Spend</span>
                    </div>
                    <div className="kpi-card-value">{formatCurrency(marketingStats.cost)}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Aggregate across campaigns.</div>
                </div>

                <div className="glass-panel kpi-card">
                    <div className="kpi-card-header">
                        <span className="kpi-card-title">Pipeline Revenue</span>
                    </div>
                    <div className="kpi-card-value">{formatCurrency(marketingStats.revenue)}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Direct channel source tracking.</div>
                </div>

                <div className="glass-panel kpi-card">
                    <div className="kpi-card-header">
                        <span className="kpi-card-title">Marketing Return (ROI)</span>
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--success)' }}>Highly Profitable</span>
                    </div>
                    <div className="kpi-card-value" style={{ color: 'var(--success)' }}>+{marketingStats.roi}%</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Net return index yield.</div>
                </div>

                <div className="glass-panel kpi-card">
                    <div className="kpi-card-header">
                        <span className="kpi-card-title">Ad Conversion Rate</span>
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent)' }}>Target: 4.5%</span>
                    </div>
                    <div className="kpi-card-value">{marketingStats.conversionRate}%</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Click-to-sign-up index ratio.</div>
                </div>
            </div>

            {/* Campaign Comparison Chart */}
            <div className="triple-grid">
                <div className="glass-panel chart-card">
                    <div className="chart-card-header">
                        <h3 className="chart-card-title">Cost vs. Revenue Performance per Campaign</h3>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Direct tracking</span>
                    </div>
                    <div className="chart-canvas-container">
                        <AnalyticsChart id="campaignRoiChart" type="bar" data={campaignChartData} options={campaignChartOptions} />
                    </div>
                </div>

                {/* Conversion Funnel Details */}
                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>Global Acquisition Funnel</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', flex: 1, justifyContent: 'center' }}>
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                                <span style={{ fontWeight: 600 }}>1. Impressions</span>
                                <span style={{ color: 'var(--text-muted)' }}>840,000 users</span>
                            </div>
                            <div className="progress-container" style={{ height: '10px' }}>
                                <div className="progress-bar" style={{ width: '100%', background: '#60a5fa' }}></div>
                            </div>
                        </div>

                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                                <span style={{ fontWeight: 600 }}>2. Ad Clicks</span>
                                <span style={{ color: 'var(--text-muted)' }}>126,000 (15% CTR)</span>
                            </div>
                            <div className="progress-container" style={{ height: '10px' }}>
                                <div className="progress-bar" style={{ width: '60%', background: '#3b82f6' }}></div>
                            </div>
                        </div>

                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                                <span style={{ fontWeight: 600 }}>3. Lead Sign-ups</span>
                                <span style={{ color: 'var(--text-muted)' }}>{formatNumber(marketingStats.leads)} (24% rate)</span>
                            </div>
                            <div className="progress-container" style={{ height: '10px' }}>
                                <div className="progress-bar" style={{ width: '35%', background: '#1d4ed8' }}></div>
                            </div>
                        </div>

                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                                <span style={{ fontWeight: 600 }}>4. Sales Conversions</span>
                                <span style={{ color: 'var(--text-muted)' }}>2,285 accounts</span>
                            </div>
                            <div className="progress-container" style={{ height: '10px' }}>
                                <div className="progress-bar" style={{ width: '12%', background: 'var(--success)' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Campaign Table Data */}
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Channel Specific Conversion Statistics</h3>
                <div className="table-container">
                    <table className="custom-table">
                        <thead>
                            <tr>
                                <th>Campaign Channel Name</th>
                                <th>Generated Leads</th>
                                <th>Paid Conversions</th>
                                <th>Conversion Rate</th>
                                <th>Capital Cost</th>
                                <th>Yield Yield</th>
                                <th>ROI Return Ratio</th>
                            </tr>
                        </thead>
                        <tbody>
                            {campaigns.map(c => {
                                const rate = ((c.conversions / c.leads) * 100).toFixed(1);
                                const roi = (((c.revenue - c.cost) / c.cost) * 100).toFixed(0);
                                return (
                                    <tr key={c.name}>
                                        <td style={{ fontWeight: 600 }}>{c.name}</td>
                                        <td>{formatNumber(c.leads)}</td>
                                        <td>{formatNumber(c.conversions)}</td>
                                        <td>{rate}%</td>
                                        <td>{formatCurrency(c.cost)}</td>
                                        <td style={{ fontWeight: 600 }}>{formatCurrency(c.revenue)}</td>
                                        <td>
                                            <span className={`badge ${parseInt(roi) >= 100 ? 'badge-success' : parseInt(roi) >= 0 ? 'badge-info' : 'badge-danger'}`}>
                                                {roi >= 0 ? '+' : ''}{roi}%
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

// ==========================================================================
// 11. Page 6: Reports Center View
// ==========================================================================
function ReportsCenter({ products, kpis, role, addToast }) {
    const [reportType, setReportType] = useState("financial"); // financial, product, activity
    const [dateRange, setDateRange] = useState("q2"); // q1, q2, all
    const [exportFormat, setExportFormat] = useState("csv"); // csv, excel, pdf

    // Report filtering setup
    const reportData = useMemo(() => {
        if (reportType === 'financial') {
            return {
                headers: ["Account Sector", "Q1 Value ($)", "Q2 Projection ($)", "Variance (%)"],
                rows: [
                    ["Enterprise SaaS License Fees", "540,000", "620,000", "+14.8%"],
                    ["Professional Support Subscriptions", "110,000", "123,000", "+11.8%"],
                    ["REST API Integration Credits", "154,000", "170,000", "+10.3%"],
                    ["Sales Consultations Fees", "295,000", "284,000", "-3.7%"],
                    ["Hardware connector sales", "8,200", "7,500", "-8.5%"]
                ]
            };
        } else if (reportType === 'product') {
            return {
                headers: ["Product ID", "Catalog Item Name", "Quantity Discharged", "Yield Income ($)", "Stock Status"],
                rows: products.map(p => [p.id, p.name, formatNumber(p.sales), formatCurrency(p.revenue), p.status])
            };
        } else {
            return {
                headers: ["System Event", "Domain Channel", "Total Hits", "Urgency Rating"],
                rows: [
                    ["Core Database Mirror Checkpoint", "Backend Operations", "2,420 operations", "Optimal status"],
                    ["Vertex Corp Subscription Signoff", "Payment Processor", "$45,000 contract", "Verified transaction"],
                    ["API Threshold limit hit - TechGroup", "Gateway Services", "150,000 requests/s", "Caution threshold"],
                    ["Backup Cron job complete", "Database Infrastructure", "1 Mirror file", "Optimal status"],
                    ["Facebook campaign CTR optimization", "Marketing Hub", "4.8% conversions", "A/B group win"]
                ]
            };
        }
    }, [reportType, products]);

    // Simulated Export File Downloads
    const triggerDownload = () => {
        if (role === 'analyst') {
            addToast("CSV / Document export denied. Analyst level authorization inadequate.", "danger");
            return;
        }

        // CSV download execution
        if (exportFormat === 'csv') {
            let csvText = "data:text/csv;charset=utf-8,";
            csvText += reportData.headers.join(",") + "\n";
            reportData.rows.forEach(r => {
                csvText += r.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(",") + "\n";
            });

            const link = document.createElement("a");
            link.href = encodeURI(csvText);
            link.download = `bizinsight_report_${reportType}_${dateRange}.csv`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            addToast(`Successfully downloaded CSV file (${reportType.toUpperCase()})`, "success");
        } 
        
        // Excel download simulation
        else if (exportFormat === 'excel') {
            // Excel XML format simulation to support table layouts in Excel
            let excelData = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">';
            excelData += '<head><!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>Sheet1</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]--></head>';
            excelData += '<body><table>';
            excelData += '<tr>' + reportData.headers.map(h => `<th style="background:#2563eb;color:white;font-weight:bold;">${h}</th>`).join('') + '</tr>';
            reportData.rows.forEach(row => {
                excelData += 'tr' + row.map(cell => `<td>${cell}</td>`).join('') + '</tr>';
            });
            excelData += '</table></body></html>';

            const blob = new Blob([excelData], { type: 'application/vnd.ms-excel' });
            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.download = `bizinsight_report_${reportType}_${dateRange}.xls`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            addToast(`Successfully compiled and downloaded Excel spreadsheet`, "success");
        } 
        
        // PDF Print layout trigger
        else {
            addToast("Generating printable PDF view... press Ctrl+P / print command", "info");
            setTimeout(() => {
                window.print();
            }, 500);
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Report Filters and Operations Panel */}
            <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
                    <div className="form-group" style={{ minWidth: '200px' }}>
                        <label className="form-label">Report Category</label>
                        <select className="form-select" value={reportType} onChange={(e) => setReportType(e.target.value)}>
                            <option value="financial">Financial Balance Sheets</option>
                            <option value="product">Product Performance & Stock</option>
                            <option value="activity">Operational Event Log</option>
                        </select>
                    </div>

                    <div className="form-group" style={{ minWidth: '150px' }}>
                        <label className="form-label">Fiscal Interval</label>
                        <select className="form-select" value={dateRange} onChange={(e) => setDateRange(e.target.value)}>
                            <option value="q1">Q1 (Jan - Mar 2026)</option>
                            <option value="q2">Q2 (Apr - Jun 2026)</option>
                            <option value="all">Whole Fiscal Year</option>
                        </select>
                    </div>

                    <div className="form-group" style={{ minWidth: '150px' }}>
                        <label className="form-label">Target Format</label>
                        <select className="form-select" value={exportFormat} onChange={(e) => setExportFormat(e.target.value)}>
                            <option value="csv">Standard Comma Separated (CSV)</option>
                            <option value="excel">MS Excel Spreadsheet (XLS)</option>
                            <option value="pdf">Print Ready Document (PDF)</option>
                        </select>
                    </div>
                </div>

                <button className="btn btn-primary" onClick={triggerDownload}>
                    <Icons.Download style={{ width: 18, height: 18 }} />
                    <span>Compile and Export</span>
                </button>
            </div>

            {/* Simulated Data Preview Table */}
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                    <div>
                        <h3 style={{ fontSize: '1.1rem' }}>Report Preview Panel</h3>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>BizInsight compiled results preview</span>
                    </div>
                    <span className="badge badge-info" style={{ textTransform: 'uppercase' }}>
                        {dateRange.toUpperCase()} Report
                    </span>
                </div>

                <div className="table-container">
                    <table className="custom-table">
                        <thead>
                            <tr>
                                {reportData.headers.map(h => (
                                    <th key={h}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {reportData.rows.map((row, idx) => (
                                <tr key={idx}>
                                    {row.map((cell, cidx) => (
                                        <td key={cidx} style={cidx === 0 ? { fontWeight: 600 } : {}}>{cell}</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {role === 'analyst' && (
                    <div style={{ marginTop: '1rem', padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'var(--danger-light)', border: '1px dashed var(--danger)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Icons.Alert style={{ color: 'var(--danger)', minWidth: '18px' }} />
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                            <strong>Privilege warning:</strong> You are currently viewing reports as an Analyst. In accordance with compliance standards, database download exports are restricted. Contact a system administrator to request privilege escalation.
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
}

// ==========================================================================
// 12. Page 7: Settings Customizer View
// ==========================================================================
function Settings({ theme, toggleTheme, liveUpdates, setLiveUpdates, role, setRole, addToast }) {
    
    // User profile forms states
    const [profileName, setProfileName] = useState("Alexander Wright");
    const [profileEmail, setProfileEmail] = useState("alex.wright@bizinsight.io");
    const [companyName, setCompanyName] = useState("BizInsight SaaS Group");
    
    // Notifications parameters states
    const [notifyEmail, setNotifyEmail] = useState(true);
    const [notifySlack, setNotifySlack] = useState(false);
    const [notifyPush, setNotifyPush] = useState(true);

    // Security simulations states
    const [twoFactor, setTwoFactor] = useState(true);
    const [passMinLength, setPassMinLength] = useState(12);

    const handleSaveProfile = (e) => {
        e.preventDefault();
        addToast("Profile parameters updated successfully", "success");
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            <div className="settings-form">
                {/* Profile configurations card */}
                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-panel)', paddingBottom: '0.5rem' }}>
                        Profile Parameters
                    </h3>
                    <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div className="form-group">
                            <label className="form-label">User Display Name</label>
                            <input type="text" className="form-input" value={profileName} onChange={(e) => setProfileName(e.target.value)} required />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Registered E-mail Address</label>
                            <input type="email" className="form-input" value={profileEmail} onChange={(e) => setProfileEmail(e.target.value)} required />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Associated Enterprise Corp</label>
                            <input type="text" className="form-input" value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem', alignSelf: 'flex-start' }}>
                            Update Profile Details
                        </button>
                    </form>
                </div>

                {/* Dashboard preference and theme controls */}
                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <h3 style={{ fontSize: '1.1rem', borderBottom: '1px solid var(--border-panel)', paddingBottom: '0.5rem' }}>
                        Platform Theme & Data Feeds
                    </h3>
                    
                    <div className="toggle-switch-container">
                        <div>
                            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>High-Contrast Dark Theme</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Switch between Light and Dark interface templates</div>
                        </div>
                        <label className="theme-toggle" onClick={toggleTheme}>
                            {theme === "dark" ? <Icons.Sun /> : <Icons.Moon />}
                            <span className="theme-toggle-label">{theme === "dark" ? "Light" : "Dark"}</span>
                        </label>
                    </div>

                    <div className="toggle-switch-container">
                        <div>
                            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Real-time Feed Connection</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Allows socket polling for simulated transaction updates</div>
                        </div>
                        <label className="toggle-switch">
                            <input type="checkbox" checked={liveUpdates} onChange={(e) => {
                                setLiveUpdates(e.target.checked);
                                addToast(e.target.checked ? "Live updates stream connected" : "Live updates connection suspended", "info");
                            }} />
                            <span className="toggle-slider"></span>
                        </label>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Simulation Privilege Role Mode</label>
                        <select className="form-select" value={role} onChange={(e) => {
                            setRole(e.target.value);
                            addToast(`Assigned simulation role mode to ${e.target.value.toUpperCase()}`, "success");
                        }}>
                            <option value="admin">System Administrator (Full access, bypass logs)</option>
                            <option value="manager">Billing Manager (Read/Write, download sheets)</option>
                            <option value="analyst">Analyst (Read-only, export restrictions applied)</option>
                        </select>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Switch roles to test restrictions, alerts, and access filters.</span>
                    </div>
                </div>

                {/* Notifications and delivery settings */}
                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-panel)', paddingBottom: '0.5rem' }}>
                        Delivery Channels
                    </h3>
                    
                    <div className="toggle-switch-container">
                        <div>
                            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Email Digest Deliveries</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Send summarized transaction updates weekly</div>
                        </div>
                        <label className="toggle-switch">
                            <input type="checkbox" checked={notifyEmail} onChange={(e) => setNotifyEmail(e.target.checked)} />
                            <span className="toggle-slider"></span>
                        </label>
                    </div>

                    <div className="toggle-switch-container">
                        <div>
                            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Enterprise Slack Hook</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Push warnings and stock alerts directly to channel</div>
                        </div>
                        <label className="toggle-switch">
                            <input type="checkbox" checked={notifySlack} onChange={(e) => setNotifySlack(e.target.checked)} />
                            <span className="toggle-slider"></span>
                        </label>
                    </div>

                    <div className="toggle-switch-container">
                        <div>
                            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Desktop Push Alerts</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Display system notifications inside local browser toast</div>
                        </div>
                        <label className="toggle-switch">
                            <input type="checkbox" checked={notifyPush} onChange={(e) => setNotifyPush(e.target.checked)} />
                            <span className="toggle-slider"></span>
                        </label>
                    </div>
                </div>

                {/* Platform Security controls */}
                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <h3 style={{ fontSize: '1.1rem', borderBottom: '1px solid var(--border-panel)', paddingBottom: '0.5rem' }}>
                        Security Policy Controls
                    </h3>
                    
                    <div className="toggle-switch-container">
                        <div>
                            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Two-Factor Authorization (2FA)</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Mandatory mobile authenticator app authorization</div>
                        </div>
                        <label className="toggle-switch">
                            <input type="checkbox" checked={twoFactor} onChange={(e) => {
                                setTwoFactor(e.target.checked);
                                addToast(e.target.checked ? "2FA policy mandatory enforced" : "2FA policy set to voluntary", "warning");
                            }} />
                            <span className="toggle-slider"></span>
                        </label>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Minimum Credential Length</label>
                        <select className="form-select" value={passMinLength} onChange={(e) => {
                            setPassMinLength(parseInt(e.target.value));
                            addToast(`Complexity rule: Min password set to ${e.target.value} chars`, "info");
                        }}>
                            <option value="8">8 Characters (Standard Compliance)</option>
                            <option value="12">12 Characters (Strong Security recommendation)</option>
                            <option value="16">16 Characters (PCI-DSS Enterprise standards)</option>
                        </select>
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                        <button className="btn btn-secondary" onClick={() => addToast("Security keys reset token dispatched to inbox", "info")}>
                            Reset Keys
                        </button>
                        <button className="btn btn-primary" onClick={() => addToast("All active user sessions revoked except current session", "warning")}>
                            Revoke Devices
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ==========================================================================
// 13. React Initialization Mounting
// ==========================================================================
const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(<BizInsightApp />);
