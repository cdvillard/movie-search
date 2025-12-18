<script lang="ts" setup>
    const foo = await useFetch('/api/remote/movies');
    // console.log(foo)
</script>

<template>
  <pre>
    {{ foo }}
  </pre>
</template>
