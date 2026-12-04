using System.ComponentModel.DataAnnotations;

namespace Blog.Api.Dtos
{
    public class UpdatePostDto
    {
        [Required, StringLength(200, MinimumLength = 1)]
        public string Title { get; set; } = string.Empty;
        [Required]
        public string Content { get; set; } = string.Empty;
    }
}
