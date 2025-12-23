import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import React, {useState} from 'react';
import Alert from './components/Alert';
//import About from './components/About';
//import{Routes,Route} from 'react-router-dom';

function App() {
  const [mode, setmode] = useState(`light`);
  const [alert, setAlert] = useState(null);
  const showAlert = (message, type)=>{
    setAlert({
      msg: message,
      type: type
    });
  };
  const toggleMode = ()=>{
    if(mode === 'light'){
      setmode ('dark');
      document.body.style.backgroundColor = '#042743';
      showAlert("Dark mode has been enabled","success");
      document.title = 'TextUtils - Dark Mode';
    }
    else{
      setmode ('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light mode has been enabled","success");
      document.title = 'TextUtils - Light Mode';
    }
  };
  const capitalize = (word) => {
    if (word===null) return '';
    return word.charAt(0).toUpperCase() + word.slice(1);
  };
  return (
     <>
      <Navbar title="TextUtils" mode={mode} toggleMode={toggleMode} />
      <Alert alert={alert} />

      <div className="container my-3">
        {/*<Routes>*/}
          {/*<Route path="/" element=*/}{<TextForm heading="Enter text" mode={mode} />} {/*/>*/}
          {/*<Route path="/about" element={<About />} />*/}
        {/*</Routes>*/}
      </div>
    </>
  );
}

export default App;
