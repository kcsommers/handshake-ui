import { HandshakeSDK } from "@kcsommers/handshake-sdk";
import { error } from "@sveltejs/kit";
import { API_BASE_URL, HANDSHAKE_API_KEY } from "$env/static/private";

const handshakeClient = new HandshakeSDK(HANDSHAKE_API_KEY, API_BASE_URL);

export const load = async () => {
  try {
    const response = await handshakeClient.students.list();
    return { students: response.data };
  } catch {
    error(404, "Not found");
  }
};
