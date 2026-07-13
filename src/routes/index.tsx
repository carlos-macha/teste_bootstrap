import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

const Home = lazy(() => import("../pages/home/Home"))
const ProdutoPagina = lazy(() => import("../pages/produtos/ProdutoPagina"))
const GrupoPagina = lazy(() => import("../pages/grupos/GrupoPagina"))

export default function RoutesApp() {
    return (
        <BrowserRouter>
            <Suspense>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/produto" element={<ProdutoPagina />} />
                    <Route path="/grupo" element={<GrupoPagina />} />
                </Routes>
            </Suspense>
        </BrowserRouter>
    )
}