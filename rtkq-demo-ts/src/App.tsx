import React from "react";
import logo from "./logo.svg";
import "./App.css";
import {
  useCreatePostMutation,
  useGetPostsQuery,
} from "./services/jsonPlaceholderApi";

function App() {
  const [newPost, setNewPost] = React.useState({ title: "", body: "" });
  const { data, error, isLoading ,refetch} = useGetPostsQuery({});
  const [createPost, { isLoading: isCreating, error: createError }] =
    useCreatePostMutation();
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error occurred</div>;
  if (createError) return <div>Error occurred while creating a post</div>;
  const handleCreatePost = () => {
    createPost(newPost);
    refetch()
  };
  return (
    <div>
      <div>
        <div>
          <input
            type="text"
            placeholder="title..."
            onChange={(e) =>
              setNewPost((prev) => ({ ...prev, title: e.target.value }))
            }
          />
        </div>
        <div>
          <input
            type="text"
            placeholder="body..."
            onChange={(e) =>
              setNewPost((prev) => ({ ...prev, body: e.target.value }))
            }
          />
        </div>

        <div>
          <button onClick={handleCreatePost}>create post</button>
        </div>
      </div>
      {data?.map((post: { title: string }) => (
        <p>{post.title}</p>
      ))}
    </div>
  );
}

export default App;
