
package com.dbms.cineshow.exception;

import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.Map;

import jakarta.servlet.http.HttpServletRequest;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.dbms.cineshow.dto.common.ApiErrorResponse;

@RestControllerAdvice
public class GlobalExceptionHandler {

    private ApiErrorResponse createResponse(
            HttpStatus status,
            String message,
            String path,
            Map<String, String> details) {

        return new ApiErrorResponse(
                Instant.now(),
                status.value(),
                status.getReasonPhrase(),
                message,
                path,
                details
        );
    }

    // Resource not found: 404
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ApiErrorResponse> handleNotFound(
            ResourceNotFoundException ex,
            HttpServletRequest request) {

        HttpStatus status = HttpStatus.NOT_FOUND;

        return ResponseEntity.status(status).body(
                createResponse(
                        status,
                        ex.getMessage(),
                        request.getRequestURI(),
                        Map.of()
                )
        );
    }

    // Duplicate resource: 409
    @ExceptionHandler({
        DuplicateResourceException.class,
        DataIntegrityViolationException.class
    })
    public ResponseEntity<ApiErrorResponse> handleConflict(
            Exception ex,
            HttpServletRequest request) {

        HttpStatus status = HttpStatus.CONFLICT;

        String message = ex instanceof DuplicateResourceException
                ? ex.getMessage()
                : "The requested operation conflicts with existing data";

        return ResponseEntity.status(status).body(
                createResponse(
                        status,
                        message,
                        request.getRequestURI(),
                        Map.of()
                )
        );
    }

    // Invalid login credentials: 401
    @ExceptionHandler(AuthenticationException.class)
    public ResponseEntity<ApiErrorResponse> handleAuthentication(
            AuthenticationException ex,
            HttpServletRequest request) {

        HttpStatus status = HttpStatus.UNAUTHORIZED;

        return ResponseEntity.status(status).body(
                createResponse(
                        status,
                        "Invalid email or password",
                        request.getRequestURI(),
                        Map.of()
                )
        );
    }

    // Invalid request DTO: 400
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiErrorResponse> handleValidation(
            MethodArgumentNotValidException ex,
            HttpServletRequest request) {

        Map<String, String> errors = new LinkedHashMap<>();

        for (FieldError error :
                ex.getBindingResult().getFieldErrors()) {

            errors.putIfAbsent(
                    error.getField(),
                    error.getDefaultMessage()
            );
        }

        HttpStatus status = HttpStatus.BAD_REQUEST;

        return ResponseEntity.status(status).body(
                createResponse(
                        status,
                        "Validation failed",
                        request.getRequestURI(),
                        errors
                )
        );
    }

    // Invalid JSON or unreadable request body: 400
    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ApiErrorResponse> handleUnreadableBody(
            HttpMessageNotReadableException ex,
            HttpServletRequest request) {

        HttpStatus status = HttpStatus.BAD_REQUEST;

        return ResponseEntity.status(status).body(
                createResponse(
                        status,
                        "Invalid request body",
                        request.getRequestURI(),
                        Map.of()
                )
        
        );
    }


    @ExceptionHandler(CreationFailedException.class)
    public ResponseEntity<ApiErrorResponse> handleCreationFailed(
            CreationFailedException ex,
            HttpServletRequest request) {

        HttpStatus status = HttpStatus.INTERNAL_SERVER_ERROR;

        return ResponseEntity.status(status).body(
                createResponse(
                        status,
                        ex.getMessage(),
                        request.getRequestURI(),
                        Map.of()
                )
        );
    }

    // Illegal Argument
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<ApiErrorResponse> handleIllegalArgument(
            IllegalArgumentException ex,
            HttpServletRequest request) {

        HttpStatus status = HttpStatus.BAD_REQUEST;

        return ResponseEntity.status(status).body(
                createResponse(
                        status,
                        ex.getMessage(),
                        request.getRequestURI(),
                        Map.of()
                )
        );
    }

    @ExceptionHandler(BookingFailedException.class)
    public ResponseEntity<ApiErrorResponse> handleFailedBooking(
            BookingFailedException ex,
            HttpServletRequest request) {

        HttpStatus status = HttpStatus.BAD_REQUEST;

        return ResponseEntity.status(status).body(
                createResponse(
                        status,
                        ex.getMessage(),
                        request.getRequestURI(),
                        Map.of()
                )
        );
    }

    // Unexpected errors: 500
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiErrorResponse> handleUnexpected(
            Exception ex,
            HttpServletRequest request) {

        HttpStatus status = HttpStatus.INTERNAL_SERVER_ERROR;

        return ResponseEntity.status(status).body(
                createResponse(
                        status,
                        "An unexpected server error occurred",
                        request.getRequestURI(),
                        Map.of()
                )
        );
    }
}
