import { useMemo, useState } from "react";
import Campus3D from "./pages/Campus3D";
import StudentID from "./pages/StudentID";
import Students from "./pages/Students";
import Faculty from "./pages/Faculty";
import Academics from "./pages/Academics";
import Attendance from "./pages/Attendance";
import QRAttendance from "./pages/QRAttendance";
import StudentCheckIn from "./pages/StudentCheckIn";
import StudentAnalytics from "./pages/StudentAnalytics";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import "./App.css";

const NAVIGATION = [
  {
    section: "WORKSPACE",
    items: [
      { label: "Overview", icon: "grid", description: "Campus command center" },
      { label: "3D Digital Campus", icon: "compass", description: "Explore campus spaces" },
    ],
  },
  {
    section: "MANAGEMENT",
    items: [
      { label: "Students", icon: "users", description: "Student directory" },
      { label: "Faculty", icon: "graduation", description: "Faculty directory" },
      { label: "Academics", icon: "book", description: "Academic operations" },
    ],
  },
  {
    section: "OPERATIONS",
    items: [
      { label: "Attendance", icon: "calendar", description: "Attendance overview" },
      { label: "QR Attendance", icon: "qr", description: "QR attendance sessions" },
      { label: "Digital Student ID", icon: "id", description: "Digital identity cards" },
    ],
  },
  {
    section: "INSIGHTS",
    items: [
      { label: "Student Analytics", icon: "chart", description: "Student performance" },
    ],
  },
];

const PAGE_COMPONENTS = {
  "3D Digital Campus": Campus3D,
  Students,
  Faculty,
  Academics,
  Attendance,
  "QR Attendance": QRAttendance,
  "Digital Student ID": StudentID,
  "Student Analytics": StudentAnalytics,
};

const ICON_PATHS = {
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.8 8.2-2.3 5.3-5.3 2.3 2.3-5.3 5.3-2.3Z" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="10" cy="7" r="4" />
      <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  graduation: (
    <>
      <path d="m2 10 10-5 10 5-10 5-10-5Z" />
      <path d="M6 12v5c3.5 3 8.5 3 12 0v-5M22 10v6" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" />
      <path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8M8 10h6" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />
    </>
  ),
  qr: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14h3v3h-3zM20 14v3M14 20h3M20 20h1" />
    </>
  ),
  id: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="9" cy="11" r="2" />
      <path d="M6 16c.8-1.5 1.8-2 3-2s2.2.5 3 2M15 10h3M15 14h3" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="m7 14 4-4 3 3 6-7" />
      <path d="M16 6h4v4" />
    </>
  ),
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 5 5" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4" />
    </>
  ),
  chevron: <path d="m9 18 6-6-6-6" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="m18 6-12 12M6 6l12 12" />,
  arrow: <path d="M7 17 17 7M7 7h10v10" />,
  pin: (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  more: (
    <>
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  activity: (
    <>
      <path d="M3 12h4l3-8 4 16 3-8h4" />
    </>
  ),
  external: (
    <>
      <path d="M14 3h7v7M10 14 21 3" />
      <path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6" />
    </>
  ),
};

function Icon({ name, size = 18, strokeWidth = 1.7, className = "" }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICON_PATHS[name] || ICON_PATHS.grid}
    </svg>
  );
}

function Brand({ collapsed }) {
  return (
    <div className="brand">
      <div className="brand-mark">
        <span>C</span>
        <i />
      </div>
      {!collapsed && (
        <div className="brand-copy">
          <strong>CAMPUS<span>OS</span></strong>
          <small>CAMPUS OPERATIONS</small>
        </div>
      )}
    </div>
  );
}

