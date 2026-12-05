using api.DTOs;
using api.Models;
using MongoDB.Driver;

namespace api.InterFaces;
    public interface IDoctorAccountRepository
    {
        public Task<LoggedInDoctorDto?> RegisterDoctorAsync(AppDoctor userInput, CancellationToken cancellationToken);
        public Task<LoggedInDoctorDto?> LoginDoctorAsync(LoginDto userInput, CancellationToken cancellationToken);
        public Task<DeleteResult?> DeleteUserByIdAsync(string userId, CancellationToken cancellationToken);
    }