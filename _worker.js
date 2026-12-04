export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get("content-type") || "";

    if (!contentType.includes("text/html")) {
      return response;
    }

    const url = new URL(request.url);
    const isHome = url.pathname === "/" || url.pathname === "/index.html";

    if (!isHome) {
      return response;
    }

    return new HTMLRewriter()
      .on("title", {
        element(element) {
          element.setInnerContent("Borneo Wildlife Expeditions | Borneo Wild Capture");
        },
      })
      .on('meta[property="og:title"]', {
        element(element) {
          element.setAttribute("content", "Borneo Wildlife Expeditions | Borneo Wild Capture");
        },
      })
      .on('meta[name="twitter:title"]', {
        element(element) {
          element.setAttribute("content", "Borneo Wildlife Expeditions | Borneo Wild Capture");
        },
      })
      .on('meta[name="application-name"]', {
        element(element) {
          element.setAttribute("content", "Borneo Wild Capture");
        },
      })
      .on('meta[property="og:site_name"]', {
        element(element) {
          element.setAttribute("content", "Borneo Wild Capture");
        },
      })
      .transform(response);
  },
};