function Sidebar({
  activePage,
  setActivePage,
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}) {
  const [filter, setFilter] = useState("");

  const filteredNavigation = useMemo(() => {
    const query = filter.trim().toLowerCase();

    if (!query) return NAVIGATION;

    return NAVIGATION
      .map((group) => ({
        ...group,
        items: group.items.filter((item) =>
          item.label.toLowerCase().includes(query)
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [filter]);

  function navigate(label) {
    setActivePage(label);
    setMobileOpen(false);
  }

  return (
    <>
      {mobileOpen && (
        <button
          className="sidebar-backdrop"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={[
          "sidebar",
          collapsed ? "sidebar-collapsed" : "",
          mobileOpen ? "sidebar-mobile-open" : "",
        ].join(" ")}
      >
        <div className="sidebar-head">
          <Brand collapsed={collapsed} />
          <button
            className="sidebar-collapse"
            onClick={() => setCollapsed((value) => !value)}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <Icon name="chevron" size={16} />
          </button>
          <button
            className="mobile-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
          >
            <Icon name="close" />
          </button>
        </div>

        {!collapsed && (
          <div className="sidebar-search">
            <Icon name="search" size={15} />
            <input
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              placeholder="Find a module..."
              aria-label="Find a module"
            />
            <kbd>/</kbd>
          </div>
        )}

        <div className="sidebar-scroll">
          {filteredNavigation.map((group) => (
            <div className="nav-group" key={group.section}>
              {!collapsed && (
                <div className="nav-group-label">{group.section}</div>
              )}

              <nav className="nav-list" aria-label={group.section}>
                {group.items.map((item) => (
                  <button
                    key={item.label}
                    className={[
                      "nav-item",
                      activePage === item.label ? "nav-item-active" : "",
                    ].join(" ")}
                    onClick={() => navigate(item.label)}
                    title={collapsed ? item.label : undefined}
                    aria-current={activePage === item.label ? "page" : undefined}
                  >
                    <span className="nav-icon">
                      <Icon name={item.icon} size={18} />
                    </span>
                    {!collapsed && (
                      <>
                        <span className="nav-text">{item.label}</span>
                        {activePage === item.label && (
                          <span className="nav-active-dot" />
                        )}
                      </>
                    )}
                  </button>
                ))}
              </nav>
            </div>
          ))}

          {filteredNavigation.length === 0 && !collapsed && (
            <div className="nav-empty">
              <span>No modules found</span>
              <small>Try another search.</small>
            </div>
          )}
        </div>

        <div className="sidebar-footer">
          <div className="workspace-status">
            <span className="status-indicator" />
            {!collapsed && (
              <div>
                <strong>All systems normal</strong>
                <small>Demo environment</small>
              </div>
            )}
          </div>

          {!collapsed && (
            <div className="sidebar-version">
              <span>CampusOS</span>
              <span>v3.0.0</span>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}

function Topbar({ activePage, onMenuClick }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="mobile-menu"
          onClick={onMenuClick}
          aria-label="Open navigation"
        >
          <Icon name="menu" />
        </button>

        <div className="page-location">
          <span>OPERATIONS</span>
          <Icon name="chevron" size={12} />
          <strong>{activePage.toUpperCase()}</strong>
        </div>
      </div>

      <div className="topbar-actions">
        <div className={`topbar-search ${searchOpen ? "search-open" : ""}`}>
          <Icon name="search" size={15} />
          <input
            placeholder="Search CampusOS..."
            aria-label="Search CampusOS"
            onFocus={() => setSearchOpen(true)}
            onBlur={() => setSearchOpen(false)}
          />
          <kbd>⌘ K</kbd>
        </div>

        <div className="topbar-divider" />

        <div className="notification-wrap">
          <button
            className="icon-button notification-button"
            onClick={() => setNotificationsOpen((value) => !value)}
            aria-label="Notifications"
          >
            <Icon name="bell" size={17} />
            <span className="notification-dot" />
          </button>

          {notificationsOpen && (
            <div className="notification-popover">
              <div className="popover-heading">
                <strong>Notifications</strong>
                <span>DEMO</span>
              </div>
              <div className="notification-entry">
                <span className="notification-entry-icon">
                  <Icon name="activity" size={15} />
                </span>
                <div>
                  <strong>Campus systems online</strong>
                  <small>All modules are available in demo mode.</small>
                </div>
              </div>
              <div className="notification-entry">
                <span className="notification-entry-icon">
                  <Icon name="calendar" size={15} />
                </span>
                <div>
                  <strong>Attendance overview</strong>
                  <small>Sample attendance data is being displayed.</small>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="profile-menu">
          <div className="profile-avatar">A</div>
          <div className="profile-copy">
            <strong>Administrator</strong>
            <small>Campus admin</small>
          </div>
          <span className="profile-chevron">⌄</span>
        </div>
      </div>
    </header>
  );
}

function MetricCard({ label, value, change, icon, detail }) {
  return (
    <article className="metric-card">
      <div className="metric-top">
        <span className="metric-label">{label}</span>
        <span className="metric-icon">
          <Icon name={icon} size={17} />
        </span>
      </div>
      <div className="metric-value">{value}</div>
      <div className="metric-bottom">
        <span className="metric-change">{change}</span>
        <span>{detail}</span>
      </div>
    </article>
  );
}

function CampusMap() {
  const [selectedBuilding, setSelectedBuilding] = useState("main");

  const buildings = [
    {
      id: "main",
      name: "Main Academic Block",
      short: "A",
      x: 40,
      y: 30,
      width: 180,
      height: 112,
      type: "ACADEMIC",
      status: "Operational",
      floors: 5,
      rooms: 28,
    },
    {
      id: "library",
      name: "Central Library",
      short: "L",
      x: 310,
      y: 35,
      width: 128,
      height: 84,
      type: "LIBRARY",
      status: "Operational",
      floors: 3,
      rooms: 12,
    },
    {
      id: "science",
      name: "Science Block",
      short: "S",
      x: 510,
      y: 35,
      width: 148,
      height: 106,
      type: "LABORATORY",
      status: "Operational",
      floors: 4,
      rooms: 18,
    },
    {
      id: "admin",
      name: "Administration",
      short: "AD",
      x: 270,
      y: 205,
      width: 150,
      height: 86,
      type: "ADMINISTRATION",
      status: "Operational",
      floors: 3,
      rooms: 9,
    },
    {
      id: "sports",
      name: "Sports Complex",
      short: "SP",
      x: 500,
      y: 205,
      width: 160,
      height: 100,
      type: "SPORTS",
      status: "Operational",
      floors: 2,
      rooms: 6,
    },
  ];

  const selected = buildings.find((building) => building.id === selectedBuilding);

  return (
    <section className="map-card">
      <div className="map-card-header">
        <div>
          <div className="panel-kicker">CAMPUS ENVIRONMENT</div>
          <h3>Campus Overview</h3>
          <p>Illustrative campus operations map</p>
        </div>
        <div className="map-header-actions">
          <span className="map-live">
            <i />
            LIVE DEMO
          </span>
          <button className="map-tool-button" title="Map layers">
            <Icon name="layers" size={16} />
          </button>
          <button className="map-tool-button" title="More map options">
            <Icon name="more" size={17} />
          </button>
        </div>
      </div>

      <div className="campus-map">
        <div className="map-grid" />
        <div className="map-road map-road-horizontal" />
        <div className="map-road map-road-vertical" />
        <div className="map-road map-road-diagonal" />
        <div className="map-green-zone green-zone-one" />
        <div className="map-green-zone green-zone-two" />
        <div className="map-green-zone green-zone-three" />

        <div className="map-label map-label-north">NORTH CAMPUS</div>
        <div className="map-label map-label-south">SOUTH QUADRANT</div>
        <div className="map-label map-label-east">EAST WING</div>

        <svg className="map-route" viewBox="0 0 720 360" preserveAspectRatio="none">
          <path
            d="M 90 190 L 220 190 L 280 160 L 370 160 L 430 185 L 560 185 L 620 150"
            fill="none"
            stroke="rgba(213,243,106,.65)"
            strokeWidth="2"
            strokeDasharray="5 7"
          />
          <circle cx="90" cy="190" r="4" fill="#d5f36a" />
          <circle cx="620" cy="150" r="4" fill="#d5f36a" />
        </svg>

        {buildings.map((building) => (
          <button
            key={building.id}
            className={[
              "map-building",
              selectedBuilding === building.id ? "map-building-selected" : "",
            ].join(" ")}
            style={{
              left: `${(building.x / 720) * 100}%`,
              top: `${(building.y / 360) * 100}%`,
              width: `${(building.width / 720) * 100}%`,
              height: `${(building.height / 360) * 100}%`,
            }}
            onClick={() => setSelectedBuilding(building.id)}
            title={building.name}
          >
            <span className="building-roof">
              <span className="building-code">{building.short}</span>
              <span className="building-windows">
                <i /><i /><i /><i />
              </span>
            </span>
            <span className="building-name">{building.name}</span>
          </button>
        ))}

        <div className="map-compass">
          <span>N</span>
          <div className="compass-circle">
            <i />
          </div>
        </div>

        <div className="map-zoom-controls">
          <button aria-label="Zoom in">+</button>
          <button aria-label="Zoom out">−</button>
          <button aria-label="Reset map">⌖</button>
        </div>

        <div className="map-scale">ILLUSTRATIVE CAMPUS MAP · NOT TO SCALE</div>
      </div>

      <div className="map-card-footer">
        <div className="selected-building">
          <span className="selected-building-marker" />
          <div>
            <small>SELECTED LOCATION</small>
            <strong>{selected.name}</strong>
          </div>
        </div>
        <div className="building-meta">
          <span>{selected.type}</span>
          <span>{selected.floors} floors</span>
          <span>{selected.rooms} rooms</span>
        </div>
        <span className="building-operational">
          <i />
          {selected.status}
        </span>
      </div>
    </section>
  );
}

function ActivityPanel() {
  const activities = [
    {
      icon: "users",
      title: "Student directory",
      description: "Sample student records available",
      time: "MODULE",
      color: "blue",
    },
    {
      icon: "calendar",
      title: "Attendance module",
      description: "Attendance overview ready",
      time: "MODULE",
      color: "green",
    },
    {
      icon: "qr",
      title: "QR attendance",
      description: "Session management available",
      time: "MODULE",
      color: "violet",
    },
    {
      icon: "chart",
      title: "Student analytics",
      description: "Performance insights available",
      time: "MODULE",
      color: "orange",
    },
  ];

  return (
    <section className="activity-card">
      <div className="panel-heading">
        <div>
          <div className="panel-kicker">CAMPUS FEED</div>
          <h3>System Activity</h3>
        </div>
        <button className="text-action">DEMO DATA</button>
      </div>

      <div className="activity-list">
        {activities.map((activity) => (
          <div className="activity-item" key={activity.title}>
            <span className={`activity-icon activity-${activity.color}`}>
              <Icon name={activity.icon} size={16} />
            </span>
            <div className="activity-copy">
              <strong>{activity.title}</strong>
              <small>{activity.description}</small>
            </div>
            <span className="activity-time">{activity.time}</span>
          </div>
        ))}
      </div>

      <div className="activity-footer">
        <span className="activity-footer-dot" />
        Sample activity feed
      </div>
    </section>
  );
}

function CampusStatusPanel() {
  const statusItems = [
    { label: "Campus network", value: "Online", state: "good" },
    { label: "Student services", value: "Available", state: "good" },
    { label: "Attendance system", value: "Ready", state: "good" },
    { label: "Data connection", value: "Demo mode", state: "demo" },
  ];

  return (
    <section className="status-card">
      <div className="panel-heading">
        <div>
          <div className="panel-kicker">SYSTEM HEALTH</div>
          <h3>Campus Status</h3>
        </div>
        <span className="status-card-symbol">
          <Icon name="activity" size={17} />
        </span>
      </div>

      <div className="status-list">
        {statusItems.map((item) => (
          <div className="status-row" key={item.label}>
            <span>{item.label}</span>
            <span className={`status-value status-${item.state}`}>
              <i />
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Overview({ setActivePage }) {
  return (
    <div className="overview-page page-enter">
      <section className="overview-intro">
        <div>
          <div className="intro-overline">
            <span className="intro-overline-line" />
            CAMPUS OPERATIONS / COMMAND CENTER
          </div>
          <h1>
            Good day, <span>Administrator.</span>
          </h1>
          <p>
            Your campus at a glance. Monitor spaces, explore operations and
            access your management tools.
          </p>
        </div>

        <div className="intro-date">
          <span className="date-label">WORKSPACE</span>
          <strong>MAIN CAMPUS</strong>
          <span className="date-status"><i /> DEMO ENVIRONMENT</span>
        </div>
      </section>

      <section className="metrics-grid">
        <MetricCard
          label="Total students"
          value="2,450"
          change="SAMPLE"
          detail="Registered records"
          icon="users"
        />
        <MetricCard
          label="Faculty members"
          value="148"
          change="SAMPLE"
          detail="Faculty records"
          icon="graduation"
        />
        <MetricCard
          label="Today's attendance"
          value="92.4%"
          change="SAMPLE"
          detail="Illustrative figure"
          icon="calendar"
        />
        <MetricCard
          label="Active classrooms"
          value="36"
          change="SAMPLE"
          detail="Campus spaces"
          icon="layers"
        />
      </section>

      <div className="overview-section-heading">
        <div>
          <div className="panel-kicker">SPATIAL INTELLIGENCE</div>
          <h2>Explore your campus</h2>
        </div>
        <button
          className="outline-action"
          onClick={() => setActivePage("3D Digital Campus")}
        >
          Open 3D campus
          <Icon name="arrow" size={14} />
        </button>
      </div>

      <div className="overview-main-grid">
        <CampusMap />
        <div className="overview-side-stack">
          <CampusStatusPanel />
          <ActivityPanel />
        </div>
      </div>

      <section className="module-section">
        <div className="overview-section-heading module-heading">
          <div>
            <div className="panel-kicker">QUICK ACCESS</div>
            <h2>Campus modules</h2>
          </div>
          <span className="module-count">09 MODULES</span>
        </div>

        <div className="quick-module-grid">
          {[
            { label: "Students", detail: "Manage student records", icon: "users" },
            { label: "Faculty", detail: "Faculty information", icon: "graduation" },
            { label: "Academics", detail: "Academic structure", icon: "book" },
            { label: "Attendance", detail: "Track attendance", icon: "calendar" },
            { label: "QR Attendance", detail: "Manage QR sessions", icon: "qr" },
            { label: "Digital Student ID", detail: "Student identity", icon: "id" },
            { label: "Student Analytics", detail: "Performance insights", icon: "chart" },
            { label: "3D Digital Campus", detail: "Explore campus spaces", icon: "compass" },
          ].map((module) => (
            <button
              className="quick-module"
              key={module.label}
              onClick={() => setActivePage(module.label)}
            >
              <span className="quick-module-icon">
                <Icon name={module.icon} size={18} />
              </span>
              <span className="quick-module-copy">
                <strong>{module.label}</strong>
                <small>{module.detail}</small>
              </span>
              <Icon name="arrow" size={14} className="quick-module-arrow" />
            </button>
          ))}
        </div>
      </section>

      <footer className="overview-footer">
        <span>CampusOS Operations Platform</span>
        <span>All displayed dashboard figures are sample data.</span>
      </footer>
    </div>
  );
}

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [authScreen, setAuthScreen] = useState("landing");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const attendanceParam = new URLSearchParams(window.location.search).get("attendance");

  let attendanceSession = null;

  try {
    attendanceSession = attendanceParam ? JSON.parse(attendanceParam) : null;
  } catch {
    attendanceSession = null;
  }

  if (attendanceParam) {
    return <StudentCheckIn session={attendanceSession} />;
  }

  if (authScreen === "landing") {
    return <Landing onLogin={() => setAuthScreen("login")} />;
  }

  if (authScreen === "login") {
    return (
      <Login
        onBack={() => setAuthScreen("landing")}
        onLogin={(role) => {
          console.log("Demo login role:", role);
          setActivePage("Overview");
          setAuthScreen("dashboard");
        }}
      />
    );
  }

  const ActiveModule = PAGE_COMPONENTS[activePage];

  return (
    <div className={`campus-app ${collapsed ? "app-sidebar-collapsed" : ""}`}>
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main className="main-shell">
        <Topbar
          activePage={activePage}
          onMenuClick={() => setMobileOpen(true)}
        />

        <div className="main-content" key={activePage}>
          {activePage === "Overview" ? (
            <Overview setActivePage={setActivePage} />
          ) : ActiveModule ? (
            <div className="module-page page-enter">
              <ActiveModule />
            </div>
          ) : activePage === "Student Check-In" ? (
            <StudentCheckIn />
          ) : (
            <div className="empty-module page-enter">
              <span className="empty-module-icon">
                <Icon name="layers" size={24} />
              </span>
              <div className="panel-kicker">CAMPUSOS MODULE</div>
              <h2>{activePage}</h2>
              <p>This module is not available yet.</p>
              <button
                className="outline-action"
                onClick={() => setActivePage("Overview")}
              >
                Return to overview
                <Icon name="arrow" size={14} />
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;