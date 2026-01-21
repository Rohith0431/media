import { GoTrash } from "react-icons/go";
import Button from "./Button";
import ExpandablePanel from "./ExpandablePanel";
import AlbumsList from "./AlbumsList";
import { useThunk } from "../hooks/useThunk";
import { removeUser } from "../store";

function UsersListItem({ user }) {
  const [doRemoveUser, isRemovingUser, removeUserError] = useThunk(removeUser);

  const handleUserRemove = (e) => {
    e.stopPropagation();
    doRemoveUser(user);
  };

  const header = (
    <>
      <Button
        className="mr-3 rounded"
        onClick={handleUserRemove}
        loading={isRemovingUser}
        danger
      >
        <GoTrash />
      </Button>
      {removeUserError && (
        <div className="text-red-500">Error removing user ...</div>
      )}
      {user.name}
    </>
  );

  return (
    <ExpandablePanel header={header}>
      <AlbumsList user={user} />
    </ExpandablePanel>
  );
}

export default UsersListItem;
