export default function App() {
  return (
    <Post />
  );
}

function Post() {
  return (
    <ReactionBar onLike={() => alert('Liked')}
      onLaugh={() => alert('Laughed')}
      onLove={() => alert('Loved')} />
  );
}

function ReactionBar({ onLike, onLove, onLaugh }) {
  return (
    <div>
      <ReactionButton onClick={onLike}>You liked the post</ReactionButton>
      <ReactionButton onClick={onLove}>You loved the post</ReactionButton>
      <ReactionButton onClick={onLaugh}>You laughed at the post</ReactionButton>
    </div>
  );
}

function ReactionButton({ onClick, children }) {
  return (
    <button onClick={onClick}>{children}</button>
  );
} 
