import { Link, useNavigate } from "react-router-dom";
import '../css/DashBoard.css';
import { useState } from "react";
import { useEffect } from "react";

function Dashboard() {
    const navigate = useNavigate();
    const [productlist,setproducts] = useState([]);

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };
    const fetchproducts = async () => {
        fetch("https://dummyjson.com/products")
        .then((res) => res.json())
        .then((data) => setproducts(data.products))
        .catch((err) => console.log('Error Fetching the Data'));
        
    }
    useEffect(() => {
        fetchproducts();
    },[]);
    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h2>Products Dashboard</h2>
                <nav className="dashboard-nav">
                    <Link to='/about'>About</Link>
                    <Link to='/contact'>Contact</Link>
                </nav>
                <button className="logout-btn" onClick={logout}>Logout</button>
            </header>
            <main className="dashboard-content">
                <h2>Welcome Back!</h2>                
                <h3 className="section-title">Featured Products</h3>
                <div className="products-grid">
                    {productlist.map((item) => (
                        <div key={item.id} className="product-card">
                            <img src={item.thumbnail} alt={item.title} className="product-image" />
                            <div className="product-info">
                                <h4>{item.title}</h4>
                                <p className="product-price">${item.price}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}

export default Dashboard;
