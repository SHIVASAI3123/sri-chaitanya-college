import { media } from '../../server/handler.js'

export const onRequest = ({ request, env }) => media(request, env)
