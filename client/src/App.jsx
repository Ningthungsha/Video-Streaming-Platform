import  {useState } from "react";
import "./App.css";
import {useNavigate} from "react-router-dom";

function App() {

  const navigate = useNavigate();

  const [search, setSearch] = useState ("");
  
  const [videos, setVideos] = useState([
  {
    title: "Exploring the Mountains",
    creator: "Adventure World",
    views: "1.2M Views • 2 days ago",
    likes:0,
  },
  {
    title: "Web Development Course",
    creator: "Code Academy",
    views: "850K Views • 5 days ago",
    likes:0,
  },
  {
    title: "Top Gaming Highlights",
    creator: "Gaming Hub",
    views: "2.5M Views • 1 week ago",
    likes:0,
  },
  {
    title: "Relaxing Music Playlist",
    creator: "Music Studio",
    views: "950K Views • 3 days ago",
    likes:0,
  },
]);
const filteredVideos = videos.filter((video) =>
  video.title.toLowerCase().includes(search.toLowerCase())
);

const likeVideo = (index) => {
  const updatedVideos = [...videos];
  updatedVideos[index].likes++;
  setVideos(updatedVideos);
};

const handleSearch = () => {
  const videoSection = document.getElementById("videos");

  if (videoSection) {
    videoSection.scrollIntoView({
      behavior: "smooth"
    });
  }
};

  return (
    <>
      <header>
        <div className="logo">
          RoelStream
        </div>

        <nav>
          <ul>
            <li><a href="#home" onClick ={(e) => {
              e.preventDefault();
              document.getElementById("home").scrollIntoView ({ 
                behavior: "smooth"
              });
            } } >home</a></li>
            <li> <a href="#category" onClick ={(e) => {
              e.preventDefault();
              document.getElementById("category").scrollIntoView ({ 
                behavior: "smooth"
              });
            } } > Categories </a></li>
            <li> <a href="#trending" onClick ={(e) => {
              e.preventDefault();
              document.getElementById("trending").scrollIntoView ({ 
                behavior: "smooth"
              });
            } } > Trending </a></li>

            <li><a href="#Upload" onClick ={(e) => {
              e.preventDefault();
              document.getElementById("upload").scrollIntoView ({ 
                behavior: "smooth"
              }); 
            }} >upload</a> </li>
          </ul>
        </nav>

        <div className="search-box">
          <input type="text" placeholder="Search videos" value ={search} onChange={(e)=> setSearch(e.target.value)} />
          <button onClick ={handleSearch} >Search</button>
        </div>
       <div>
        <button
className="login-btn"
onClick={() => navigate("/login")}
> Login
</button>
   <button
className="signup-btn"
onClick={() => navigate("/signup")}
> Sign Up
</button>
</div>
      </header>
      <section id="home" className="hero">

  <div className="hero-text">
    <h1>Discover The Future of Streaming</h1>

    <p>
      Experience seamless streaming, endless entertainment,
      discover new creators and immersive viewing—all in one platform.
    </p>
       <button className="get-started" onClick={() => alert("Get Started clicked")}>Get Started</button>
      <button className="publish-btn"  onClick={() => alert("Publish clicked")}> Publish</button>
  </div>
</section>


<section id="category" className="categories-section">
  <h2 className="section-title">Explore Categories</h2>
  <p className="category-description">
  Browse your favorite content from different categories.
</p>
<div className="category-grid">

  <div className="category-card">
    <div className="icon">🎬</div>
    <h3>Movies</h3>
    <p>Watch blockbuster movies.</p>
  </div>

  <div className="category-card">
    <div className="icon">📺</div>
    <h3>TV Shows</h3>
    <p>Popular TV series and dramas.</p>
  </div>

  <div className="category-card">
    <div className="icon">🎵</div>
    <h3>Music</h3>
    <p>Enjoy your favorite songs.</p>
  </div>

  <div className="category-card">
    <div className="icon">🎮</div>
    <h3>Gaming</h3>
    <p>Latest gaming videos.</p>
  </div>

  <div className="category-card">
    <div className="icon">📚</div>
    <h3>Education</h3>
    <p>Learn something new every day.</p>
  </div>

  <div className="category-card">
    <div className="icon">⚽</div>
    <h3>Sports</h3>
    <p>Watch live and highlights.</p>
  </div>

</div>
</section>

<section id="trending" className="trending-section">
<div id="trending" className="Trending Now">
<h2 className ="section-title">Recommended For You</h2>
<p className="section-subtitle">Most Watch Today.</p>
</div>
<section id="videos" className="videos">
  {filteredVideos.map((video, index) => (
    <div className="video-card" key={index}>
      <h3>{video.title}</h3>
      <p>{video.creator}</p>
      <span>{video.views}</span>
      <button
      className ="like-btn" onClick={()=> likeVideo(index)} >🤍Like ({video.likes})</button>
    </div>
  ))}
  </section>
<section id="upload" className="upload-page">
        <div className="upload-container">
          <h1>Upload Your Video</h1>
          <p>Share your content with RoelStream.</p>
      <form 
  onSubmit={(e) => {
    e.preventDefault();
    alert("Video uploaded successfully!");
  }}
>
  <input type="text" placeholder="Enter video title" />

  <textarea placeholder="Write a short description"></textarea>

  <input type="file" />

  <button type="submit">Upload Video</button>
</form>
        </div>
      </section>
</section>
<footer>
  <p>© 2026 RoelStream. All Rights Reserved</p>
</footer>
 </>
  );
}

export default App; 