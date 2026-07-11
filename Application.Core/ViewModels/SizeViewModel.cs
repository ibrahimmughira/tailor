

namespace Application.Core.ViewModels
{
    public class SizeViewModel
    {
        [Required, Range(1, 300)] public int Biceps { get; set; } //  العضله ذات الراسين
        [Required, Range(1, 300)] public int BlazerLength { get; set; } // طول السترة
        [Required, Range(1, 300)] public int Chest { get; set; } // صدر
        [Required, Range(1, 300)] public int Crotch { get; set; } // المنشعب
        [Required, Range(1, 300)] public int Hip { get; set; } // ورك
        [Required, Range(1, 300)] public int Knee { get; set; } // ركبة
        [Required, Range(1, 300)] public int Neck { get; set; } // رقبة
        [Required, Range(1, 300)] public int PantsLength { get; set; } // طول السراويل
        [Required, Range(1, 300)] public int ShirtLength { get; set; } // طول القميص
        [Required, Range(1, 300)] public int Shoulders { get; set; } // اكتاف
        [Required, Range(1, 300)] public int Sleeve { get; set; } // ذراع
        [Required, Range(1, 300)] public int Stomach { get; set; } // معدة
        [Required, Range(1, 300)] public int Thigh { get; set; } // فخذ
        [Required, Range(1, 300)] public int Wrist { get; set; } // معصم
    }
}
