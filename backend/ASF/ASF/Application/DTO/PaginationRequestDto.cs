namespace ASF.Application.DTO;

/// <summary>
///   分页请求
/// </summary>
public class PaginationRequestDto
{
	/// <summary>单页最大条数：防止 pageSize=0（全部）或超大值拖垮数据库。</summary>
	public const int MaxPageSize = 100;

	/// <summary>后台字典类列表（权限树、翻译、部门等）一次需要取全量，允许更大的上限。</summary>
	public const int AdminDictionaryMaxPageSize = 10000;

	/// <summary>本请求允许的单页上限。</summary>
	protected virtual int PageSizeLimit => MaxPageSize;

	private int _pageNo = 1;
	private int _pageSize = 20;

	/// <summary>
	///   页数 不传默认为1（最小 1）
	/// </summary>
	public int PageNo
	{
		get => _pageNo;
		set => _pageNo = value < 1 ? 1 : value;
	}

	/// <summary>
	///   每页条数 不传默认每页20 条（限制在 1..100）
	/// </summary>
	public int PageSize
	{
		get => _pageSize;
		set => _pageSize = value < 1 ? 1 : value > PageSizeLimit ? PageSizeLimit : value;
	}

	/// <summary>把 pageSize 限制在 1..<see cref="MaxPageSize" />。</summary>
	public static int ClampPageSize(int value) => value < 1 ? 1 : value > MaxPageSize ? MaxPageSize : value;
}
