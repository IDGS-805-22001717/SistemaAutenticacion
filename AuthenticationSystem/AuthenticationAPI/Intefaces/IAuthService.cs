using AuthenticationAPI.DTO;

namespace AuthenticationAPI.Intefaces
{
    public interface IAuthService
    {
        Task<AuthResponseDto> RegisterAsync(RegisterRequestDto dto);

        Task<AuthResponseDto> LoginAsync(LoginRequestDto dto);


        Task LogoutAsync(string userId);

    }
}
