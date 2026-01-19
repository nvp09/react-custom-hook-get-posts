import { useNavigate, useParams } from "react-router-dom";
import useBlogPosts from "../hooks/useBlogPosts";

function ViewPostPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  // ===== ใช้ Custom Hook ตัวเดียวกับ Home =====
  const { posts, isError, isLoading } = useBlogPosts();

  const currentPost = posts.find(
    (post) => post.id === Number(id)
  );

  if (isLoading) return <h1>Loading ....</h1>;
  if (isError) return <h1>Request failed</h1>;
  if (!currentPost) return <h1>Post not found</h1>;

  return (
    <div>
      <h1>View Post Page</h1>

      {/* ===== Post ที่กำลังดู ===== */}
      <div className="view-post-container">
        <h2>{currentPost.title}</h2>
        <p>{currentPost.content}</p>
      </div>

      <hr />

      {/* ===== All Posts ===== */}
      <div className="show-all-posts-container">
        <h2>All Posts</h2>

        {posts.map((post) => (
          <div key={post.id} className="post">
            <h1>{post.title}</h1>
            <div className="post-actions">
              <button
                className="view-button"
                onClick={() => navigate(`/post/view/${post.id}`)}
              >
                View post
              </button>
            </div>
          </div>
        ))}
      </div>

      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewPostPage;
