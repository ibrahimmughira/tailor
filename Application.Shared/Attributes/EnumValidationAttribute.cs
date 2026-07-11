using System.ComponentModel.DataAnnotations;


namespace Application.Shared.Attributes
{
    public class EnumValidationAttribute : ValidationAttribute
    {
        private readonly Type _enumType;

        public EnumValidationAttribute(Type enumType)
        {
            _enumType = enumType;
        }

        public override bool IsValid(object? value)
        {
            if (value is not string str)
                return false;

            return Enum.TryParse(_enumType, str, true, out _);
        }
    }
}
