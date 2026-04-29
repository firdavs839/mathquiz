import React, { useState } from "react";
import Login from "./pages/Login";
import MainMenu from "./pages/MainMenu";
import Quiz from "./pages/Quiz";

function App() {
  const [isAuth, setAuth] = useState(false);
  
  const [selectedLevel, setSelectedLevel] = useState(null);

  if (!isAuth) {
    return <Login onLogin={() => setAuth(true)} />;
  }

  if (selectedLevel) {
    return (
      <Quiz 
        level={selectedLevel} 
        onBack={() => setSelectedLevel(null)} 
      />
    );
  }

  return (
    <MainMenu onSelect={(lvl) => setSelectedLevel(lvl)} />
  );
}

export default App;