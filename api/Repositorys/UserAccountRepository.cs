using api.DTOs;
using api.InterFaces;
using api.Models;
using api.Settings;
using MongoDB.Driver;

namespace api.Repositorys;

public class UserAccountRepository : IUserAcountRepository
{
    #region dependency injections
    private readonly IMongoCollection<AppUser> _collection;
    private readonly ITokenService _tokenService;

    // constructor - dependency injections
    public UserAccountRepository(IMongoClient client, IMongoDbSettings dbSettings, ITokenService tokenService)
    {
        var dbName = client.GetDatabase(dbSettings.DatabaseName);
        _collection = dbName.GetCollection<AppUser>("users");
        _tokenService = tokenService;
    }
    #endregion

    public async Task<LoggedInUserDto?> RegisterUserAsync(AppUser userInput, CancellationToken cancellationToken)
    {
        AppUser appUser = await _collection.Find(doc => doc.Information.NationalCode == userInput.Information.NationalCode).FirstOrDefaultAsync(cancellationToken);

        if (appUser is not null)
        {
            return null;
        }

        await _collection.InsertOneAsync(userInput, null, cancellationToken);

        string token = _tokenService.CreateToken(userInput);

        LoggedInUserDto loggedInDto = Mappers.ConvertAppUserToLoggedInDto(userInput, token);

        return loggedInDto;
    }

    public async Task<LoggedInUserDto?> LoginUserAsync(LoginDto userInput, CancellationToken cancellationToken)
    {
        AppUser appUser = await _collection.Find(doc => doc.Information.FirstName == userInput.FirstName && doc.Information.LastName == userInput.LastName && doc.Information.Password == userInput.Password).FirstOrDefaultAsync(cancellationToken);

        if (appUser is null)
        {
            return null;
        }

        string token = _tokenService.CreateToken(appUser);

        LoggedInUserDto loggedInDto = Mappers.ConvertAppUserToLoggedInDto(appUser, token);

        return loggedInDto;
    }

    public async Task<DeleteResult?> DeleteUserByIdAsync(string userId, CancellationToken cancellationToken)
    {
        AppUser appUser = await _collection.Find(doc => doc.Id == userId).FirstOrDefaultAsync(cancellationToken);

        if (appUser is null)
        {
            return null;
        }

        return await _collection.DeleteOneAsync(doc => doc.Id == userId, cancellationToken);
    }
}