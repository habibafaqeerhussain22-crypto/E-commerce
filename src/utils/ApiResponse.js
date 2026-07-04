class ApiPesponse {
    constructor(statusCode, data, message = "Success") {
        this.statusCode = statusCode;
        this.data = data;
        this.message = message;
        this.success = statusCode < 400; // Agar status code 400 se chota hai (jaise 200, 201) to success true hogi
    }
}
export {ApiPesponse};