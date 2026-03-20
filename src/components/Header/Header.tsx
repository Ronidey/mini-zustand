import { useEffect, useState } from "react";
import { useStore } from "../../store/store";

const Header = () => {
  const [searchKeys, setSearchKeys] = useState("");

  useEffect(() => {
    const id = setTimeout(() => {
      useStore.setState({ search: searchKeys });
    }, 500);

    return () => clearInterval(id);
  }, [searchKeys]);

  return (
    <div>
      <div>Sopify</div>
      <div>
        <input
          type="search"
          value={searchKeys}
          onChange={(e) => setSearchKeys(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Header;
