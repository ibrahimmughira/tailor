using System.Text.Json.Serialization;

namespace Application.Domain.Common.Enums
{
    [JsonConverter(typeof(JsonStringEnumConverter))]
    public enum OrderStatus
    {

        [Display(Name = "قيد الانتظار")]
        Pending = 0, // في الانتظار

        [Display(Name = "قيد التنفيذ")]
        InProgress = 1, // قيد التنفيذ

        [Display(Name = "منتهي")]
        Finished = 2, // تم الانتهاء

        [Display(Name = "جاهز للتسليم")]
        ReadyForDelivery = 3,

        [Display(Name = "ملغي")]
        Cancelled = 4     // ملغي
    }
}
