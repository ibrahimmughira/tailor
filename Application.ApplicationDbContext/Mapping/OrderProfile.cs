using Application.Core.DTOs.Order;
using Application.Core.ViewModels.Order;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.Infrastructure.Mapping
{
    public class OrderProfile : Profile
    {
        public OrderProfile()
        {
            CreateMap<Order, OrderViewModel>().IgnoreAllPropertiesWithAnInaccessibleSetter().ReverseMap();
            CreateMap<OrderDetailsDto, OrderDetailsViewModel>().IgnoreAllPropertiesWithAnInaccessibleSetter().ReverseMap();
            CreateMap<Order, OrderDetailsDto>().IgnoreAllPropertiesWithAnInaccessibleSetter().ReverseMap();
        }
    }
}
