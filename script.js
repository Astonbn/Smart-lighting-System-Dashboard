import { Chart } from "@/components/ui/chart"
document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  document.getElementById("currentYear").textContent = new Date().getFullYear()

  // Tab switching
  const tabButtons = document.querySelectorAll(".tab-button")
  const tabPanes = document.querySelectorAll(".tab-pane")

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const tabId = button.getAttribute("data-tab")

      // Remove active class from all buttons and panes
      tabButtons.forEach((btn) => btn.classList.remove("active"))
      tabPanes.forEach((pane) => pane.classList.remove("active"))

      // Add active class to clicked button and corresponding pane
      button.classList.add("active")
      document.getElementById(tabId).classList.add("active")
    })
  })

  // Brightness slider
  const brightnessSlider = document.getElementById("brightnessSlider")
  const brightnessValue = document.getElementById("brightnessValue")
  const autoModeToggle = document.getElementById("autoMode")

  brightnessSlider.addEventListener("input", () => {
    brightnessValue.textContent = brightnessSlider.value
  })

  autoModeToggle.addEventListener("change", () => {
    brightnessSlider.disabled = autoModeToggle.checked
  })

  // Initialize Charts
  initializeEnergyConsumptionChart()
  initializeTrafficPatternChart()

  // Load dynamic content
  loadSystemStatus()
  loadLightingMap()
  loadAIInsights()
  loadLightingSchedule()
  loadFaultAlerts()
})

// Energy Consumption Chart
function initializeEnergyConsumptionChart() {
  const ctx = document.getElementById("energyConsumptionChart").getContext("2d")

  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
      {
        label: "Traditional Lighting",
        data: [120, 125, 118, 110, 105, 100, 95, 90, 100, 110, 115, 122],
        borderColor: "#ef4444",
        backgroundColor: "rgba(239, 68, 68, 0.1)",
        tension: 0.4,
        fill: false,
      },
      {
        label: "Smart Lighting",
        data: [45, 48, 42, 38, 35, 32, 30, 28, 32, 36, 40, 44],
        borderColor: "#22c55e",
        backgroundColor: "rgba(34, 197, 94, 0.1)",
        tension: 0.4,
        fill: false,
      },
      {
        label: "Baseline",
        data: [100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100],
        borderColor: "#737373",
        backgroundColor: "rgba(115, 115, 115, 0.1)",
        borderDash: [5, 5],
        tension: 0.4,
        fill: false,
      },
    ],
  }

  const config = {
    type: "line",
    data: data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: "Energy Consumption (kWh)",
          },
        },
        x: {
          title: {
            display: true,
            text: "Month",
          },
        },
      },
      plugins: {
        tooltip: {
          mode: "index",
          intersect: false,
        },
        legend: {
          position: "top",
        },
      },
    },
  }

  new Chart(ctx, config)
}

// Traffic Pattern Chart
function initializeTrafficPatternChart() {
  const ctx = document.getElementById("trafficPatternChart").getContext("2d")

  const data = {
    labels: ["00:00", "03:00", "06:00", "09:00", "12:00", "15:00", "18:00", "21:00"],
    datasets: [
      {
        label: "Traffic Patterns",
        data: [10, 5, 15, 40, 35, 30, 65, 45],
        backgroundColor: "#22c55e",
        borderColor: "#22c55e",
        borderWidth: 1,
      },
    ],
  }

  const config = {
    type: "bar",
    data: data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: "Traffic Level",
          },
        },
        x: {
          title: {
            display: true,
            text: "Time of Day",
          },
        },
      },
    },
  }

  new Chart(ctx, config)
}

// System Status
function loadSystemStatus() {
  const systemComponents = [
    {
      name: "IoT Sensors",
      status: "Operational",
      health: 95,
      lastUpdated: "2 mins ago",
    },
    {
      name: "AI Analytics Engine",
      status: "Operational",
      health: 98,
      lastUpdated: "Just now",
    },
    {
      name: "Lighting Controllers",
      status: "Operational",
      health: 92,
      lastUpdated: "5 mins ago",
    },
    {
      name: "Data Storage",
      status: "Operational",
      health: 90,
      lastUpdated: "10 mins ago",
    },
    {
      name: "Network Connectivity",
      status: "Warning",
      health: 78,
      lastUpdated: "3 mins ago",
    },
  ]

  const systemStatusContainer = document.getElementById("systemStatus")
  let statusHTML = ""

  systemComponents.forEach((component) => {
    const healthColor = component.health >= 90 ? "green" : component.health >= 70 ? "amber" : "red"
    const statusClass = component.status.toLowerCase()

    statusHTML += `
      <div class="system-status-item">
        <div class="status-header">
          <span class="status-name">${component.name}</span>
          <span class="status-badge ${statusClass}">${component.status}</span>
        </div>
        <div class="progress-container">
          <div class="progress">
            <div class="progress-bar ${healthColor}" style="width: ${component.health}%"></div>
          </div>
          <span class="progress-value">${component.health}%</span>
        </div>
        <div class="status-updated">Last updated: ${component.lastUpdated}</div>
      </div>
    `
  })

  statusHTML += `
    <div class="system-divider"></div>
    <div class="system-status-item">
      <div class="status-header">
        <span class="status-name">Overall System Health</span>
        <span class="status-badge operational">Good</span>
      </div>
      <div class="progress-container">
        <div class="progress">
          <div class="progress-bar green" style="width: 90%"></div>
        </div>
        <span class="progress-value">90%</span>
      </div>
    </div>
  `

  systemStatusContainer.innerHTML = statusHTML
}

