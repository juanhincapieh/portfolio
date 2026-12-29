// The Worker's entry: Nitro's own, except that browsers never keep a 404.
// Nitro answers a missing build file with the one-year cache of the real ones, so a
// page opened while a deploy is still spreading would stay without its scripts.
import nitroWorker from 'nitropack/presets/cloudflare/runtime/cloudflare-module'

const worker = nitroWorker as typeof nitroWorker & {
    fetch: (...args: unknown[]) => Promise<Response>
}

export default {
    ...worker,
    async fetch(...args: unknown[]) {
        const response = await worker.fetch(...args)
        if (response.status !== 404) return response

        const headers = new Headers(response.headers)
        headers.set('Cache-Control', 'no-store')
        return new Response(response.body as BodyInit | null, {
            status: response.status,
            statusText: response.statusText,
            headers,
        })
    },
}
