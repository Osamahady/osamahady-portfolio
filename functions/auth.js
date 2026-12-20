export async function onRequest(context){
 const url=new URL(context.request.url);
 const clientId=context.env.GITHUB_CLIENT_ID;
 if(!clientId) return new Response('Dashboard login is not configured yet.',{status:500});
 const redirectUri=url.origin+'/callback';
 const authUrl='https://github.com/login/oauth/authorize?client_id='+encodeURIComponent(clientId)+'&redirect_uri='+encodeURIComponent(redirectUri)+'&scope=repo%20user';
 return Response.redirect(authUrl,302);
}
