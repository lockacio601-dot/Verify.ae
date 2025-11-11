export default {
  async fetch(request, env, ctx) {
    const country = request.cf?.country || "??";

    // Chỉ cho phép UAE (AE)
    if (country !== "AE") {
      return new Response("Access restricted to UAE users only.", {
        status: 403,
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    }

    return env.ASSETS.fetch(request);
  }
}
