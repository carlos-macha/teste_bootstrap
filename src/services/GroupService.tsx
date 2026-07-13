import axios from "axios";
import type { Group } from "../models/Group";

const API_URL = "http://localhost:3000/grupos";

const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

export async function createGroup(
   descricao: string
): Promise<Group> {

    const response = await api.post<Group>("/", { DESCRICAO: descricao })

    return response.data
}

export async function getGroups(): Promise<Group[]> {

    const response = await api.get<Group[]>("/");

    return response.data;
}

export async function getGroupByCode(
    codigo: number
): Promise<Group | null> {

    const response = await api.get<Group>(`/${codigo}`);

    return response.data;
}

export async function deleteGroup(
    codigo: number
) {

    const response = await api.delete(`/${codigo}`);

    return response.data;
}

export async function updateGroup(
    codigo: number,
    group: Group
): Promise<Group> {

    const response = await api.put<Group>(`/${codigo}`, group);

    return response.data;
}