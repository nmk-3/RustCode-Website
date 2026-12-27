const titles = new Map([
  [400,"Bad request"],[403,"Access forbidden"],[404,"Page not found"],
  [405,"Method not allowed"],[429,"Too many requests"],[500,"Internal server error"],
  [502,"Bad gateway"],[503,"Service unavailable"],[504,"Gateway timeout"],
]);

async function errorResponse(request, env, status, original) {
  const headers = new Headers({
    "Content-Type":"text/html; charset=utf-8",
    "Cache-Control":"no-store",
    "X-Robots-Tag":"noindex",
  });
  if (status === 405) headers.set("Allow","GET, HEAD");
  const retryAfter = original?.headers.get("Retry-After");
  if (retryAfter && (status === 429 || status === 503)) headers.set("Retry-After",retryAfter);
  if (request.method === "HEAD") return new Response(null,{status,headers});
  try {
    const page = await env.ASSETS.fetch(new Request(new URL("/"+status,request.url),{method:"GET"}));
    if (page.ok && page.headers.get("Content-Type")?.includes("text/html")) {
      return new Response(page.body,{status,headers});
    }
  } catch {
    // Asset storage may itself be unavailable.
  }
  const title = titles.get(status);
  return new Response("<!doctype html><html lang=\"en\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>"+status+" "+title+" | RustCode</title><main><h1>"+status+" "+title+"</h1><p><a href=\"/\">Back to home</a></p></main></html>",{status,headers});
}

export default {
  async fetch(request,env) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return errorResponse(request,env,405);
    }
    const match = /^\/(400|403|404|405|429|500|502|503|504)(?:\.html|\/)?$/.exec(new URL(request.url).pathname);
    if (match) return errorResponse(request,env,Number(match[1]));
    try {
      const response = await env.ASSETS.fetch(request);
      if (titles.has(response.status) && response.status !== 404) {
        return errorResponse(request,env,response.status,response);
      }
      return response;
    } catch {
      return errorResponse(request,env,500);
    }
  },
};

