declare const _default: () => {
    port: number;
    database: {
        uri: string;
    };
    jwt: {
        secret: string;
        expiresIn: string;
    };
    upload: {
        maxFileSize: number;
        path: string;
    };
};
export default _default;
