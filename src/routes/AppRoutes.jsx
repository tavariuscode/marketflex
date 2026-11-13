import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "../components/pages/Home"
import Products from "../components/pages/Products"
import ProductsDetails from "../components/pages/ProductsDetails"
import NotFound from "../components/pages/NotFound"
import cadastro from "../components/pagesCadastro"

function AppRoutes() {

    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Home />} />
                <Route path="/produtos" element={<Products />} />
                <Route path="/p/:id" element={<ProductDetails />} />
                <Route path="/login" element={<login />} />
                <Route path="/cadastro" element={<Cadastro />} />

                <Route>
                    <Route path="/vendas" />
                </Route> 
            </Routes>
        </BrowserRouter>
    )

}