export default defineNitroPlugin(async (nitroApp) => {
  nitroApp.hooks.hook('beforeResponse', async (event) => {
    // Skip the auth endpoint itself to avoid infinite loop
    if (event.path === '/api/remote/auth/token') {
      return
    }

    const existingCookie = getCookie(event, 'auth')

    if (!existingCookie) {
      try {
        // Use full URL to bypass the request hook
        const data: string = await $fetch('/api/remote/auth/token');
        const { token } = JSON.parse(data);
        setCookie(event, 'auth', token)
      } catch (error) {
        console.error('Failed to fetch auth token:', error)
      }
    }
  })
})