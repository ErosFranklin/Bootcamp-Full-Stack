export class HttpException extends Error{
    constructor(
        message: string,
        public statusCode: number,
        public errors: string[]=[]
    ){
        super(message)
        this.name = "HttpException"
    }

    toJson() {
        return {
            message: this.message,
            statusCode: this.statusCode,
            errors: this.errors
        }
    }
}

export class BadRequestException extends HttpException{
    constructor(...errors:string[]){
        super("BadRequestException", 400, errors)
    }
}

export class NotFoundException extends HttpException{
    constructor(...errors:string[]){
        super("NotFoundException", 404, errors)
    }
}

export class ConflictException extends HttpException{
    constructor(...errors:string[]){
        super("ConflictException", 409, errors)
    }
}

export class InternalServerErrorException extends HttpException{
    constructor(){
        super("InternalServerErrorException", 500, ["Ops, something went wrong"])
    }
}