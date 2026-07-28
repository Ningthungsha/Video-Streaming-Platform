import "../App.css";

function Upload() {
  return (
    <div className="upload-page">
      <div className="upload-container">
        <h1>Upload Video</h1>
        <p>Share your content with the world.</p>

        <form>
          <input type="text" placeholder="Video Title" />
          <textarea placeholder="Description"></textarea>

          <select>
            <option>Movies</option>
            <option>TV Shows</option>
            <option>Anime</option>
            <option>Sports</option>
            <option>Music</option>
            <option>Gaming</option>
          </select>

          <input type="file" />
          <button type="submit">Upload</button>
        </form>
      </div>
    </div>
  );
}

export default Upload;