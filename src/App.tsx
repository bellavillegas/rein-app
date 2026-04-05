import React, { useMemo, useState } from "react";

const tripData = {
  name: "Tulum Birthday Escape",
  slogan: "Guide your getaway.",
  dates: "Oct 10–14",
  destination: "Tulum, Mexico",
  organizer: "Bella",
  attendees: 7,
  completion: 72,
};

const travelers = [
  {
    name: "Bella",
    role: "Organizer",
    budget: "$$$",
    style: "Structured with breathing room",
    pace: "Balanced",
    accessibility: "No special requests",
    status: "complete",
  },
  {
    name: "Mia",
    role: "Attendee",
    budget: "$$",
    style: "Go-with-the-flow",
    pace: "Slow mornings",
    accessibility: "Needs low walking days",
    status: "complete",
  },
  {
    name: "Jules",
    role: "Attendee",
    budget: "$$$",
    style: "Food + nightlife",
    pace: "Packed evenings",
    accessibility: "No special requests",
    status: "pending vote",
  },
  {
    name: "Nina",
    role: "Attendee",
    budget: "$$",
    style: "Beach + wellness",
    pace: "Flexible",
    accessibility: "Needs downtime blocks",
    status: "payment due",
  },
];

const assistantTasks = [
  {
    title: "3 travelers still need to vote on the villa",
    action: "Send poll reminder",
    priority: "High",
  },
  {
    title: "One attendee flagged limited walking tolerance",
    action: "Review excursion fit",
    priority: "Medium",
  },
  {
    title: "Friday arrival dinner has not been finalized",
    action: "Create restaurant poll",
    priority: "Medium",
  },
  {
    title: "Two attendees still need to add flight details",
    action: "Request flight info",
    priority: "High",
  },
];

const polls = [
  {
    title: "Which villa should we book?",
    options: [
      { label: "Casa Paloma", votes: 3 },
      { label: "Amaya House", votes: 1 },
      { label: "Villa Sol", votes: 2 },
    ],
    closes: "Tonight · 8:00 PM",
  },
  {
    title: "Saturday vibe?",
    options: [
      { label: "Boat day", votes: 4 },
      { label: "Spa + beach club", votes: 2 },
      { label: "Free day", votes: 1 },
    ],
    closes: "Tomorrow · 1:00 PM",
  },
];

const planningBoard = [
  {
    type: "Stay",
    title: "Casa Paloma",
    note: "Closer to beach, walkable breakfast spots, slightly over budget.",
  },
  {
    type: "Flight",
    title: "MCI → CUN nonstop options",
    note: "Best arrival window seems between 11:00 AM and 2:00 PM.",
  },
  {
    type: "Inspo",
    title: "Pinterest board: golden beach dinners",
    note: "Group keeps saving neutral tablescapes + linen dresses.",
  },
  {
    type: "Activity",
    title: "Sian Ka’an boat day",
    note: "May be tough for guests wanting a slower pace.",
  },
];

const itinerary = [
  {
    day: "Thursday",
    items: [
      { time: "1:00 PM", title: "Arrivals + airport transfers", tag: "Travel" },
      { time: "6:30 PM", title: "Welcome dinner", tag: "Pending confirmation" },
    ],
  },
  {
    day: "Friday",
    items: [
      { time: "10:00 AM", title: "Slow breakfast + villa reset", tag: "Confirmed" },
      { time: "2:00 PM", title: "Beach club afternoon", tag: "Draft" },
      { time: "8:00 PM", title: "Birthday dinner", tag: "Confirmed" },
    ],
  },
  {
    day: "Saturday",
    items: [
      { time: "11:00 AM", title: "Boat day or spa split block", tag: "Vote in progress" },
      { time: "8:30 PM", title: "Night out", tag: "Optional" },
    ],
  },
];

