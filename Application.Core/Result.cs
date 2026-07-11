using System.Text.Json.Serialization;

namespace Application.Core;

// 1. استخدام كلاس موحد للـ Pagination لضمان Scannability
public record PaginationMetadata(int CurrentPage, int PageSize, long TotalItems)
{
    public int TotalPages => (int)Math.Ceiling(TotalItems / (double)PageSize);
    public bool HasPrevious => CurrentPage > 1;
    public bool HasNext => CurrentPage < TotalPages;
}

// 2. الكلاس الأساسي (Base)
public abstract record ResponseBase
{
    public bool Status { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public string? Message { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public List<string>? Messages { get; init; }

    public int StatusCode { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public Dictionary<string, string>? Errors { get; init; }

    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public PaginationMetadata? Pagination { get; init; }

    // إضافة TraceId مفيد جداً في تتبع الأخطاء (Logging)
    public string TraceId { get; init; } = Guid.NewGuid().ToString();
}

// 3. الكلاس الجينيريك (للبيانات)
public record Result<T> : ResponseBase
{
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingDefault | JsonIgnoreCondition.WhenWritingNull)]
    public T? Data { get; init; }

    // إضافة وقت الرد يساعد في الـ Debugging من جهة الـ Client
    public DateTime ResponseTime { get; init; } = DateTime.UtcNow;

    // Factory Methods
    public static Result<T> Success(T data, string? message = null)
        => new() { Status = true, Data = data, Message = message, StatusCode = 200 };

    public static Result<T> Created(T data, string? message = "Created Successfully")
        => new() { Status = true, Data = data, Message = message, StatusCode = 201 };

    // 1. للفشل برسالة واحدة فقط
    public static Result<T> Failure(string message, int code = 400)
        => new() { Status = false, Message = message, StatusCode = code };

    // 2. للفشل مع قائمة رسائل (مثل أخطاء Identity)
    public static Result<T> Failure(IEnumerable<string> messages, int code = 400)
        => new() { Status = false, Messages = messages.ToList(), StatusCode = code };

    // 3. للفشل مع أخطاء مفصلة للحقول (Validation Errors)
    public static Result<T> Failure(Dictionary<string, string> errors, string message = "Validation failed", int code = 400)
        => new() { Status = false, Message = message, Errors = errors, StatusCode = code };

    public static Result<T> Unauthorized(string message = "Unauthorized Access")
        => new() { Status = false, Message = message, StatusCode = 401 };
}

// 4. كلاس للعمليات التي لا تعيد بيانات (مثل Delete أو Update)
public record Result : ResponseBase
{
    public static Result Success(string? message = null, int code = 200)
        => new() { Status = true, Message = message, StatusCode = code };

    // 1. للفشل برسالة واحدة فقط
    public static Result Fail(string message, int code = 400)
        => new() { Status = false, Message = message, StatusCode = code };

    public static Result Fail(string[] message, int code = 400)
    => new() { Status = false, Message = string.Join(", ", message), StatusCode = code };
    // 2. للفشل مع قائمة رسائل (مثل أخطاء Identity)
    public static Result Fail(IEnumerable<string> messages, int code = 400)
        => new() { Status = false, Messages = messages.ToList(), StatusCode = code };

    // 3. للفشل مع أخطاء مفصلة للحقول (Validation Errors)
    public static Result Fail(Dictionary<string, string> errors, string message = "Validation failed", int code = 400)
        => new() { Status = false, Message = message, Errors = errors, StatusCode = code };
}
