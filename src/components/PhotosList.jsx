import PhotosListItem from "./PhotosListItem";
import Button from "./Button";
import Skeleton from "./Skeleton";
import { useFetchPhotosQuery, useAddPhotoMutation } from "../store";

function PhotosList({ album }) {
  const { data: photos, error, isFetching } = useFetchPhotosQuery(album);
  const [addPhoto, results] = useAddPhotoMutation();

  const handleAddPhoto = () => {
    addPhoto(album);
  };

  let content;

  if (isFetching) {
    content = <Skeleton times={3} className="h-10 w-full" />;
  } else if (error) {
    content = <div>Error loading photos.</div>;
  } else {
    content = photos.map((photo) => {
      return <PhotosListItem key={photo.id} photo={photo} />;
    });
  }

  return (
    <div>
      <div className="flex flex-row items-center m-2 justify-between">
        <h3 className="text-lg font-bold">PhotosList of ${album.title}</h3>
        <Button
          loading={results.isFetching}
          onClick={handleAddPhoto}
          className="ml-3"
          primary
        >
          + Add Photo
        </Button>
      </div>
      <div className="mx-8 flex flex-row flex-wrap justify-center">
        {content}
      </div>
    </div>
  );
}

export default PhotosList;
