import Button from "./Button";
import ExpandablePanel from "./ExpandablePanel";
import {
  useRemoveAlbumMutation,
  useRemoveAllPhotosByAlbumMutation,
} from "../store";
import { GoTrash } from "react-icons/go";
import PhotosList from "./PhotosList";

function AlbumsListItem({ album }) {
  const [removeAlbum, results] = useRemoveAlbumMutation();
  const [removeAllPhotosByAlbum] = useRemoveAllPhotosByAlbumMutation();
  const handleDeleteAlbum = () => {
    removeAllPhotosByAlbum(album);
    removeAlbum(album);
  };

  const header = (
    <>
      <Button
        className="mr-3 cursor-pointer"
        danger
        onClick={handleDeleteAlbum}
        loading={results.isLoading}
      >
        <GoTrash />
      </Button>
      {album.title}
    </>
  );

  return (
    <ExpandablePanel header={header}>
      <PhotosList album={album} />
    </ExpandablePanel>
  );
}

export default AlbumsListItem;
