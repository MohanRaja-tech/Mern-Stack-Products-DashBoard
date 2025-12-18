import {BrowserRouter,Routes, Route,Navigate} from 'react-router-dom';
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./DashBoard";
import About from "./About";
import Contact from "./Contact";

const ProtectedRoute = ({children}) => {
    const isAuth = localStorage.getItem("token");
    return isAuth ? children : <Navigate to="/" />;
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element = {<Login></Login>}></Route>
                <Route path = '/register' element = {<Register></Register>}></Route>

                <Route
                    path = '/dashboard'
                    element = {<ProtectedRoute><Dashboard/></ProtectedRoute>}
                ></Route>

                 <Route
                    path="/about"
                    element={<ProtectedRoute><About /></ProtectedRoute>}
                 />

                <Route
                    path="/contact"
                    element={<ProtectedRoute><Contact /></ProtectedRoute>}
                />
            </Routes>
        </BrowserRouter>
    )
  
}

export default App
