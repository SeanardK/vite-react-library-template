import { Card } from "@seanard/email-editor";
import "./App.css";

function App() {
  return (
    <>
      <Card
        title="Seanard"
        onClick={() => window.alert("Success Click Handling")}
      />
    </>
  );
}

export default App;
