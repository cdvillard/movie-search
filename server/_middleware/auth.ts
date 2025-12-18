// export default defineEventHandler(async (event) => {
//   let tokenSet = false;

//   do {
//     const existingCookie = getCookie(event, 'auth')

//     if (!existingCookie) {
//       const data: string = await $fetch('/api/remote/auth/token');

//       const { token } = JSON.parse(data);
//       setCookie(event, 'auth', token)
//       tokenSet = true;
//     }
//   } while (!tokenSet);

// })
