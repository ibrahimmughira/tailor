namespace Application.Core.Common.Models
{
    public class PagedResponse<T>
    {
        public int PageNumber { get; set; }
        public int PageSize { get; set; }
        public int TotalRecords { get; set; }
        public int TotalPages => (int)Math.Ceiling(TotalRecords / (double)PageSize);
        public IEnumerable<T> Data { get; set; } = Enumerable.Empty<T>();

    }
}
