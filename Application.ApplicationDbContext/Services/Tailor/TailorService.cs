using Application.Core;
using Application.Core.DTOs;
using Microsoft.AspNetCore.Identity;

namespace Application.Infrastructure.Services.Tailor
{
    public class TailorService(UserManager<ApplicationUser> _userManager, IMapper mapper) : ITailorsService
    {
        public IMapper _mapper { get; } = mapper;

        public async Task<Result<List<TailorDto>>> GetTailorsAsync()
        {
            try
            {
                var tailors = await _userManager.GetUsersInRoleAsync("Tailor");

                var list = tailors.ToList();

                var mapping = _mapper.Map<List<TailorDto>>(list);

                return Result<List<TailorDto>>.Success(mapping);
            }
            catch (Exception ex)
            {
                return Result<List<TailorDto>>.Failure($"An error occurred while retrieving tailors: {ex.Message}");
            }

        }
    }
}
