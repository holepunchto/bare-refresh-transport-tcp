import connect from './lib/connect'
import listen from './lib/listen'

/** The path of `connect()`, for the generated entry of a development build to require. */
declare const client: string

export { client, connect, listen }
