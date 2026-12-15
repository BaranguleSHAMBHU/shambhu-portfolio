import Image from "next/image";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const portrait = "/images/profile/shambhu-profile.webp";

const journey = [
  {
    date: "Apr – Sep 2026",
    title: "Research Intern · IEEE IAMPro’26",
    place: "IEEE Computer Society Bangalore Chapter",
    text: "Worked on EEG preprocessing, cross-patient machine learning and explainable AI during the six-month Internship and Mentorship Program.",
  },
  {
    date: "Aug 2024 – Jun 2027 (expected)",
    title: "B.E. Computer Engineering (Honors)",
    place: "Marathwada Mitramandal’s Institute of Technology, Pune",
    text: "9.31/10 CGPA. Exploring backend engineering, cloud infrastructure and database systems.",
  },
  {
    date: "Feb – Jul 2025",
    title: "Full Stack Developer Intern",
    place: "Technoscripts Pvt. Ltd., Pune",
    text: "Worked with Java full-stack development, TypeScript, frontend build workflows, debugging and modular code organization.",
  },
  {
    date: "Jun 2021 – Aug 2024",
    title: "Diploma in Computer Engineering",
    place: "Government Polytechnic, Pune",
    text: "Graduated with 89.07%, building a foundation in practical software development and computer engineering.",
  },
];

const achievements = [
  {
    label: "SECOND PLACE",
    title: "CodeZila Hackathon",
    detail: "VIT Pune",
    color: "#cbd5e1",
  },
  {
    label: "BEST TEAM AWARD",
    title: "CodeVerse 24-Hour Hackathon",
    detail: "VIT Pune",
    color: "#fbbf24",
  },
  {
    label: "INTERNATIONAL FINALIST",
    title: "IEEE YESIST12 Maker Fair",
    detail: "Final held in Indonesia",
    color: "#a78bfa",
  },
  {
    label: "FIRST RUNNER-UP",
    title: "IEEE Field2Frame Challenge",
    detail: "Pune Region · 100+ teams",
    color: "#38bdf8",
  },
  {
    label: "GLOBAL TOP 1000",
    title: "IEEEXtreme 19.0",
    detail: "8,000+ teams across 75+ countries",
    color: "#2dd4bf",
  },
];

const leadership = [
  {
    title: "Cloud Domain Coordinator",
    organization: "IEEE Computer Society",
    date: "Through Oct 2026",
  },
  {
    title: "Student Branch Member",
    organization: "IEEE Student Branch · MMIT",
    date: "Oct 2025 – Oct 2026",
  },
  {
    title: "National-Level Competition Organizer",
    organization: "TechnoSci",
    date: "2026",
  },
  {
    title: "Core Committee Member",
    organization: "ASCODE · Government Polytechnic Pune",
    date: "2021 – 2024",
  },
  {
    title: "Panelist",
    organization: "IEEE AI Conclave",
    date: "",
  },
  {
    title: "SDLC Workshop Instructor",
    organization: "Workshop for junior students",
    date: "",
  },
];

const interests = [
  {
    symbol: "♞",
    name: "Chess",
    description: "1600-rated player; I enjoy strategy and calculation.",
  },
  {
    symbol: "01",
    name: "Gaming",
    description: "Competitive gaming and challenging digital experiences.",
  },
  {
    symbol: "02",
    name: "Cloud computing",
    description:
      "Exploring infrastructure, distributed systems and scalable applications.",
  },
  {
    symbol: "03",
    name: "Cinema",
    description: "Movies are best experienced on the big screen.",
  },
];

const opportunities = [
  "Full-time roles",
  "International opportunities",
  "Internships",
  "Freelancing",
  "Research collaborations",
  "Open-source contributions",
];

