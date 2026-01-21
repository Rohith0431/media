import { useEffect } from "react";
import { useSelector } from "react-redux";
import { fetchUsers, addUser } from "../store";
import Button from "./Button";
import Skeleton from "./Skeleton";
import UsersListItem from "./UsersListItem";
import { useThunk } from "../hooks/useThunk";

function UsersList() {
  const [dofetchUsers, isLoadingUsers, loadingUsersError] =
    useThunk(fetchUsers);

  const [doCreateUser, isCreatingUser, creatingUserError] = useThunk(addUser);

  const { data } = useSelector((state) => state.users);
  let content;

  useEffect(() => {
    dofetchUsers();
  }, [dofetchUsers]);

  const handleAddUser = () => {
    doCreateUser();
  };

  const renderUsers = data.map((user) => {
    return <UsersListItem key={user.id} user={user} />;
  });

  if (isLoadingUsers) {
    content = <Skeleton times={6} className="h-10 w-full" />;
  } else if (loadingUsersError) {
    content = <div>Error fetching data ...</div>;
  } else {
    content = renderUsers;
  }

  return (
    <div>
      <div className="flex flex-row justify-between items-center m-3">
        <h1 className="text-xl m-2">Users</h1>
        <Button
          primary
          onClick={handleAddUser}
          className="cursor-pointer"
          loading={isCreatingUser}
        >
          +Add User
        </Button>
        {creatingUserError && <div>Error creating user ...</div>}
      </div>
      {content}
    </div>
  );
}

export default UsersList;