const reminders = [
  {
    audience: "Only unpaid attendees",
    message: "Reminder: your villa payment is due tomorrow by 5 PM.",
  },
  {
    audience: "Anyone who hasn’t voted",
    message: "Quick nudge: the villa poll closes tonight and we need to book.",
  },
  {
    audience: "Full group",
    message: "Flights are looking best into Cancun before 2 PM if you want to share rides.",
  },
];

function TabButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      style={{
        border: "none",
        borderRadius: 14,
        padding: "12px 16px",
        background: active ? "#1f1a17" : "transparent",
        color: active ? "#f8f4ef" : "#4f463f",
        fontWeight: 600,
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
}

function Card({ children, style = {} }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.86)",
        border: "1px solid #d9cec2",
        borderRadius: 24,
        boxShadow: "0 10px 30px rgba(61,45,32,0.08)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Badge({ children, dark = false }) {
  return (
    <span
      style={{
        display: "inline-block",
        padding: "6px 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 600,
        background: dark ? "#1f1a17" : "#efe7dc",
        color: dark ? "#f8f4ef" : "#65594f",
      }}
    >
      {children}
    </span>
  );
}

function SectionTitle({ title, subtitle }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <h3 style={{ margin: 0, fontSize: 22, color: "#1f1a17" }}>{title}</h3>
      {subtitle ? (
        <p style={{ margin: "6px 0 0", color: "#7a6e64", fontSize: 14 }}>{subtitle}</p>
      ) : null}
    </div>
  );
}

