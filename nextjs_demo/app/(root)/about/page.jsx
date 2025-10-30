const about = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/albums");
  if (!response.ok) throw new Error("Failed to fetch data");

  const albums = await response.json();

  return (
    <div>
      {albums.map((album) => (
        <div>{album.title}</div>
      ))}
    </div>
  );
};

export default about;
