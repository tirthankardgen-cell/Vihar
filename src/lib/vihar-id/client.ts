import { getFirebase } from "@/lib/firebase/client";

export async function accountIdAction(action: string, data: Record<string, unknown>, expectedUid?: string) {
  const user = getFirebase().auth.currentUser;
  if (!user || (expectedUid && user.uid !== expectedUid)) throw new Error("Sign in to your Vihar ID first.");
  const response = await fetch(`/api/vihar-id/${action}`, { method: "POST", signal: AbortSignal.timeout(15_000), cache: "no-store", headers: { "Content-Type": "application/json", Authorization: `Bearer ${await user.getIdToken()}` }, body: JSON.stringify(data) });
  const result = await response.json();
  if (!response.ok) throw Object.assign(new Error(result.message), { code: result.error });
  if (getFirebase().auth.currentUser?.uid !== user.uid) throw new Error("The signed-in player changed. Open the game again.");
  return result;
}
