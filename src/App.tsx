import { Outlet } from "react-router";

function App() {
  return (
    <>
      <header><h2>Добро пожаловать на фанатскую страницу сериала "Рик и Морти"</h2></header>
      <Outlet />
    </>
  );
}

export default App;