// Lighting Map
function loadLightingMap() {
  const locations = [
    { id: 1, name: "Main Campus", x: 20, y: 30, status: "active", brightness: 80 },
    { id: 2, name: "Library Area", x: 40, y: 50, status: "active", brightness: 65 },
    { id: 3, name: "Student Center", x: 60, y: 40, status: "active", brightness: 70 },
    { id: 4, name: "Sports Complex", x: 80, y: 60, status: "inactive", brightness: 0 },
    { id: 5, name: "Administration Block", x: 30, y: 70, status: "active", brightness: 50 },
    { id: 6, name: "Parking Area", x: 70, y: 80, status: "fault", brightness: 30 },
    { id: 7, name: "Dormitories", x: 50, y: 20, status: "active", brightness: 60 },
    { id: 8, name: "Research Center", x: 90, y: 40, status: "active", brightness: 75 },
  ]

  const mapContainer = document.getElementById("lightingMap")

  // Add map label
  const mapLabel = document.createElement("div")
  mapLabel.className = "map-label"
  mapLabel.textContent = "Campus Map View"
  mapContainer.appendChild(mapLabel)

  // Add locations
  locations.forEach((location) => {
    const locationElement = document.createElement("div")
    locationElement.className = "map-location"
    locationElement.style.left = `${location.x}%`
    locationElement.style.top = `${location.y}%`

    const dot = document.createElement("div")
    dot.className = `location-dot ${location.status}`
    locationElement.appendChild(dot)

    const info = document.createElement("div")
    info.className = "location-info"
    info.innerHTML = `
      <div class="location-name">${location.name}</div>
      <div class="location-status">
        <span>Status:</span>
        <span>${location.status.charAt(0).toUpperCase() + location.status.slice(1)}</span>
      </div>
      <div class="location-brightness">
        <span>Brightness:</span>
        <span>${location.brightness}%</span>
      </div>
    `
    locationElement.appendChild(info)

    locationElement.addEventListener("click", () => {
      // Hide all other info boxes
      document.querySelectorAll(".location-info").forEach((el) => {
        el.classList.remove("visible")
      })

      // Toggle this info box
      info.classList.toggle("visible")
    })

    mapContainer.appendChild(locationElement)
  })

  // Add legend
  const legend = document.createElement("div")
  legend.className = "map-legend"
  legend.innerHTML = `
    <div class="legend-item">
      <div class="legend-dot active"></div>
      <span>Active</span>
    </div>
    <div class="legend-item">
      <div class="legend-dot inactive"></div>
      <span>Inactive</span>
    </div>
    <div class="legend-item">
      <div class="legend-dot fault"></div>
      <span>Fault</span>
    </div>
  `
  mapContainer.appendChild(legend)
}

// AI Insights
function loadAIInsights() {
  const insights = [
    "Peak traffic occurs between 18:00-21:00, suggesting higher lighting needs during this period.",
    "Energy usage can be reduced by 40% during 00:00-05:00 with minimal impact on safety.",
    "Weather patterns indicate increased cloud cover next week, requiring brightness adjustments.",
    "Seasonal analysis shows lighting needs will increase by 15% in the coming month due to shorter days.",
  ]

  const aiInsightsContainer = document.getElementById("aiInsights")
  let insightsHTML = ""

  insights.forEach((insight) => {
    insightsHTML += `<div class="insight-card">${insight}</div>`
  })

  aiInsightsContainer.innerHTML = insightsHTML
}

