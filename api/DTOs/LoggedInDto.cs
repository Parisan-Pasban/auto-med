namespace api.DTOs;

public record LoggedInDto(
    string FirstName,
    string LastName,
    string Gender,
    string Token
);