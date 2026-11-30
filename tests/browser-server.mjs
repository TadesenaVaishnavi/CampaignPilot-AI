import {createServer} from '../server.mjs';import {mockFetch} from './fixture.mjs';createServer({key:'test-only',fetcher:mockFetch}).listen(8765,'127.0.0.1');
