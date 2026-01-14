import { ErrorHandler, Injectable } from "@angular/core";
import { LoggingService } from "@shared/services/logging.service";

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {

    constructor(private logginService: LoggingService) { }
    handleError(error: any): void {
        this.logginService.logError(error);
    }

}