export default function ProfessionalProfile() {
  return (
    <section
      id="journey"
      className="professional-section"
      aria-labelledby="journey-heading"
    >
      {/* Section heading */}

      <div className="section-kicker">
        <span>04</span> / PROFESSIONAL IDENTITY
      </div>

      <h2 className="section-title" id="journey-heading">
        Beyond the
        <br />
        <span>interface.</span>
      </h2>

      <p className="section-description">
        Engineering is only one part of my story. Research, leadership,
        competition and curiosity shape the way I build.
      </p>

      {/* Professional identity */}

      <div className="profile-identity">
        {/* Professional photograph */}

        <div className="profile-portrait">
          <Image
            src={portrait}
            alt="Professional portrait of Shambhu Barangule"
            width={1101}
            height={1428}
            sizes="(max-width: 800px) 80vw, 360px"
            className="profile-photo"
            quality={85}
          />

          <div className="profile-photo-glow" aria-hidden="true" />

          <span className="profile-coordinate">FIG 03 / DIGITAL IDENTITY</span>
        </div>

        {/* Profile introduction */}

        <div className="profile-intro">
          <p className="profile-kicker">ENGINEER / RESEARCHER / BUILDER</p>

          <h3>Shambhu Barangule</h3>

          <p>
            Computer Engineering Honors student interested in backend
            engineering, cloud computing, distributed systems and applied
            research. I enjoy turning challenging ideas into practical software.
          </p>

          {/* Academic metrics */}

          <div className="profile-metrics">
            <div>
              <strong>
                <AnimatedCounter value={9.31} decimals={2} duration={1600} />
              </strong>

              <small>B.E. CGPA / 10</small>
            </div>

            <div>
              <strong>
                <AnimatedCounter
                  value={89.07}
                  decimals={2}
                  suffix="%"
                  duration={1800}
                />
              </strong>

              <small>DIPLOMA SCORE</small>
            </div>

            <div>
              <strong>2027</strong>
              <small>EXPECTED GRADUATION</small>
            </div>
          </div>

          {/* Availability */}

          <p className="profile-kicker">OPEN TO OPPORTUNITIES</p>

          <div className="profile-tags">
            {opportunities.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Career and education */}

      <div className="profile-subsection">
        <div className="profile-kicker">01 / CAREER & EDUCATION</div>

        <h3 className="profile-heading">My journey.</h3>

        <ol className="profile-timeline">
          {journey.map((entry) => (
            <li key={entry.title}>
              <div className="profile-date">{entry.date}</div>

              <article className="profile-timeline-card">
                <h4>{entry.title}</h4>

                <p className="profile-place">{entry.place}</p>

                <p>{entry.text}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>

      {/* Achievements */}

      <div className="profile-subsection" id="achievements">
        <div className="profile-kicker">02 / RECOGNITION</div>

        <h3 className="profile-heading">Hall of achievements.</h3>

        <div className="profile-awards">
          {achievements.map((award) => (
            <article
              key={award.title}
              className="profile-award"
              style={
                {
                  "--award-color": award.color,
                } as React.CSSProperties
              }
            >
              <div className="profile-award-symbol" aria-hidden="true">
                ✦
              </div>

              <div className="profile-award-label">{award.label}</div>

              <h4>{award.title}</h4>

              <p>{award.detail}</p>
            </article>
          ))}
        </div>
      </div>

      {/* Leadership and community */}

      <div className="profile-subsection" id="leadership">
        <div className="profile-kicker">03 / COMMUNITY & LEADERSHIP</div>

        <h3 className="profile-heading">Building together.</h3>

        <div className="profile-leadership">
          {leadership.map((role, index) => (
            <article key={role.title}>
              <span className="profile-index">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div>
                <h4>{role.title}</h4>

                <p>{role.organization}</p>
              </div>

              {role.date && (
                <span className="profile-role-date">{role.date}</span>
              )}
            </article>
          ))}
        </div>
      </div>

      {/* Personal interests */}

      <div className="profile-subsection">
        <div className="profile-kicker">04 / OFF THE CLOCK</div>

        <h3 className="profile-heading">Life beyond code.</h3>

        <div className="profile-interests">
          {interests.map((interest) => (
            <article key={interest.name}>
              <span aria-hidden="true">{interest.symbol}</span>

              <h4>{interest.name}</h4>

              <p>{interest.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
