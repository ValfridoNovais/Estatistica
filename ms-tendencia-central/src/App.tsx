import Deck from './components/Deck';
import { slides } from './slides/SlideContents';

function App() {
  return (
    <div className="w-screen h-screen bg-black flex items-center justify-center font-sans overflow-hidden">
      <Deck slides={slides} />
    </div>
  );
}

export default App;
