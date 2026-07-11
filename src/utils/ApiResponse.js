//This is the standardized file that response should come in this particular way 

class Apiresponse {  // response class is not there therfore writting full class in this 
    constructor(
        statusCode,
        message = "Success",
        data

    ) {
        this.statusCode = statusCode
        this.message = message
        this.data = data
        this.success = statusCode < 400


    }

}
export default Apiresponse;