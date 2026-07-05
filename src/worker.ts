interface Env {
  ASSETS: Fetcher;
}

const CANONICAL_HOST = 'azicra.com';

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const host = url.hostname.replace(/^www\./, '');

    if (host === CANONICAL_HOST && (url.hostname.startsWith('www.') || url.protocol === 'http:')) {
      url.hostname = CANONICAL_HOST;
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
