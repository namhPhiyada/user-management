"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const http_exception_filter_1 = require("../../common/filters/http-exception.filter");
describe('GlobalExceptionFilter', () => {
    let filter;
    let mockResponse;
    let mockRequest;
    let mockHost;
    beforeEach(() => {
        filter = new http_exception_filter_1.GlobalExceptionFilter();
        mockResponse = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn().mockReturnThis(),
        };
        mockRequest = { url: '/api/user' };
        mockHost = {
            switchToHttp: jest.fn().mockReturnValue({
                getResponse: () => mockResponse,
                getRequest: () => mockRequest,
            }),
        };
    });
    it('should be defined', () => {
        expect(filter).toBeDefined();
    });
    it('should handle HttpException with string response', () => {
        const exception = new common_1.HttpException('Not Found', common_1.HttpStatus.NOT_FOUND);
        filter.catch(exception, mockHost);
        expect(mockResponse.status).toHaveBeenCalledWith(common_1.HttpStatus.NOT_FOUND);
        expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({
            statusCode: common_1.HttpStatus.NOT_FOUND,
            message: 'Not Found',
            path: '/api/user',
        }));
    });
    it('should handle HttpException with object response (validation errors)', () => {
        const exception = new common_1.BadRequestException(['name is required', 'age must be a number']);
        filter.catch(exception, mockHost);
        expect(mockResponse.status).toHaveBeenCalledWith(common_1.HttpStatus.BAD_REQUEST);
        expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({
            statusCode: common_1.HttpStatus.BAD_REQUEST,
            message: ['name is required', 'age must be a number'],
            path: '/api/user',
        }));
    });
    it('should handle unknown exceptions as 500 Internal Server Error', () => {
        const exception = new Error('Something broke');
        filter.catch(exception, mockHost);
        expect(mockResponse.status).toHaveBeenCalledWith(common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({
            statusCode: common_1.HttpStatus.INTERNAL_SERVER_ERROR,
            message: 'Internal server error',
            path: '/api/user',
        }));
    });
    it('should handle non-Error exceptions as 500', () => {
        filter.catch('string error', mockHost);
        expect(mockResponse.status).toHaveBeenCalledWith(common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({
            statusCode: common_1.HttpStatus.INTERNAL_SERVER_ERROR,
            message: 'Internal server error',
        }));
    });
    it('should include timestamp in response', () => {
        const exception = new common_1.HttpException('Test', common_1.HttpStatus.BAD_REQUEST);
        filter.catch(exception, mockHost);
        const jsonCall = mockResponse.json.mock.calls[0][0];
        expect(jsonCall.timestamp).toBeDefined();
        expect(new Date(jsonCall.timestamp).getTime()).not.toBeNaN();
    });
    it('should handle ConflictException (409)', () => {
        const exception = new common_1.HttpException('Email already exists', common_1.HttpStatus.CONFLICT);
        filter.catch(exception, mockHost);
        expect(mockResponse.status).toHaveBeenCalledWith(common_1.HttpStatus.CONFLICT);
        expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({
            statusCode: common_1.HttpStatus.CONFLICT,
            message: 'Email already exists',
        }));
    });
});
//# sourceMappingURL=http-exception.filter.spec.js.map