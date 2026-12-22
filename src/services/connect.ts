import { RevenexxException, Client, type Payload, UploadProgress } from '../client';
import type { Models } from '../models';


export class Connect {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Called by an app, with the platform's app context, for a connection its own manifest declares under `connections`. The tenant is the credential's; provider and scopes come from the declaration, and `scopes` can only narrow them. The answer is never cached by the gateway and carries `Cache-Control: no-store`.
     *
     * @param {string} params.key - The connection's `key` in the app's manifest.
     * @param {string[]} params.scopes - Only these of the declared scopes. Omit for all of them.
     * @throws {RevenexxException}
     * @returns {Promise<{}>}
     */
    connectCreateToken(params: { key: string, scopes?: string[] }): Promise<{}> {
        Client.onlyParams(arguments, ['key', 'scopes']);
        const key = params?.key;
        const scopes = params?.scopes;

        if (typeof key === 'undefined') {
            throw new RevenexxException('Missing required parameter: "key"');
        }

        const apiPath = '/v1/connect/tokens';
        const apiPayload: Payload = {};
        if (typeof key !== 'undefined') {
            apiPayload['key'] = key;
        }
        if (typeof scopes !== 'undefined') {
            apiPayload['scopes'] = scopes;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            "content-type": "application/json",
            "accept": "application/json",
        }

        return this.client.call(
            'post',
            uri,
            apiHeaders,
            apiPayload,
        );
    }
}
