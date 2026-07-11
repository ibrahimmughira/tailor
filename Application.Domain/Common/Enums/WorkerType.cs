using System.Text.Json.Serialization;

namespace Application.Domain.Common.Enums
{

    [JsonConverter(typeof(JsonStringEnumConverter))]
    public enum WorkerType
    {
        Tailor,
        Cutter,
        Supervisor,
        Admin
    }
}
