namespace Application.Infrastructure.Mapping
{
    public class PublicProfile : Profile

    {
        public PublicProfile()
        {
            CreateMap<WarehouseViewModel, Warehouse>().ReverseMap();
            CreateMap<Order, OrderViewModel>().IgnoreAllPropertiesWithAnInaccessibleSetter().ReverseMap();

        }
    }
}
