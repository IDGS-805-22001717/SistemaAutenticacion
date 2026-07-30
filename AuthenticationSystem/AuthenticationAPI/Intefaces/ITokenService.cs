using AuthenticationAPI.Models;

namespace AuthenticationAPI.Intefaces
{
    public interface ITokenService
    {
        Task<string> CreateTokenAsync(ApplicationUser User);

        string GenerateRefreshToken();
    }
}
