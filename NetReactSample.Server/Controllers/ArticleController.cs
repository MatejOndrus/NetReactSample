using Microsoft.AspNetCore.Mvc;
using NetReactSample.Models;

namespace NetReactSample.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ArticleController : ControllerBase
    {
        [HttpGet(Name = "GetList")]
        public async Task<IEnumerable<Article>> Get()
        {
            bool isAuthenticated = User.Identity?.IsAuthenticated ?? false;

            var articles = new List<Article>
            {
                new() { Author = isAuthenticated ? "Jane Doe" : "", Text = "Building a REST API with ASP.NET." },
                new() { Author = isAuthenticated ? "John Smith" : "", Text = "Handling Authentication and User State Across React and ASP.NET." },
                new() { Author = isAuthenticated ? "Alex Ray" : "", Text = "Styling React with Tailwind CSS." }
            };

            return articles;
        }
    }
}
