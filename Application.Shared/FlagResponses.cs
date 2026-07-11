namespace Application.Shared
{

    public class FlagResponses<T>
    {


        public int Length { get; private set; }
        public bool Status { get; private set; } = true;
        public string? Message { get; private set; }
        public T? DataItem { get; private set; }
        public IEnumerable<T>? DataList { get; private set; }
        public IEnumerable<string>? Messages { get; private set; }
        public Dictionary<string, string>? KeyValuePairs { get; private set; }

        public FlagResponses() { }

        public FlagResponses(bool status) => Status=status;
        public FlagResponses(string? message) => Message=message;
        public FlagResponses(bool status, string message) : this(status) => Message=message;
        public FlagResponses(int length) => Length=length;
        public FlagResponses(bool status, int length) : this(status) => Length=length;
        public FlagResponses(List<string>? messages) => Messages=messages;
        public FlagResponses(bool status, List<string>? messages) : this(status) => Messages=messages;
        public FlagResponses(T data) => DataItem=data;
        public FlagResponses(bool status, T data) : this(status) => DataItem=data;
        public FlagResponses(List<T>? dataList) => DataList=dataList;
        public FlagResponses(bool status, List<T>? dataList) : this(status) => DataList=dataList;
        public FlagResponses(Dictionary<string, string>? keyValuePairs) => KeyValuePairs=keyValuePairs;
        public FlagResponses(bool status, Dictionary<string, string>? keyValuePairs) : this(status) => KeyValuePairs=keyValuePairs;
    }

}
//where IType : struct;

