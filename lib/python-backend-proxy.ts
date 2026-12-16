type Fetcher = typeof fetch;

export function normalizeBackendOrigin(value: string | undefined): URL | null {
  if (!value?.trim()) return null;
  const raw = value.trim();
  const candidate = raw.includes('://') ? raw : `http://${raw}`;
  try {
    const url = new URL(candidate);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) return null;
    return url;
  } catch {
    return null;
  }
}

export async function forwardToPython(
  request: Request,
  backendOrigin: string | undefined,
  accessToken: string | null,
  fetcher: Fetcher = fetch,
): Promise<Response> {
  const backend = normalizeBackendOrigin(backendOrigin);
  if (!backend) {
    return Response.json({ error: 'Python backend is not configured.' }, { status: 503 });
  }

  const incoming = new URL(request.url);
  const basePath = backend.pathname.replace(/\/+$/, '');
  const requestPath = incoming.pathname;
  const baseSegments = basePath.split('/').filter(Boolean);
  const requestSegments = requestPath.split('/').filter(Boolean);
  let overlap = Math.min(baseSegments.length, requestSegments.length);
  while (overlap > 0 && baseSegments.slice(-overlap).join('/') !== requestSegments.slice(0, overlap).join('/')) {
    overlap -= 1;
  }
  backend.pathname = `/${[...baseSegments, ...requestSegments.slice(overlap)].join('/')}`;
  backend.search = incoming.search;
  const headers = new Headers(request.headers);
  for (const name of ['host', 'cookie', 'content-length', 'connection']) headers.delete(name);
  // Some upstream hosting redirects strip Authorization on the redirected
  // request. Keep a server-to-server fallback header so the API can still
  // authenticate the same verified Supabase session.
  headers.delete('x-supabase-access-token');
  if (accessToken) {
    headers.set('authorization', `Bearer ${accessToken}`);
    headers.set('x-supabase-access-token', accessToken);
  }
  const method = request.method.toUpperCase();
  const body = method === 'GET' || method === 'HEAD' ? undefined : await request.arrayBuffer();
  try {
    // Do not let an upstream redirect silently turn a POST into a GET or
    // forward the user's bearer token to a different host.
    const upstream = await fetcher(backend, { method, headers, body, redirect: 'manual', cache: 'no-store' });
    if (upstream.status >= 300 && upstream.status < 400) {
      return Response.json(
        { error: 'Python backend redirected this request. Set the backend URL to its final public HTTPS origin.' },
        { status: 502 },
      );
    }
    const responseHeaders = new Headers(upstream.headers);
    for (const name of ['content-encoding', 'content-length', 'transfer-encoding', 'connection']) responseHeaders.delete(name);
    return new Response(method === 'HEAD' || upstream.status === 204 || upstream.status === 304 ? null : upstream.body, {
      status: upstream.status,
      statusText: upstream.statusText,
      headers: responseHeaders,
    });
  } catch {
    return Response.json({ error: 'Python backend is unavailable.' }, { status: 502 });
  }
}
