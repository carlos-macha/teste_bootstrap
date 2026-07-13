import axios from "axios";
import type { Product } from "../models/Product";

const API_URL = "http://localhost:3000/produtos";

const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

export async function createProduct(
    product: Product
): Promise<Product> {

    const response = await api.post<Product>("/", product);

    return response.data;
}

export async function getProductsByGroupRange(
    grupoInicial: number,
    grupoFinal: number
): Promise<Product[]> {

    const response = await api.get<Product[]>("/group-range", {
        params: {
            grupoInicial,
            grupoFinal,
        },
    });

    console.log("data:", response.data);

    return response.data;
}

export async function getProducts(): Promise<Product[]> {

    const response = await api.get<Product[]>("/");

    return response.data;
}

export async function getProductByCode(
    codigo: number
): Promise<Product | null> {

    const response = await api.get<Product>(`/${codigo}`);

    return response.data;
}

export async function deleteProduct(
    codigo: number
) {

    const response = await api.delete(`/${codigo}`);

    return response.data;
}

export async function updateProduct(
    codigo: number,
    product: Product
): Promise<Product> {

    const response = await api.put<Product>(`/${codigo}`, product);

    return response.data;
}