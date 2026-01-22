import { useFetchAlbumsQuery, useAddAlbumMutation } from "../store";
import Skeleton from "./Skeleton";
import ExpandablePanel from "./ExpandablePanel";
import Button from "./Button";
import AlbumsListItem from "./AlbumsListItem";

function AlbumsList({ user }) {
  const { data, error, isFetching } = useFetchAlbumsQuery(user);
  const [addAlbum, results] = useAddAlbumMutation();

  const handleAddAlbum = () => {
    addAlbum(user);
  };

  let content;

  if (isFetching) {
    content = <Skeleton times={3} className="h-10 w-full" />;
  } else if (error) {
    content = <div>Error loading albums.</div>;
  } else {
    content = data.map((album) => {
      return <AlbumsListItem key={album.id} album={album} />;
    });
  }

  return (
    <div>
      <div className="flex flex-row items-center m-2 justify-between">
        <h3 className="test-lg font-bold">Albums for {user.name}</h3>
        <Button
          loading={results.isFetching}
          onClick={handleAddAlbum}
          className="ml-3"
          primary
        >
          + Add Album
        </Button>
      </div>
      <div className="space-y-2">{content}</div>
    </div>
  );
}

export default AlbumsList;
