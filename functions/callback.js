export async function onRequest(context){
 const url=new URL(context.request.url);
 const code=url.searchParams.get('code');
 const clientId=context.env.GITHUB_CLIENT_ID;
 const clientSecret=context.env.GITHUB_CLIENT_SECRET;
 if(!code||!clientId||!clientSecret) return new Response('Login failed.',{status:400});
 const res=await fetch('https://github.com/login/oauth/access_token',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({client_id:clientId,client_secret:clientSecret,code})});
 const data=await res.json();
 if(!data.access_token) return new Response('Login failed.',{status:400});
 const content=JSON.stringify({token:data.access_token,provider:'github'});
 const html=`<!doctype html><html><body><script>const receiveMessage=e=>{window.opener.postMessage('authorization:github:success:${content}',e.origin);setTimeout(()=>window.close(),300)};window.addEventListener('message',receiveMessage,false);window.opener.postMessage('authorizing:github','*');</script></body></html>`;
 return new Response(html,{headers:{'Content-Type':'text/html'}});
}
