import { defineAppSetup } from '@slidev/types'

export default defineAppSetup(({ app }) => {
  app.config.globalProperties.$img = (path: string) => import.meta.env.BASE_URL + path
})
