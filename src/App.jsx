

// import Cards from "./component/data";
// import CardsContainer from "./component/cards";
// import ass from "./component/logincard";

import {Routes, Route } from "react-router-dom";
import Products from "./pages/Home";
import Productdetails from "./pages/Productdetails";
import NotFound from "./pages/NotFound";
// import "./app.css"


function App(){
    return(
        <>
      <Routes>  
        <Route path="/" element={<Products />}    />
        <Route path="/products/:id" element={<Productdetails />}  />
        <Route path="*" element={<NotFound/>}/>
      </Routes>
       
        </>
    )
}

export default App

// function App() {
//   return (
//     <div>
//       <CardsContainer>
//         <Cards
//         img="https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSCwCnjd8jj76CVAnQQglsd3iszpX2pjNNR75BUXzdGJNTCHyEvU9COVqcNOVtqQKzzS1GUl0Vofi9RY1vRfguJXewSAGJLTwqsHN_Iy4PLcNvClCyUqRG-9cOj-C9uNlXX9KbJMHzdXIkK&s=19"
//         name="layo"
//         role="software engineer"
//       />
//       <Cards
//         img="https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSCwCnjd8jj76CVAnQQglsd3iszpX2pjNNR75BUXzdGJNTCHyEvU9COVqcNOVtqQKzzS1GUl0Vofi9RY1vRfguJXewSAGJLTwqsHN_Iy4PLcNvClCyUqRG-9cOj-C9uNlXX9KbJMHzdXIkK&s=19"
//         name="layo"
//         role="software engineer"
//       />
//        <Cards
//         img="https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSCwCnjd8jj76CVAnQQglsd3iszpX2pjNNR75BUXzdGJNTCHyEvU9COVqcNOVtqQKzzS1GUl0Vofi9RY1vRfguJXewSAGJLTwqsHN_Iy4PLcNvClCyUqRG-9cOj-C9uNlXX9KbJMHzdXIkK&s=19"
//         name="layo"
//         role="software engineer"
//       />
//        <Cards
//         img="https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSCwCnjd8jj76CVAnQQglsd3iszpX2pjNNR75BUXzdGJNTCHyEvU9COVqcNOVtqQKzzS1GUl0Vofi9RY1vRfguJXewSAGJLTwqsHN_Iy4PLcNvClCyUqRG-9cOj-C9uNlXX9KbJMHzdXIkK&s=19"
//         name="layo"
//         role="software engineer"
//       />
//        <Cards
//         img="https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSCwCnjd8jj76CVAnQQglsd3iszpX2pjNNR75BUXzdGJNTCHyEvU9COVqcNOVtqQKzzS1GUl0Vofi9RY1vRfguJXewSAGJLTwqsHN_Iy4PLcNvClCyUqRG-9cOj-C9uNlXX9KbJMHzdXIkK&s=19"
//         name="layo"
//         role="software engineer"
//       />
//       </CardsContainer>
//     </div>
//   );
// }
// export default App;



