using Application.Core.DTOs;
using Application.Core.ViewModels.Identity;


namespace Application.Infrastructure.Mapping.IdentityMap
{
    public class ApplicationUserProfile : Profile
    {
        public ApplicationUserProfile()
        {
            CreateMap<RegistrationViewModel, ApplicationUser>();
            CreateMap<TailorDto, ApplicationUser>().ReverseMap();
        }
    }
}
