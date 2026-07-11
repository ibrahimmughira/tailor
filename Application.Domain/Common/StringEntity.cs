namespace Application.Domain.Common
{
    public abstract class StringEntity : BaseEntity<string>
    {
        protected StringEntity()
        {
            Id = Guid.NewGuid().ToString();
        }
    }
}
