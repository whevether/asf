namespace ASF.Application.DTO;
/// <summary>Role details retain numeric identifiers.</summary>
public class AccountRoleDetailResponseDto : AccountRoleResponseDto
{
  /// <summary>Key.</summary>
  public long Key { get; set; }
  /// <summary>Id.</summary>
  public long Id { get; set; }
  /// <summary>Name.</summary>
  public string Name { get; set; }
  /// <summary>Enable.</summary>
  public uint? Enable { get; set; }
  /// <summary>Description.</summary>
  public string Description { get; set; }
  /// <summary>CreateId.</summary>
  public long CreateId { get; set; }
  /// <summary>CreateTime.</summary>
  public System.DateTime CreateTime { get; set; }
  /// <summary>TenancyId.</summary>
  public long? TenancyId { get; set; }
}
