import { ExperienceEntry } from "./components/ExperienceEntry.jsx";
import { PortfolioTabs } from "./components/PortfolioTabs.jsx";
import { PublicationEntry } from "./components/PublicationEntry.jsx";
import { bio, experience, presentations, publications, teaching } from "./homepage-content.js";
import { renderPage } from "./render-page.jsx";
import "./homepage.css";

function Profile() {
  return (
    <header>
      <span className="image avatar">
        <img src="/assets/img/personal_image.jpeg" alt="Jenna Kang" />
      </span>
      <h1>Jenna Kang</h1>
      <a href="mailto:jennakang@nyu.edu">jennakang@nyu.edu</a>
      <br />
      <a href="/assets/pdfs/jennakangcv.pdf" target="_blank" rel="noopener" className="btn">
        <i className="fas fa-file-alt" aria-hidden="true" /> CV
      </a>
      <br /><br />
      Ph.D. Student
      <br />
      New York University
      <br />
      <span className="image logo">
        <img src="/assets/img/NYU.png" alt="New York University logo" />
      </span>
      <br /><br />
      B.S. in CS @ Georgia Institute of Technology
      <br />
      <span className="image logo">
        <img src="/assets/img/GT.png" alt="Georgia Institute of Technology logo" />
      </span>
      <br /><br />
    </header>
  );
}

function ProfileLinks() {
  return (
    <footer>
      <div className="social-icons">
        <a href="https://www.linkedin.com/in/jennakangg/" target="_blank" rel="noopener" aria-label="LinkedIn">
          <i className="fab fa-linkedin-in" aria-hidden="true" />
        </a>
        <a href="https://scholar.google.com/citations?user=-dM0X8oAAAAJ&hl=en" target="_blank" rel="noopener" aria-label="Google Scholar">
          <i className="ai ai-google-scholar" style={{ fontSize: "1.6rem" }} aria-hidden="true" />
        </a>
      </div>
      <br /><br /><br />
    </footer>
  );
}

function PublicationList({ items }) {
  return (
    <ul className="entry-list">
      {items.map((paper) => <PublicationEntry key={paper.title} {...paper} />)}
    </ul>
  );
}

const sections = [
  {
    id: "about-me",
    title: "About Me",
    anchors: ["work-experience"],
    content: (
      <>
        {bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <h2 id="work-experience" className="portfolio-experience-heading">Work Experience</h2>
        <ul className="entry-list">
          {experience.map((job) => <ExperienceEntry key={job.dates} {...job} />)}
        </ul>
      </>
    )
  },
  {
    id: "publications",
    title: "Publications",
    content: <PublicationList items={publications} />
  },
  {
    id: "posterspresentations",
    title: "Posters/Presentations",
    content: <PublicationList items={presentations} />
  },
  {
    id: "teaching",
    title: "Teaching",
    content: (
      <ul>
        {teaching.map((course) => <li key={course}>{course}, <strong>Teaching Assistant</strong></li>)}
      </ul>
    )
  }
];

function Homepage() {
  return (
    <div className="wrapper">
      <Profile />
      <main className="portfolio">
        <PortfolioTabs sections={sections} />
      </main>
      <ProfileLinks />
    </div>
  );
}

renderPage(<Homepage />);