// Lighting Schedule
function loadLightingSchedule() {
  const scheduleData = [
    {
      id: 1,
      time: "05:30 - 07:00",
      brightness: 60,
      mode: "Dawn",
      description: "Gradually increasing brightness as day begins",
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-small"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>',
    },
    {
      id: 2,
      time: "07:00 - 17:00",
      brightness: 0,
      mode: "Daylight",
      description: "Lights off during daylight hours",
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-small"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>',
    },
    {
      id: 3,
      time: "17:00 - 19:00",
      brightness: 70,
      mode: "Dusk",
      description: "Gradually increasing brightness as day ends",
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-small"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>',
    },
    {
      id: 4,
      time: "19:00 - 22:00",
      brightness: 100,
      mode: "Peak Hours",
      description: "Maximum brightness during high traffic hours",
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-small"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
    },
    {
      id: 5,
      time: "22:00 - 00:00",
      brightness: 70,
      mode: "Evening",
      description: "Reduced brightness as traffic decreases",
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-small"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>',
    },
    {
      id: 6,
      time: "00:00 - 05:30",
      brightness: 40,
      mode: "Night",
      description: "Minimum safe brightness during low traffic hours",
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-small"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>',
    },
  ]

  const scheduleContainer = document.getElementById("lightingSchedule")

  // Current mode header
  const currentModeHeader = document.createElement("div")
  currentModeHeader.className = "schedule-header"
  currentModeHeader.innerHTML = `
    <div class="current-mode">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-small">
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
      </svg>
      <span>Current Mode:</span>
      <span class="current-mode-badge">Peak Hours</span>
    </div>
    <button class="btn btn-outline btn-small">Edit Schedule</button>
  `
  scheduleContainer.appendChild(currentModeHeader)

  // Schedule cards
  const scheduleList = document.createElement("div")
  scheduleList.className = "schedule-list"

  scheduleData.forEach((schedule) => {
    const card = document.createElement("div")
    card.className = `schedule-card ${schedule.id === 4 ? "active" : ""}`
    card.innerHTML = `
      <div class="schedule-card-content">
        <div class="schedule-header-row">
          <div class="schedule-mode">
            ${schedule.icon}
            <span>${schedule.mode}</span>
          </div>
          <span>${schedule.time}</span>
        </div>
        <div class="schedule-details ${schedule.id === 4 ? "visible" : ""}">
          <div class="schedule-detail-row">
            <span>Brightness:</span>
            <span>${schedule.brightness}%</span>
          </div>
          <div class="schedule-description">${schedule.description}</div>
        </div>
      </div>
    `

    card.addEventListener("click", function () {
      const details = this.querySelector(".schedule-details")
      details.classList.toggle("visible")
    })

    scheduleList.appendChild(card)
  })

  scheduleContainer.appendChild(scheduleList)
}

// Fault Alerts
function loadFaultAlerts() {
  const alerts = [
    {
      id: 1,
      title: "Sensor Malfunction",
      location: "Parking Area",
      description: "Motion sensor not responding to movement detection",
      severity: "critical",
      timestamp: "2025-04-20T08:30:00Z",
    },
    {
      id: 2,
      title: "Connectivity Issue",
      location: "Research Center",
      description: "Intermittent connection causing data transmission delays",
      severity: "warning",
      timestamp: "2025-04-20T09:15:00Z",
    },
    {
      id: 3,
      title: "Light Fixture Failure",
      location: "Parking Area",
      description: "Light fixture #PA-023 has stopped functioning",
      severity: "critical",
      timestamp: "2025-04-20T07:45:00Z",
    },
    {
      id: 4,
      title: "Battery Level Low",
      location: "Sports Complex",
      description: "Backup battery level below 20%",
      severity: "info",
      timestamp: "2025-04-20T10:00:00Z",
    },
  ]

  const alertsContainer = document.getElementById("faultAlerts")
  let alertsHTML = ""

  alerts.forEach((alert) => {
    const time = new Date(alert.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })

    let icon = ""
    if (alert.severity === "critical") {
      icon =
        '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="alert-icon"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="  class="alert-icon"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="16"></line><line x1="12" y2="12" x2="12" y1="12"></line></svg>'
    } else if (alert.severity === "warning") {
      icon =
        '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="alert-icon warning"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path></svg>'
    } else {
      icon =
        '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="alert-icon info"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>'
    }

    alertsHTML += `
      <div class="alert-card ${alert.severity}">
        <div class="alert-content">
          <div class="alert-info">
            ${icon}
            <div class="alert-details">
              <h4>${alert.title}</h4>
              <div class="alert-meta">${alert.location} • ${time}</div>
              <p class="alert-description">${alert.description}</p>
            </div>
          </div>
          <div class="alert-actions-right">
            <span class="alert-badge ${alert.severity}">${alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)}</span>
            <button class="btn btn-outline btn-small">Resolve</button>
          </div>
        </div>
      </div>
    `
  })

  alertsContainer.innerHTML = alertsHTML
}
