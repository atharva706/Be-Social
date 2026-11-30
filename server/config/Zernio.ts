import { Zernio } from '@zernio/node'

const getZernio = (): Zernio => {
    const key = process.env.ZERNIO_API_KEY;
    console.log("getZernio called, key:", key ? `${key.slice(0, 10)}...` : "MISSING/UNDEFINED");
    return new Zernio({
        apiKey: key,
        baseURL: "https://zernio.com/api"
    });
};

export default getZernio;
