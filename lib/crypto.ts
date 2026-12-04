const ALGORITHM = "AES-GCM";
const KEY_HEX = process.env.NEXT_PUBLIC_PAYLOAD_KEY! // 64-char hex = 32 bytes

async function getKey() : Promise<CryptoKey> {
    const raw = Uint8Array.from(
         KEY_HEX.match(/.{2}/g)!.map((b) => parseInt(b, 16))
    );
    return crypto.subtle.importKey(
        "raw", raw, ALGORITHM, false, ["encrypt", "decrypt"]
    )
}

/** Encrypt a UTF-8 string → Base64(iv + ciphertext) */
export async function encryptPayload(plaintext: string): Promise<string> {
    const key = await getKey();
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encoded = new TextEncoder().encode(plaintext);
    const ciphertext = new Uint8Array(
        await crypto.subtle.encrypt({ name: ALGORITHM, iv }, key, encoded)
    )

    // Prepend IV so the receiver can extract it
    const combined = new Uint8Array(iv.length + ciphertext.length);
    combined.set(iv);
    combined.set(ciphertext, iv.length);

    return btoa(String.fromCharCode(...combined));
}

/** Decrypt Base64(iv + ciphertext) → UTF-8 string */
export async function decryptPayload(base64: string): Promise<string>{
    const key = await getKey();
    const combined = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));

    const iv = combined.slice(0, 12);
    const ciphertext = combined.slice(12);

    const decrypted = await crypto.subtle.decrypt(
        {name : ALGORITHM, iv},
        key, ciphertext
    );
    return new TextDecoder().decode(decrypted);
}