export default defineEventHandler(async (event) => {
  const url = 'https://0kadddxyh3.execute-api.us-east-1.amazonaws.com';

  const path = event.path.replace(/^\/api\/remote\//, '');

  const auth = getCookie(event, 'auth');

  console.log({auth});

  const data = await $fetch(`${url}/${path}`, {
    headers: {
      "Authorization": `Bearer ${auth}`,
    }
  });

  return data;
})
