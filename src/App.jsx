import "./App.css";
import MainContent from './components/MainContent.jsx';
import { Container } from "@mui/material";

function App() {
  return (
    <>
      <Container maxWidth="xl" style={{ paddingTop: "40px" }}>
        <MainContent />
      </Container>
    </>
  );
}

export default App;
