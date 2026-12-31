export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // API de synchronisation partagée pour tous les PC (Ayoub, Soufiane, TMAN)
    if (url.pathname === "/api/state") {
      if (request.method === "GET") {
        const data = await env.PMO_KV.get("pmo_state");
        return new Response(data || "null", {
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-store"
          }
        });
      }

      if (request.method === "POST") {
        const body = await request.text();
        await env.PMO_KV.put("pmo_state", body);
        return new Response(JSON.stringify({ ok: true, updatedAt: Date.now() }), {
          headers: { "Content-Type": "application/json" }
        });
      }

      return new Response("Method not allowed", { status: 405 });
    }

    // Tout le reste sert /public/index.html
    return env.ASSETS.fetch(request);
  }
};
