const UserTables = ({ usersData, deleteUser, editRow }) => {
  return (
    <div>
      <div>
        <table className="mt-5 w-full">
          <thead className="border">
            <tr>
              <th>NO</th>
              <th>Name</th>
              <th>Description</th>
              <th>Action</th>
              <th>Action2</th>
            </tr>
          </thead>
          <tbody>
            {usersData.length > 0 ? (
              usersData.map((user) => (
                <tr key={user.id} className="text-center">
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.username}</td>
                  <td>
                    <button onClick={() => editRow(user)}>Edit</button>
                  </td>
                  <td>
                    <button onClick={() => deleteUser(user.id)}>Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr colspan={3}>No data</tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserTables;
