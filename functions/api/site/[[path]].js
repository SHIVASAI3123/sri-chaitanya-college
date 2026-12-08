import { api } from '../../../server/handler.js'

export const onRequest = ({ request, env }) => api(request, env)
