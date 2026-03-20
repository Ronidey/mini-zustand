import { useEffect } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Sidebar from "./components/Sidebar/Sidebar";
import { useStore } from "./store/store";

function App() {
  useEffect(() => {
    const id = window.setTimeout(() => {
      const users = [
        { name: "John", gender: "Male" },
        { name: "Shivani", gender: "female" },
      ];
      useStore.setState(() => ({ usersList: users }), false);
    }, 2000);

    return () => clearTimeout(id);
  }, []);

  return (
    <section id="center">
      <Header />
      <Hero />
      <Sidebar />
    </section>
  );
}

export default App;
