using Microsoft.AspNetCore.Identity;

namespace NetReactSample.Database
{
    public class User : IdentityUser
    {
        public string? Initials { get; set; }
    }
}
