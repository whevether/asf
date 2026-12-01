using AutoMapper;
using ASF.Application.DTO;

namespace ASF.Application.DtoMapper;

/// <summary>Maps storage policy request documents.</summary>
public sealed class BucketPolicyDtoMapper : Profile
{
  /// <summary>Registers the mappings with the application AutoMapper configuration.</summary>
  public BucketPolicyDtoMapper()
  {
    CreateMap<ForBucketSource1, BucketPolicyPrincipalDto>(MemberList.None)
      .ForMember(d => d.Aws, o => o.MapFrom((source, destination, destinationMember, context) => {  return new[] { "*" }; }));
    CreateMap<ForBucketSource1, BucketPolicyStatementDto>(MemberList.None)
      .ForMember(d => d.Effect, o => o.MapFrom((source, destination, destinationMember, context) => {  return "Allow"; }))
      .ForMember(d => d.Principal, o => o.MapFrom((source, destination, destinationMember, context) => {  return context.Mapper.Map<BucketPolicyPrincipalDto>(source); }))
      .ForMember(d => d.Action, o => o.MapFrom((source, destination, destinationMember, context) => {  return new[] { "s3:GetObject" }; }))
      .ForMember(d => d.Resource, o => o.MapFrom((source, destination, destinationMember, context) => { var bucketName = source.bucketName; return new[] { $"arn:aws:s3:::{bucketName}/*" }; }));
    CreateMap<ForBucketSource1, BucketPolicyRequestDto>(MemberList.None)
      .ForMember(d => d.Version, o => o.MapFrom((source, destination, destinationMember, context) => {  return "2012-10-17"; }))
      .ForMember(d => d.Statement, o => o.MapFrom((source, destination, destinationMember, context) => {  return new[]
    {
      context.Mapper.Map<BucketPolicyStatementDto>(source)
    }; }));
  }

  /// <summary>Mapping inputs for ForBucket.</summary>
  public sealed record ForBucketSource1(string bucketName);

  /// <summary>Preserves the existing public-read bucket policy.</summary>
  public static BucketPolicyRequestDto ForBucket(IMapper mapper, string bucketName) => mapper.Map<BucketPolicyRequestDto>(new ForBucketSource1(bucketName));
}