function ProgressBar({ value }) {
  return (
    <div style={{ background: "#ddd1c5", borderRadius: 999, height: 8, overflow: "hidden" }}>
      <div
        style={{
          width: `${value}%`,
          background: "#1f1a17",
          height: "100%",
          borderRadius: 999,
        }}
      />
    </div>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [message, setMessage] = useState(
    "Hi everyone — please vote on the villa tonight so I can lock it in tomorrow morning."
  );
  const [selectedAudience, setSelectedAudience] = useState("Only unpaid attendees");

  const preferenceSummary = useMemo(
    () => ({
      vibe: "Your group wants a beautiful, social trip with one anchor plan per day and room for downtime.",
      friction: "Budget is slightly split, and at least two travelers prefer slower pacing or less walking.",
      recommendation:
        "Book a centrally located villa, keep mornings flexible, and make one pricier dinner and one premium excursion optional.",
    }),
    []
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #f8f4ef 0%, #efe8de 45%, #f8f4ef 100%)",
        padding: 24,
        color: "#1f1a17",
        fontFamily: "Inter, system-ui, sans-serif",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 0.9fr",
            gap: 16,
            marginBottom: 24,
          }}
        >
          <Card style={{ overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr" }}>
              <div style={{ background: "#1f1a17", color: "#f8f4ef", padding: 32 }}>
                <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 28, flexWrap: "wrap" }}>
                  <div
                    style={{
                      border: "1px solid #5c524b",
                      borderRadius: 16,
                      padding: "6px 12px",
                      fontSize: 12,
                      textTransform: "uppercase",
                      letterSpacing: "0.28em",
                    }}
                  >
                    Rein
                  </div>
                  <Badge>Organizer Assistant</Badge>
                </div>
                <h1 style={{ fontSize: 52, lineHeight: 1.05, margin: 0 }}>Guide your getaway.</h1>
                <p style={{ marginTop: 18, lineHeight: 1.7, color: "#d7cec6", maxWidth: 680 }}>
                  A collaborative planning assistant for the friend who always ends up organizing the trip.
                  Rein helps you gather preferences, build the itinerary, send reminders, and keep the group aligned without doing everything alone.
                </p>
                <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
                  <button style={{ background: "#f8f4ef", color: "#1f1a17", border: "none", borderRadius: 16, padding: "12px 18px", fontWeight: 700 }}>
                    Take the Reins
                  </button>
                  <button style={{ background: "transparent", color: "#f8f4ef", border: "1px solid #5c524b", borderRadius: 16, padding: "12px 18px", fontWeight: 700 }}>
                    Free Rein
                  </button>
                </div>
              </div>
              <div style={{ background: "#e9dfd3", padding: 28, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.22em", color: "#7a6e64" }}>Active trip</div>
                  <h2 style={{ fontSize: 32, margin: "10px 0 4px" }}>{tripData.name}</h2>
                  <div style={{ color: "#6d6259" }}>{tripData.destination} · {tripData.dates}</div>
                </div>
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, fontSize: 14, color: "#6d6259" }}>
                    <span>Trip setup progress</span>
                    <span>{tripData.completion}%</span>
                  </div>
                  <ProgressBar value={tripData.completion} />
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 18 }}>
                    <div style={{ background: "white", borderRadius: 18, padding: 16 }}>
                      <div style={{ fontSize: 12, textTransform: "uppercase", color: "#7a6e64" }}>Organizer</div>
                      <div style={{ marginTop: 8, fontWeight: 700 }}>{tripData.organizer}</div>
                    </div>
                    <div style={{ background: "white", borderRadius: 18, padding: 16 }}>
                      <div style={{ fontSize: 12, textTransform: "uppercase", color: "#7a6e64" }}>Attendees</div>
                      <div style={{ marginTop: 8, fontWeight: 700 }}>{tripData.attendees} invited</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div style={{ padding: 24 }}>
              <SectionTitle title="Rein Assistant" subtitle="Your little planning copilot for the messy middle of group travel." />
              <div style={{ background: "#f5f1eb", borderRadius: 18, padding: 16, border: "1px solid #e4d8cb" }}>
                <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.18em", color: "#7a6e64" }}>Group read</div>
                <p style={{ margin: "12px 0 0", fontSize: 14, lineHeight: 1.6 }}>{preferenceSummary.vibe}</p>
                <p style={{ margin: "10px 0 0", fontSize: 14, color: "#6d6259", lineHeight: 1.6 }}>{preferenceSummary.friction}</p>
                <p style={{ margin: "10px 0 0", fontSize: 14, lineHeight: 1.6 }}><strong>Suggestion:</strong> {preferenceSummary.recommendation}</p>
              </div>
              <div style={{ marginTop: 16, display: "grid", gap: 12 }}>
                {assistantTasks.map((task) => (
                  <div key={task.title} style={{ border: "1px solid #e4d8cb", borderRadius: 18, padding: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "start" }}>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>{task.title}</div>
                      <Badge>{task.priority}</Badge>
                    </div>
                    <button style={{ marginTop: 12, borderRadius: 12, border: "1px solid #d2c5b8", background: "white", padding: "10px 14px", fontWeight: 600, cursor: "pointer" }}>
                      {task.action}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        <Card style={{ padding: 8, marginBottom: 24 }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <TabButton active={activeTab === "dashboard"} onClick={() => setActiveTab("dashboard")}>Dashboard</TabButton>
            <TabButton active={activeTab === "profiles"} onClick={() => setActiveTab("profiles")}>Profiles</TabButton>
            <TabButton active={activeTab === "planning"} onClick={() => setActiveTab("planning")}>Planning</TabButton>
            <TabButton active={activeTab === "itinerary"} onClick={() => setActiveTab("itinerary")}>Itinerary</TabButton>
            <TabButton active={activeTab === "reminders"} onClick={() => setActiveTab("reminders")}>Reminders</TabButton>
          </div>
        </Card>

        {activeTab === "dashboard" && (
          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 16, marginBottom: 24 }}>
            <Card>
              <div style={{ padding: 24 }}>
                <SectionTitle title="Trip health" subtitle="A quick read on what is decided, missing, and behind." />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                  {[
                    { label: "Profiles complete", value: "4 / 7" },
                    { label: "Open polls", value: "2" },
                    { label: "Tasks pending", value: "6" },
                    { label: "Reminders needed", value: "3" },
                  ].map((item) => (
                    <div key={item.label} style={{ background: "#f5f1eb", borderRadius: 18, padding: 16, border: "1px solid #e4d8cb" }}>
                      <div style={{ fontSize: 12, textTransform: "uppercase", color: "#7a6e64" }}>{item.label}</div>
                      <div style={{ fontSize: 30, fontWeight: 700, marginTop: 8 }}>{item.value}</div>
                    </div>
                  ))}
                </div>
                <div style={{ border: "1px solid #e4d8cb", borderRadius: 18, padding: 18, marginTop: 18 }}>
                  <div style={{ fontWeight: 700 }}>What Rein thinks you should do next</div>
                  <ul style={{ marginTop: 12, paddingLeft: 18, color: "#5f544b", lineHeight: 1.8 }}>
                    <li>Finalize the villa after tonight’s poll closes.</li>
                    <li>Send payment reminders to anyone still unpaid.</li>
                    <li>Build a flexible Saturday block to accommodate mixed pacing preferences.</li>
                    <li>Ask remaining travelers to upload flight info for airport coordination.</li>
                  </ul>
                </div>
              </div>
            </Card>

            <Card>
              <div style={{ padding: 24 }}>
                <SectionTitle title="Organizer message drafts" subtitle="So you do not have to write the same reminders over and over." />
                <div style={{ display: "grid", gap: 12 }}>
                  {[
                    "Poll reminder: We need to lock the villa tonight so please vote before 8 PM.",
                    "Payment reminder: Friendly nudge that your share of the villa is due tomorrow by 5 PM.",
                    "Trip recap: We’ve mostly aligned on a slower-morning, one-big-plan-per-day itinerary.",
                  ].map((draft) => (
                    <div key={draft} style={{ border: "1px solid #e4d8cb", borderRadius: 18, padding: 16, color: "#5f544b" }}>
                      {draft}
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        )}

        {activeTab === "profiles" && (
          <Card style={{ marginBottom: 24 }}>
            <div style={{ padding: 24 }}>
              <SectionTitle title="Traveler profiles" subtitle="Preferences help Rein build a better plan before tensions start." />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {travelers.map((traveler) => (
                  <div key={traveler.name} style={{ border: "1px solid #e4d8cb", borderRadius: 18, padding: 18 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                      <div style={{ width: 42, height: 42, borderRadius: 999, background: "#efe7dc", display: "grid", placeItems: "center", fontWeight: 700 }}>
                        {traveler.name[0]}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700 }}>{traveler.name}</div>
                        <div style={{ fontSize: 14, color: "#7a6e64" }}>{traveler.role}</div>
                      </div>
                      <div style={{ marginLeft: "auto" }}><Badge>{traveler.status}</Badge></div>
                    </div>
                    <div style={{ display: "grid", gap: 8, color: "#5f544b", fontSize: 14 }}>
                      <div><strong style={{ color: "#1f1a17" }}>Budget:</strong> {traveler.budget}</div>
                      <div><strong style={{ color: "#1f1a17" }}>Pace:</strong> {traveler.pace}</div>
                      <div><strong style={{ color: "#1f1a17" }}>Style:</strong> {traveler.style}</div>
                      <div><strong style={{ color: "#1f1a17" }}>Accessibility:</strong> {traveler.accessibility}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        )}

        {activeTab === "planning" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
            <Card>
              <div style={{ padding: 24 }}>
                <SectionTitle title="Polls and decisions" subtitle="Turn opinions into actual movement." />
                <div style={{ display: "grid", gap: 16 }}>
                  {polls.map((poll) => (
                    <div key={poll.title} style={{ border: "1px solid #e4d8cb", borderRadius: 18, padding: 18 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "start" }}>
                        <div>
                          <div style={{ fontWeight: 700 }}>{poll.title}</div>
                          <div style={{ fontSize: 14, color: "#7a6e64", marginTop: 4 }}>Closes {poll.closes}</div>
                        </div>
                        <button style={{ borderRadius: 12, border: "1px solid #d2c5b8", background: "white", padding: "10px 14px", fontWeight: 600, cursor: "pointer" }}>
                          Send reminder
                        </button>
                      </div>
                      <div style={{ marginTop: 14, display: "grid", gap: 12 }}>
                        {poll.options.map((option) => (
                          <div key={option.label}>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 14, color: "#5f544b" }}>
                              <span>{option.label}</span>
                              <span>{option.votes} votes</span>
                            </div>
                            <ProgressBar value={(option.votes / 4) * 100} />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card>
              <div style={{ padding: 24 }}>
                <SectionTitle title="Shared planning board" subtitle="Links, inspo, and options living in one place instead of ten chats." />
                <div style={{ display: "grid", gap: 12 }}>
                  {planningBoard.map((item) => (
                    <div key={item.title} style={{ border: "1px solid #e4d8cb", borderRadius: 18, padding: 16 }}>
                      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
                        <div style={{ fontWeight: 700 }}>{item.title}</div>
                        <Badge>{item.type}</Badge>
                      </div>
                      <div style={{ color: "#5f544b", fontSize: 14 }}>{item.note}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        )}

        {activeTab === "itinerary" && (
          <Card style={{ marginBottom: 24 }}>
            <div style={{ padding: 24 }}>
              <SectionTitle title="Itinerary builder" subtitle="The source of truth everyone can check instead of texting you." />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
                {itinerary.map((day) => (
                  <div key={day.day} style={{ border: "1px solid #e4d8cb", borderRadius: 18, padding: 18 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                      <div style={{ fontWeight: 700, fontSize: 22 }}>{day.day}</div>
                      <button style={{ borderRadius: 12, border: "1px solid #d2c5b8", background: "white", padding: "8px 12px", fontWeight: 600, cursor: "pointer" }}>
                        Edit
                      </button>
                    </div>
                    <div style={{ display: "grid", gap: 10 }}>
                      {day.items.map((item) => (
                        <div key={item.time + item.title} style={{ background: "#f5f1eb", borderRadius: 16, padding: 14 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "start" }}>
                            <div>
                              <div style={{ fontSize: 14, color: "#7a6e64" }}>{item.time}</div>
                              <div style={{ fontWeight: 700, marginTop: 4 }}>{item.title}</div>
                            </div>
                            <Badge>{item.tag}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        )}

        {activeTab === "reminders" && (
          <div style={{ display: "grid", gridTemplateColumns: "0.95fr 1.05fr", gap: 16, marginBottom: 24 }}>
            <Card>
              <div style={{ padding: 24 }}>
                <SectionTitle title="Smart reminders" subtitle="So the organizer stops being the human push notification system." />
                <div style={{ display: "grid", gap: 12 }}>
                  {reminders.map((item) => (
                    <button
                      key={item.message}
                      onClick={() => {
                        setSelectedAudience(item.audience);
                        setMessage(item.message);
                      }}
                      style={{
                        textAlign: "left",
                        border: "1px solid #e4d8cb",
                        borderRadius: 18,
                        padding: 16,
                        background: "white",
                        cursor: "pointer",
                      }}
                    >
                      <div style={{ fontSize: 12, textTransform: "uppercase", color: "#7a6e64" }}>{item.audience}</div>
                      <div style={{ marginTop: 8, color: "#5f544b", fontSize: 14 }}>{item.message}</div>
                    </button>
                  ))}
                </div>
              </div>
            </Card>

            <Card>
              <div style={{ padding: 24 }}>
                <SectionTitle title="Send organizer notification" subtitle="Target the full group, specific people, or only attendees with incomplete tasks." />
                <div style={{ display: "grid", gap: 14 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <div>
                      <label style={{ display: "block", marginBottom: 8, fontSize: 14, fontWeight: 600 }}>Audience</label>
                      <input
                        value={selectedAudience}
                        onChange={(e) => setSelectedAudience(e.target.value)}
                        style={{ width: "100%", padding: 12, borderRadius: 14, border: "1px solid #d2c5b8", fontSize: 14 }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", marginBottom: 8, fontSize: 14, fontWeight: 600 }}>Trigger type</label>
                      <input
                        value="Payment / Vote / Booking / Update"
                        readOnly
                        style={{ width: "100%", padding: 12, borderRadius: 14, border: "1px solid #d2c5b8", fontSize: 14, background: "#f5f1eb" }}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: "block", marginBottom: 8, fontSize: 14, fontWeight: 600 }}>Push notification copy</label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={7}
                      style={{ width: "100%", padding: 14, borderRadius: 14, border: "1px solid #d2c5b8", fontSize: 14, resize: "vertical" }}
                    />
                  </div>

                  <div style={{ background: "#f5f1eb", borderRadius: 18, padding: 16, border: "1px solid #e4d8cb" }}>
                    <div style={{ fontSize: 12, textTransform: "uppercase", color: "#7a6e64" }}>Assistant suggestion</div>
                    <div style={{ marginTop: 8, fontSize: 14, color: "#5f544b", lineHeight: 1.6 }}>
                      Keep reminders neutral and clear so the organizer does not have to be the bad guy. Rein can send these as system nudges instead of personal texts.
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                    <button style={{ background: "#1f1a17", color: "#f8f4ef", border: "none", borderRadius: 16, padding: "12px 18px", fontWeight: 700, cursor: "pointer" }}>
                      Send push notification
                    </button>
                    <button style={{ background: "white", color: "#1f1a17", border: "1px solid #d2c5b8", borderRadius: 16, padding: "12px 18px", fontWeight: 700, cursor: "pointer" }}>
                      Schedule reminder
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 24 }}>
          {[
            { title: "Plan together", text: "Polls, preferences, and shared trip boards turn ideas into decisions." },
            { title: "Assistant-led", text: "Rein suggests what to do next, drafts reminders, and helps the organizer think." },
            { title: "One source of truth", text: "Itinerary, logistics, links, and updates all live in one place for the whole group." },
          ].map((item) => (
            <Card key={item.title}>
              <div style={{ padding: 24 }}>
                <h4 style={{ margin: 0, fontSize: 22 }}>{item.title}</h4>
                <p style={{ marginTop: 10, color: "#5f544b", lineHeight: 1.7 }}>{item.text}</p>
              </div>
            </Card>
          ))}
        </div>

        <Card>
          <div style={{ padding: 24, display: "grid", gridTemplateColumns: "1fr 0.8fr", gap: 20, alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.2em", color: "#7a6e64" }}>Pricing direction</div>
              <h3 style={{ margin: "10px 0 0", fontSize: 34 }}>Free Rein for attendees. Take the Reins for organizers.</h3>
              <p style={{ marginTop: 12, color: "#5f544b", lineHeight: 1.7, maxWidth: 760 }}>
                The organizer pays for relief: assistant summaries, dashboard views, AI drafts, reminders, planning tools, and itinerary management. Attendees join, vote, view, and stay on track for free.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={{ background: "#f5f1eb", borderRadius: 18, padding: 16, border: "1px solid #e4d8cb" }}>
                <div style={{ fontWeight: 700 }}>Free Rein</div>
                <div style={{ marginTop: 10, color: "#5f544b", fontSize: 14, lineHeight: 1.6 }}>
                  Join trips, complete your profile, vote, view the itinerary, and receive updates.
                </div>
              </div>
              <div style={{ background: "#1f1a17", color: "#f8f4ef", borderRadius: 18, padding: 16 }}>
                <div style={{ fontWeight: 700 }}>Take the Reins</div>
                <div style={{ marginTop: 10, color: "#ddd2c8", fontSize: 14, lineHeight: 1.6 }}>
                  Create trips, use the assistant, send reminders, track tasks, and guide the group without doing it all alone.
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default App;
