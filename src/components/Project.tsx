import blogapp from "../assets/images/blogg.png";
import movieManiac from "../assets/images/movieimage.png";
import signalist from "../assets/images/signalist.png";
import "../assets/styles/Project.scss";

function Project() {
  return (
    <div className="projects-container" id="projects">
      <h1> Projects</h1>
      <div className="projects-grid">
        <div className="project">
          <a
            href="https://stock-project-blue-two.vercel.app/"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src={signalist}
              className="zoom"
              alt="thumbnail"
              width="100%"
            />
          </a>
          <a
            href="https://stock-project-blue-two.vercel.app/"
            target="_blank"
            rel="noreferrer"
          >
            <h2>Signalist  App</h2>
          </a>
          <p>
            Architected a high-performance stock tracking platform using Next.js 16 and TypeScript for real-time market monitoring
            and analytics.
            Integrated Inngest to implement reliable serverless background jobs for automated daily market summaries and real-time price
            alerts.
            Designed scalable, reusable frontend components and optimized performance for fast data rendering and seamless user
            experience
          </p>
        </div>
        <div className="project">
          <a
            href="https://mern-blog-kc7p.onrender.com/"
            target="_blank"
            rel="noreferrer"
          >
            <img src={blogapp} className="zoom" alt="thumbnail" width="100%" />
          </a>
          <a
            href="https://mern-blog-kc7p.onrender.com/"
            target="_blank"
            rel="noreferrer"
          >
            <h2>Mern Blog App</h2>
          </a>
          <p>
            Developed a blog app that is used to create blogs like comment and
            interact and share information amoing various users ,includes google
            authentication{" "}
          </p>
        </div>
        <div className="project">
          <a
            href="https://movie-maniac.onrender.com/"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src={movieManiac}
              className="zoom"
              alt="thumbnail"
              width="100%"
            />
          </a>
          <a
            href="https://movie-maniac.onrender.com/"
            target="_blank"
            rel="noreferrer"
          >
            <h2> Movie Maniac </h2>
          </a>
          <p>
            Designed a movie application that categorizes movies based on
            popularity and other filters, with features to view detailed
            information such as ratings and reviews. Also implemented dark mode
            and Arabic style switching support.{" "}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Project;
