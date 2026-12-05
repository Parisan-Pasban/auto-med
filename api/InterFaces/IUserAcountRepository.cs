using api.DTOs;
using api.Models;
using MongoDB.Driver;

namespace api.InterFaces;
    public interface IUserAcountRepository
    {
        public Task<LoggedInUserDto?> RegisterUserAsync(AppUser userInput, CancellationToken cancellationToken);
        public Task<LoggedInUserDto?> LoginUserAsync(LoginDto userInput, CancellationToken cancellationToken);
        public Task<DeleteResult?> DeleteUserByIdAsync(string userId, CancellationToken cancellationToken);
    }