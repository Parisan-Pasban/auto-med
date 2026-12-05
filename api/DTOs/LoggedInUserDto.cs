namespace api.DTOs;

public record LoggedInUserDto(
    string FirstName,
    string LastName,
    string Gender,
    string Token
);