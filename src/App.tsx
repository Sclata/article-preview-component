import { Preview } from './components/Preview/Preview';
import './App.css';

function App() {
  return (
    <Preview
      heroImage='./images/drawers.jpg'
      title='Shift the overall look and feel by adding these wonderful touches to furniture in your home'
      description='Ever been in a room and felt like something was missing? Perhaps it felt slightly bare and uninviting. Ive got some simple tips to help you make any room feel complete.'
      authName='Michelle Appleton'
      pubDate={new Date('2020-06-28T00:00:00')}
      authPic='./images/avatar-michelle.jpg'
    ></Preview>
  );
}

export default App;
