namespace Application.Shared
{
    public class FilesOptions
    {
        public static string MainPath { get; set; } = default!;
        public static string SubPath { get; set; } = default!;
        public const short MaxFileSizeInMB = 5;
        public const int MaxFileSizeInBytes = MaxFileSizeInMB*1024*1024;
        public const string Extensions = ".jpg,.jpeg,.png";
        public static readonly string ProductImagesPath = "assets/Products";
        public static readonly string Warehouse = "assets/Warehouse";
        public static string __webHostEnvironment { get; set; } = string.Empty;

    }
}
