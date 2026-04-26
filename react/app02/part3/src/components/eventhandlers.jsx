function Button({ onClick, children }) {
  retunr(
    <button onClick={onClick}>{children}</button>
  );
}
const PlayButton = (movieName) => {
  function handlePlayClick() {
    alert('Playing ${movieName}!');
  }
  return (
    <Button onClick={handlePlayClick}>Play "{movieName}"</Button>
  );
}

const UploadButton = () => {
  return (
    <Button onClick={() => alert('Uploding...')}>Upload Image</Button>
  );
}

export default function Toolbar() {
  return (
    <div>
      <PlayButton movieName="Interstellar" />
      <UploadButton />
    </div>
  )
}
