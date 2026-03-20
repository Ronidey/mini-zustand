import { useStore } from "../../store/store";

const Sidebar = () => {
  const usersList = useStore((state) => state.usersList);

  return (
    <div>
      {usersList.length === 0 ? (
        "Loading..."
      ) : (
        <ul>
          {usersList.map((item) => (
            <li key={item.name}>
              {item.name} ({item.gender})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Sidebar;
