// Rett inn i MinBiz fra Min dag, uten ny innlogging (30.11.2026).
//
// Min dag (my.voteapp.eu) og MinBiz (my.bizplanpilot.com) bruker samme brukerkonto, men innloggingen
// lagres per nettadresse. Når en innlogget person trykker en MinBiz-lenke i Min dag:
//   1. Min dag sender sin egen innlogging hit (Authorization: Bearer <access_token>).
//   2. Funksjonen sjekker at innloggingen er gyldig, og lager en engangskode for akkurat den personen.
//      Ingen e-post sendes.
//   3. Min dag åpner my.bizplanpilot.com/app.html#mindag=<kode>, og MinBiz bytter koden mot sin egen økt.
// Koden kan brukes én gang og varer høyst en time. MinBiz får sin egen økt, så de to sidene logger ikke
// hverandre ut når innloggingen fornyes. Ingenting lagres eller spores her.
import { createClient } from "jsr:@supabase/supabase-js@2";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const TILLATTE = ["https://my.voteapp.eu", "https://test.voteapp.eu", "http://localhost:8080", "http://127.0.0.1:8080"];

function cors(origin: string | null) {
  const o = origin && TILLATTE.includes(origin) ? origin : TILLATTE[0];
  return {
    "Access-Control-Allow-Origin": o,
    "Access-Control-Allow-Headers": "content-type, apikey, authorization, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

function svar(body: unknown, status: number, origin: string | null) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors(origin), "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
  if (req.method !== "POST") return svar({ feil: "Bare POST" }, 405, origin);
  if (!origin || !TILLATTE.includes(origin)) return svar({ feil: "Ukjent side" }, 403, origin);

  const auth = req.headers.get("authorization") || "";
  const token = auth.replace(/^Bearer\s+/i, "").trim();
  if (!token) return svar({ feil: "Ikke innlogget" }, 401, origin);

  const { data: u, error: uErr } = await db.auth.getUser(token);
  if (uErr || !u?.user?.email) return svar({ feil: "Ikke innlogget" }, 401, origin);

  const { data, error } = await db.auth.admin.generateLink({ type: "magiclink", email: u.user.email });
  const kode = data?.properties?.hashed_token;
  if (error || !kode) return svar({ feil: "Kunne ikke lage inngang" }, 500, origin);

  return svar({ kode }, 200, origin);
});
